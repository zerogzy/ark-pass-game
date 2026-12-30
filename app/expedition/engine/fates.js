/**
 * 房间在作战里留下的影响：特殊作战的附加规则，和整局的长期标记（跟来的源石虫、悬赏目标、预支的明天、谈话给的一次性增益）。
 * 写法同干员机制：hooks 里的函数挂在时机上。规则存在 battle.rules，标记存在 run.flags。
 */
import { SWAP_DECK } from '../content/cards-room.js';
import { gainBlock, loseHp, runEffects } from './effects.js';
import { listen } from './notes.js';
import { pickOne, random, shuffle } from './rng.js';
import { changeSupply } from './run-effects.js';
import { face } from './traits.js';
import { alive, scaled, val } from './values.js';

/** 静默区里每打出一张牌，全体敌人失去多少生命，按层。 */
const HUSH = [5, 9, 14];
/** 角色互换：对手三层各有多少生命。 */
const MIRROR = { hp: [62, 140, 220] };

/** 一张牌自己写明的伤害或护盾，条件和随局面增加的不算。 */
function faceValue(card, op) {
  return face(card).fx.filter((fx) => fx.op === op && !fx.when)
    .reduce((sum, fx) => sum + scaled(fx.n, card) * (val(fx.times, card.up) || 1), 0);
}

/** 对手从我的牌组里抽两张照着打，至少一张是打人的：伤害加起来下回合打过来，护盾马上架好。 */
function mirrorTurn(ctx) {
  const { run, battle, events } = ctx;
  const [foe] = alive(battle);
  if (!foe) return;
  const hits = run.deck.filter((card) => faceValue(card, 'hit'));
  const first = hits.length ? [pickOne(run, hits)] : [];
  const rest = run.deck.filter((card) => !first.includes(card) && ['hit', 'block'].some((op) => faceValue(card, op)));
  const cards = [...first, ...(rest.length ? [pickOne(run, rest)] : [])];
  foe.attack = cards.reduce((sum, card) => sum + faceValue(card, 'hit'), 0);
  battle.mimic = cards.map(({ uid }) => uid);
  events.push({ type: 'mimic', who: foe.uid, uids: battle.mimic });
  gainBlock({ ...ctx, src: foe }, foe, cards.reduce((sum, card) => sum + faceValue(card, 'block'), 0));
}

const RULE_HOOKS = {
  cost: ({ battle }) => (battle.rules.free ? -99 : 0),

  start({ run, battle }) {
    if (battle.rules.doubling) for (const enemy of battle.enemies) enemy.attack *= 0.5;
    if (!battle.rules.mirror) return;
    for (const enemy of battle.enemies) Object.assign(enemy, { hp: MIRROR.hp[run.act - 1], maxHp: MIRROR.hp[run.act - 1] });
    const { key, power } = run.squad[0];
    battle.draw = shuffle(run, SWAP_DECK.map((id) => {
      run.nextUid += 1;
      return { uid: run.nextUid - 1, id, key, up: false, power };
    }));
  },

  turnStart(ctx) {
    if (ctx.battle.rules.mirror) mirrorTurn(ctx);
  },

  play(ctx) {
    const { run, battle, events } = ctx;
    if (!battle.rules.hush) return;
    events.push({ type: 'rule', id: 'hush' });
    for (const enemy of alive(battle)) loseHp(ctx, enemy, HUSH[run.act - 1], 'effect');
  },

  roundEnd({ battle, events }) {
    if (!battle.rules.doubling) return;
    for (const enemy of alive(battle)) enemy.attack *= 2;
    events.push({ type: 'rule', id: 'doubling' });
  },
};

const tougher = (enemy, rate, strength) => {
  const hp = Math.round(enemy.maxHp * rate);
  Object.assign(enemy, { hp, maxHp: hp });
  enemy.status.strength = (enemy.status.strength || 0) + strength;
};

export const PUP = { bite: 9, snack: 8 };

const FATE_HOOKS = {
  start({ run, battle }) {
    const { bounty, advance } = run.flags;
    if (bounty && bounty.at === undefined && !battle.label && bounty.act === run.act && bounty.node === run.map.at) for (const enemy of battle.enemies) tougher(enemy, 1.25, 1);
    if (advance && advance.at === undefined && battle.kind === 'boss') for (const enemy of battle.enemies) tougher(enemy, 1.15, 2);
  },

  battleStart(ctx) {
    const { run, battle, events } = ctx;
    if (run.flags.pup) {
      const helps = random(run) < 0.6;
      events.push({ type: 'fate', id: 'pup', good: helps });
      if (helps) loseHp(ctx, pickOne(run, alive(battle)), PUP.bite, 'effect');
      else changeSupply(run, -PUP.snack, events);
    }
    const { boon } = run.flags;
    if (!boon) return;
    // 谈话给的增益只管下一场。
    delete run.flags.boon;
    events.push({ type: 'fate', id: 'boon', name: boon.name });
    runEffects({ ...ctx, key: boon.key || '', by: boon.key || null }, boon.fx);
  },
};

export const RULE_MECH = { hooks: RULE_HOOKS };
export const FATE_MECH = { hooks: FATE_HOOKS };

/** 悬赏打掉了就去等着领赏；预支的那位首领倒下后，讨债的会来问一句；进了下一层，没打的悬赏作废。 */
listen((run, what, data) => {
  const { bounty, advance } = run.flags;
  if (what === 'battle_won' && bounty && bounty.act === run.act && bounty.node === run.map.at) bounty.at = run.stats.nodes;
  if (what === 'battle_won' && data.kind === 'boss' && advance && advance.at === undefined) advance.at = run.stats.nodes;
  if (what === 'act' && bounty && bounty.at === undefined) delete run.flags.bounty;
});
