/** 蓝毒：神经毒素。她的攻击每命中一段加 1 层，我方回合结束时发作，扣掉等于层数的生命，然后层数减半。 */
import { addStatus, loseHp, runEffects, targetsOf } from '../effects.js';
import { drawCards } from '../hand.js';
import { pickOne } from '../rng.js';
import { STATUSES } from '../statuses.js';
import { fire } from '../triggers.js';
import { alive, has, stacks, val } from '../values.js';

const ID = 'venom';
/** 皮肤之下：中毒的敌人每段多挨这么多。 */
const RAW = 1;
/** 中毒的敌人打你，每段轻这么多。 */
const NUMB = 3;

const venomOf = (foe) => (foe ? stacks(foe, ID) : 0);
const stateOf = (battle) => battle.ops.bluep;
const poisoned = (battle) => alive(battle).filter((foe) => venomOf(foe) > 0);
const toughest = (list) => list.reduce((best, foe) => (!best || foe.hp > best.hp ? foe : best), null);

/** 加毒素；致命剂量生效的回合里翻倍。 */
export function addVenom(ctx, foe, n) {
  if (!foe || foe.hp <= 0 || n <= 0) return;
  addStatus(ctx, foe, ID, n * (has(ctx.battle, 'lethal') ? 2 : 1));
}

/** 发作一次，不减层数。 */
function strikeVenom(ctx, foe) {
  if (venomOf(foe) && foe.hp > 0) loseHp(ctx, foe, venomOf(foe), ID);
}

/** 发作之后剩几层：平时减半，有毒腺时只少几层。 */
function fade(ctx, foe) {
  const n = venomOf(foe);
  const { gland = 0 } = ctx.battle.rules;
  addStatus(ctx, foe, ID, -(gland ? Math.min(n, gland > 1 ? 3 : 4) : Math.ceil(n / 3)));
}

const randomFoe = (ctx) => {
  const foes = alive(ctx.battle);
  if (!foes.length) return null;
  ctx.battle.random = foes.length > 1 || ctx.battle.random;
  return pickOne(ctx.run, foes);
};

export const BLUEP_MECH = {
  code: 'bluep',
  statuses: { [ID]: { name: '毒素', debuff: true, text: '我方回合结束时失去等同层数的生命，然后层数减半。' } },
  aimed: ['venom', 'onset', 'numb', 'extract', 'contagion', 'venomBlast'],

  ops: {
    /** fresh 是目标原来没中毒时改为几层。 */
    venom(ctx, fx) {
      for (const foe of targetsOf(ctx, fx.to)) {
        const n = fx.fresh && !venomOf(foe) ? fx.fresh : fx.n;
        addVenom(ctx, foe, val(n, ctx.up));
        fire({ ...ctx, target: foe }, 'debuff');
      }
    },
    onset(ctx, fx) {
      for (let i = 0; i < (val(fx.n, ctx.up) ?? 1); i += 1) targetsOf(ctx, fx.to).forEach((foe) => strikeVenom(ctx, foe));
    },
    /** 到下回合前，打你的敌人每段中毒。 */
    prick(ctx, fx) { stateOf(ctx.battle).prick += val(fx.n, ctx.up); },
    hop(ctx, fx) { stateOf(ctx.battle).hop += val(fx.n, ctx.up); },
    numb(ctx, fx) {
      const n = Math.floor(venomOf(ctx.target) / val(fx.per6, ctx.up));
      if (n) addStatus(ctx, ctx.target, 'bind', n);
    },
    /** 收回一半毒素，每 3 层换 1 点费用。 */
    extract(ctx, fx) {
      const n = Math.ceil(venomOf(ctx.target) / 2);
      if (!n) return;
      addStatus(ctx, ctx.target, ID, -n);
      const gain = Math.min(val(fx.n, ctx.up), Math.floor(n / 3));
      if (!gain) return;
      ctx.battle.energy += gain;
      ctx.events.push({ type: 'energy', n: gain, value: ctx.battle.energy, by: ctx.by, act: ctx.act });
    },
    /** 清掉自己的减益，每清一种给随机敌人毒素；一种都没有时换成别的好处。 */
    antidote(ctx, fx) {
      const { battle } = ctx;
      const kinds = Object.keys(battle.me.status).filter((id) => STATUSES[id].debuff);
      for (const id of kinds) addStatus(ctx, battle.me, id, -battle.me.status[id]);
      const n = kinds.length || (ctx.up ? 1 : 0);
      for (let i = 0; i < n; i += 1) addVenom(ctx, randomFoe(ctx), fx.n);
      if (!kinds.length) drawCards(ctx, 2);
    },
    contagion(ctx, fx) {
      const n = venomOf(ctx.target);
      const others = targetsOf(ctx, 'others');
      if (others.length) others.forEach((foe) => addVenom(ctx, foe, n));
      else addVenom(ctx, ctx.target, val(fx.n, ctx.up));
    },
    /** 小心轻放：引爆目标的炸弹，按炸掉的伤害加毒。 */
    venomBlast(ctx, fx) {
      const from = ctx.events.length;
      runEffects(ctx, [{ op: 'detonate' }]);
      const blasted = ctx.events.slice(from).filter((event) => event.type === 'boom' && event.who === ctx.target.uid).reduce((sum, event) => sum + event.n, 0);
      addVenom(ctx, ctx.target, Math.floor(blasted / val(fx.n, ctx.up)));
    },
  },

  says: {
    venom: (env, fx) => [
      fx.to === 'foes' ? '所有敌人毒素 +' : `${env.whom(fx.to)}毒素 +`, env.number(val(fx.n, env.up)),
      ...(fx.fresh ? ['；原来没中毒就改为 +', env.number(val(fx.fresh, env.up))] : []),
    ],
    onset: (env, fx) => {
      const n = val(fx.n, env.up) ?? 1;
      return [`${env.whom(fx.to)}的毒素立刻发作`, ...(n > 1 ? [' ', env.number(n), ' 次'] : []), '，层数不减'];
    },
    prick: (env, fx) => ['到下回合前，打你的敌人每段毒素 +', env.number(val(fx.n, env.up))],
    hop: (env, fx) => ['下一张攻击牌多打 ', env.number(val(fx.n, env.up)), ' 段'],
    numb: (env, fx) => ['目标每有 ', env.number(val(fx.per6, env.up)), ' 层毒素，束缚 +1'],
    extract: (env, fx) => ['收回目标一半毒素，每 3 层得 1 点费用，最多 ', env.number(val(fx.n, env.up)), ' 点'],
    antidote: (env, fx) => [
      '清除自己的减益，每清一种，随机敌人毒素 +', env.number(fx.n), env.up ? '。没有减益就抽 2 张牌，也给一次毒素' : '。没有减益就抽 2 张牌',
    ],
    contagion: (env, fx) => ['目标的毒素照样给其他敌人；没有其他敌人就 +', env.number(val(fx.n, env.up))],
    venomBlast: (env, fx) => ['目标的炸弹立刻爆炸，伤害每 ', env.number(val(fx.n, env.up)), ' 点，毒素 +1'],
  },
  briefs: {
    venom: (env, fx) => ({ id: ID, label: '毒素', n: val(fx.n, env.up), scope: { foes: '全体', random: '随机' }[fx.to] || '', plus: Boolean(fx.fresh) }),
    onset: (env, fx) => ({ id: ID, label: '发作', n: null, scope: fx.to === 'foes' ? '全体' : '', times: val(fx.n, env.up) ?? 1 }),
    prick: (env, fx) => ({ id: ID, label: '反咬', n: val(fx.n, env.up), lead: '挨打' }),
    hop: (env, fx) => ({ id: 'hit', label: '下张加段', n: val(fx.n, env.up), plus: true }),
    numb: () => ({ id: 'bind', label: '束缚', n: null, plus: true }),
    extract: () => ({ id: 'energy', label: '换费用', n: null }),
    antidote: () => ({ id: 'cleanse', label: '净化', n: null }),
    contagion: () => ({ id: ID, label: '传染', n: null, scope: '全体' }),
    venomBlast: () => ({ id: ID, label: '毒素', n: null, plus: true }),
  },

  counts: {
    poisoned: { text: '场上每有一名中毒的敌人', count: ({ battle }) => poisoned(battle).length },
    venom2: { text: '目标毒素', count: ({ target }) => venomOf(target) },
    /** 给「不低于 10 层就免费」用：费用在打出前就要定，看场上最高的那名。 */
    deepVenom: { text: '有敌人毒素不低于 10 时', count: ({ battle }) => (alive(battle).some((foe) => venomOf(foe) >= 10) ? 1 : 0) },
  },
  conditions: {
    foePoisoned: { text: '若目标中毒', test: ({ target }) => venomOf(target) > 0 },
  },

  hooks: {
    start: ({ battle }) => { battle.ops.bluep = { prick: 0, hop: 0 }; },
    wake: ({ battle }) => { stateOf(battle).prick = 0; },
    begin(ctx, def) {
      const state = stateOf(ctx.battle);
      if (def.kind !== 'attack' || !state.hop || ctx.again) return null;
      const moreTimes = state.hop;
      state.hop = 0;
      return { moreTimes: (ctx.moreTimes || 0) + moreTimes };
    },
    /** 神经毒素：中毒的敌人打你，每段轻一点。 */
    damage: ({ battle }, src, target) => (src !== battle.me && target === battle.me && venomOf(src) ? { add: -NUMB } : null),
    plus: ({ battle, src, target }) => (src === battle.me && target && target !== battle.me && venomOf(target) ? RAW : null),
    struck(ctx) {
      const { battle, played, target } = ctx;
      if (!played) return;
      if (played.key === ctx.key) addVenom(ctx, target, 1);
      else if (has(battle, 'quiver')) addVenom(ctx, target, 1);
      if (played.id === 'bullet' && has(battle, 'toxicShot')) addVenom(ctx, target, 1);
    },
    taken(ctx) {
      const { prick } = stateOf(ctx.battle);
      if (prick) addVenom(ctx, ctx.target, prick);
    },
    playSkill(ctx) {
      const { quiver = 0 } = ctx.battle.rules;
      if (quiver) addVenom(ctx, randomFoe(ctx), quiver);
    },
    /** 遗毒：倒下的把毒素留给生命最高的那名。 */
    kill(ctx) {
      const { battle, target } = ctx;
      const n = venomOf(target);
      if (!has(battle, 'relay') || !n) return;
      const heir = toughest(alive(battle));
      if (heir) addStatus(ctx, heir, ID, n);
      drawCards(ctx, 1);
      if (battle.rules.relay > 1 && !battle.ending) {
        battle.energy += 1;
        ctx.events.push({ type: 'energy', n: 1, value: battle.energy, by: ctx.by, act: ctx.act });
      }
    },
    lateEnd(ctx) {
      // 先记下这一刻中毒的：发作途中传来的毒素下回合再算。
      for (const foe of poisoned(ctx.battle)) {
        strikeVenom(ctx, foe);
        if (foe.hp > 0) fade(ctx, foe);
      }
    },
  },

  view: ({ battle }) => [{ id: ID, name: '毒素', n: alive(battle).reduce((sum, foe) => sum + venomOf(foe), 0), max: null, text: '她的攻击每命中一段加 1 层。' }],
  rate({ battle }) {
    const pay = battle.rules.gland ? 3 : 2.3;
    const value = alive(battle).reduce((sum, foe) => sum + Math.min(foe.hp, venomOf(foe) * pay), 0);
    return value * 0.85 + stateOf(battle).hop * 2 + stateOf(battle).prick * 1.5;
  },
};
