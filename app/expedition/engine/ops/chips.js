/**
 * 芯片在战斗里做的事，写法同干员机制。
 * 每场或每回合一次的记在 battle.chipUsed 里；牌和这个数组都不原地改，预演用的副本才不会影响真正的局面。
 */
import { HAND_MAX } from '../../content/balance.js';
import { CHIPS } from '../../content/chips.js';
import { hasChip } from '../chips.js';
import { drawCards, loseHp } from '../effects.js';
import { settled } from '../hand.js';
import { alive } from '../values.js';

/** 同一枚芯片在这段时间里第一次用到时返回 true 并记下来。 */
function once(battle, key) {
  const used = battle.chipUsed || [];
  if (used.includes(key)) return false;
  battle.chipUsed = [...used, key];
  return true;
}

const flash = ({ events }, card) => events.push({ type: 'chip', uid: card.uid, id: card.chip });

function refund({ battle, events }, n) {
  if (!n) return;
  battle.energy += n;
  events.push({ type: 'energy', n, value: battle.energy });
}

/** 刻痕记在整局的牌组上，下一场开始生效。预演的副本不记。 */
function carve({ run, battle }, card) {
  const { step, most } = CHIPS.get('notch');
  const own = run.deck.find((item) => item.uid === card.uid);
  if (own && !battle.copied) own.notch = Math.min(most, Math.round(((own.notch || 0) + step) * 100) / 100);
}

/** 牌的效果结算完之后，各种芯片做什么。 */
const PLAYED = {
  circuit(ctx, card) {
    flash(ctx, card);
    drawCards(ctx, 1);
  },
  relay(ctx, card, def) {
    flash(ctx, card);
    ctx.battle.relay = def.kind;
  },
  reap(ctx, card) {
    if (alive(ctx.battle).length >= ctx.chipFoes) return;
    flash(ctx, card);
    refund(ctx, ctx.spent);
    drawCards(ctx, 1);
  },
  notch(ctx, card) {
    if (!once(ctx.battle, `notch:${card.uid}`)) return;
    flash(ctx, card);
    carve(ctx, card);
  },
  over(ctx, card) {
    flash(ctx, card);
    loseHp(ctx, ctx.battle.me, CHIPS.get('over').pain, 'effect');
  },
};

export const CHIP_MECH = {
  hooks: {
    /** 起手的牌放到抽牌堆最上面。 */
    start({ battle }) {
      const first = battle.draw.filter((card) => hasChip(card, 'prime'));
      if (first.length) battle.draw = [...battle.draw.filter((card) => !hasChip(card, 'prime')), ...first];
    },

    /** 接力只管当回合。 */
    wake({ battle }) {
      battle.relay = '';
    },

    cost({ battle }, card, def) {
      const relayed = battle.relay && def.kind !== battle.relay ? 1 : 0;
      return -((CHIPS.get(card.chip)?.cheap || 0) + relayed);
    },

    drawn(ctx, card) {
      if (!hasChip(card, 'charge') || !once(ctx.battle, `charge:${card.uid}:${ctx.battle.turn}`)) return;
      flash(ctx, card);
      refund(ctx, 1);
    },

    /** 记住出手前有几名敌人，收割要看少了没有。 */
    begin: (ctx) => (ctx.chipFoes === undefined ? { chipFoes: alive(ctx.battle).length } : null),

    repeat(ctx) {
      if (!hasChip(ctx.card, 'echo') || !once(ctx.battle, `echo:${ctx.card.uid}`)) return 0;
      flash(ctx, ctx.card);
      return 1;
    },

    resolved(ctx, card, def) {
      const { battle } = ctx;
      // 免费自动打出的牌没有用到接力的便宜，留给下一张。
      if (battle.relay && def.kind !== battle.relay && !ctx.auto) battle.relay = '';
      if (battle.over) return false;
      PLAYED[card.chip]?.(ctx, card, def);
      if (battle.over || !hasChip(card, 'recall') || battle.hand.length >= HAND_MAX || !once(battle, `recall:${card.uid}`)) return false;
      flash(ctx, card);
      battle.hand.push(settled(card));
      return true;
    },
  },
};
