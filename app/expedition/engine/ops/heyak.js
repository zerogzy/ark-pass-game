/** 霍尔海雅：求索和浮空。翻看牌堆顶决定留还是弃，看过的牌变成羽翼，攒够了把敌人卷上天。 */
import { PLAY_CAP } from '../../content/balance.js';
import { askChoice } from '../ask.js';
import { addStatus, exhaustCard, loseHp, runEffects } from '../effects.js';
import { addGauge, gaugeOf } from '../gauges.js';
import { shuffle, pickOne } from '../rng.js';
import { autoPlay } from '../play.js';
import { costOf, face, isNimble } from '../traits.js';
import { fire } from '../triggers.js';
import { alive, has, isOurs, stacks, val } from '../values.js';
import { canHold, markHeld } from './hold.js';
import { replayCard } from './mlyss.js';

const LIFT_BASE = 4;
const LIFT_MORE = 2;
const AIR_BOOST = 1.3;
/** 曾有羽翼：打中生命高于这个比例的敌人得 1 点羽翼。 */
const HIGH = 0.8;
const LEGACY_LIMIT = 3;

const stateOf = (battle) => battle.ops.heyak;
export const isAfloat = (foe) => Boolean(foe) && stacks(foe, 'afloat') > 0;
const plumeOf = (battle) => gaugeOf(battle, 'plume');
export const liftCost = (foe) => LIFT_BASE + (foe.lifts || 0) * LIFT_MORE;

function lift(ctx, foe) {
  if (foe.hp <= 0 || isAfloat(foe) || !canHold(ctx.battle, foe)) return false;
  foe.lifts = (foe.lifts || 0) + 1;
  addStatus(ctx, foe, 'afloat', 1);
  return true;
}

/** 从抽牌堆顶拿出 n 张来看，第一张在最前。抽牌堆空了先把弃牌堆洗回来。 */
function takeTop(ctx, n) {
  const { run, battle, events } = ctx;
  if (!battle.draw.length && battle.discard.length) {
    battle.draw = shuffle(run, battle.discard);
    battle.discard = [];
    events.push({ type: 'shuffle', count: battle.draw.length });
    fire(ctx, 'shuffle');
  }
  // 重读触发时牌堆可能又动过，以现在的为准。
  return battle.draw.splice(-n).reverse();
}

const putBack = (battle, cards) => { battle.draw.push(...[...cards].reverse()); };
const without = (cards, chosen) => cards.filter((card) => !chosen.some((item) => item.uid === card.uid));

/** 免费打出一张已经离开牌堆的牌；打不出来就进弃牌堆。 */
function playFree(ctx, card) {
  const { battle } = ctx;
  if (face(card).unplayable || battle.over || battle.played >= PLAY_CAP || !alive(battle).length) battle.discard.push(card);
  else autoPlay(ctx, card, { from: null });
}

/** 求索弃牌：算因效果弃牌，灵动的照样打出来。any 为真时没有灵动的也打。 */
function sift(ctx, cards, any = false) {
  const { battle } = ctx;
  const { heading = 0 } = battle.rules;
  for (const card of cards) {
    battle.discard.push(card);
    battle.discards += 1;
    stateOf(battle).sifted += 1;
    ctx.events.push({ type: 'discard', uid: card.uid, why: 'effect', nimble: isNimble(card), from: 'look' });
  }
  for (const card of cards) {
    fire({ ...ctx, gone: card }, 'discard');
    const foes = alive(battle);
    if (!heading || !foes.length) continue;
    const hurt = heading > 1 && face(card).kind === 'attack' ? foes : [pickOne(ctx.run, foes)];
    battle.random = true;
    for (const foe of hurt) loseHp(ctx, foe, 4, 'effect');
  }
  for (const card of cards) if (any || isNimble(card)) autoPlay(ctx, card);
}

/** 看顶上 n 张：得羽翼，然后让玩家选。 */
function look(ctx, n, ask, rest) {
  const cards = takeTop(ctx, n);
  if (!cards.length) return null;
  stateOf(ctx.battle).seen += cards.length;
  addGauge(ctx, 'plume', cards.length);
  const range = ask.most ? { min: Math.min(ask.most, cards.length), max: ask.most } : { min: 0, max: cards.length };
  const asking = askChoice(ctx, { zone: 'look', cards, ...range, ...ask }, rest);
  if (asking) ctx.events.push({ type: 'look', n: cards.length });
  return asking;
}

const seek = (ctx, n, rest, data = {}) => look(ctx, n, { mode: 'seek', text: '选要弃掉的牌', data }, rest);

export const HEYAK_MECH = {
  code: 'heyak',
  gauges: { plume: { name: '羽翼', text: '求索每看一张得 1 点，花掉可以把敌人卷上天。' } },
  statuses: { afloat: { name: '浮空', debuff: true, text: '跳过下一次行动，特殊能力失效，受到的攻击伤害增加 30%。' } },
  aimed: ['gust', 'ground', 'proof'],

  ops: {
    seek: (ctx, fx, rest) => seek(ctx, val(fx.n, ctx.up), rest, { play: Boolean(fx.play), flow: Boolean(fx.flow) }),
    plume: (ctx, fx) => addGauge(ctx, 'plume', val(fx.n, ctx.up)),
    /** 索引：拿几张到手里，其余弃掉。 */
    index: (ctx, fx, rest) => look(ctx, fx.n, { mode: 'index', text: '选要拿走的牌，其余弃掉', most: val(fx.take, ctx.up) }, rest),
    page: (ctx, fx, rest) => look(ctx, val(fx.n, ctx.up), { mode: 'page', text: '选一张立刻免费打出', most: 1 }, rest),
    /** 死者之书：选中的消耗掉。 */
    bury: (ctx, fx, rest) => look(ctx, val(fx.n, ctx.up), { mode: 'bury', text: '选要消耗的牌' }, rest),
    note(ctx, fx, rest) {
      const { battle } = ctx;
      if (!battle.hand.length) return null;
      return askChoice(ctx, { zone: 'look', mode: 'note', text: '选一张放到牌堆顶', cards: battle.hand.splice(0), min: 1, max: 1 }, rest);
    },
    /** 花羽翼卷起目标，不够就改为求索。 */
    gust(ctx, fx, rest) {
      const need = Math.max(1, liftCost(ctx.target) - (val(fx.less, ctx.up) || 0));
      if (plumeOf(ctx.battle) >= need && lift(ctx, ctx.target)) {
        addGauge(ctx, 'plume', -need);
        return null;
      }
      return seek(ctx, fx.n, rest);
    },
    liftTop(ctx) {
      const foe = alive(ctx.battle).reduce((best, item) => (!best || item.hp > best.hp ? item : best), null);
      if (foe) lift(ctx, foe);
    },
    /** 飞升：花光羽翼让全场浮空；精修后不够也行，差几点掉几点血。 */
    ascend(ctx) {
      const { battle } = ctx;
      const short = Math.max(0, 6 - plumeOf(battle));
      if (short && !ctx.up) return;
      addGauge(ctx, 'plume', -plumeOf(battle));
      if (short) loseHp(ctx, battle.me, short, 'effect');
      if (battle.over) return;
      alive(battle).forEach((foe) => lift(ctx, foe));
    },
    /** 乘风一刀：剑势全算数，但不花掉。 */
    airDraw: (ctx) => { ctx.drawn = gaugeOf(ctx.battle, 'sword'); },
    ground(ctx) { if (isAfloat(ctx.target)) addStatus(ctx, ctx.target, 'afloat', -1); },
    /** 论证：翻开顶牌，费用越高打得越疼，翻开的牌拿到手里。 */
    proof(ctx, fx) {
      const cards = takeTop(ctx, val(fx.cards, ctx.up));
      const cost = cards.reduce((sum, card) => sum + (face(card).cost === 'x' ? 0 : val(face(card).cost, card.up)), 0);
      runEffects(ctx, [{ op: 'hit', n: fx.n + cost * fx.more }]);
      for (const card of cards) {
        ctx.battle.hand.push(card);
        ctx.events.push({ type: 'draw', uid: card.uid });
      }
    },
    finale(ctx, fx) {
      for (const card of takeTop(ctx, val(fx.n, ctx.up))) playFree(ctx, card);
    },
    /** 手里最贵的一张便宜几点。 */
    cutTop(ctx, fx) {
      const { battle, run } = ctx;
      const best = battle.hand.reduce((top, card) => (!top || costOf(run, card) > costOf(run, top) ? card : top), null);
      if (best) battle.hand = battle.hand.map((card) => (card === best ? { ...card, cut: (card.cut || 0) + val(fx.n, ctx.up) } : card));
    },
    /** 狂语：打所有敌人，每花 3 点羽翼再来一次。 */
    rave(ctx, fx) {
      const more = Math.floor(plumeOf(ctx.battle) / 3);
      addGauge(ctx, 'plume', -more * 3);
      runEffects(ctx, [{ op: 'hit', n: fx.n, to: 'foes', times: 1 + more }]);
    },
  },

  picks: {
    seek(ctx, chosen, ask) {
      const { battle } = ctx;
      const rest = without(ask.cards, chosen);
      const state = stateOf(battle);
      putBack(battle, rest);
      if (ask.data.flow) chosen.forEach((card) => replayCard(ctx, card));
      sift(ctx, chosen, ask.data.play);
      ctx.siftedNow = chosen.length;
      if (!has(battle, 'recall') || state.recalled >= battle.rules.recall || !rest.length || battle.over) return;
      state.recalled += 1;
      const top = battle.draw.splice(-rest.length).reverse();
      askChoice(ctx, { zone: 'look', mode: 'keepOne', text: '拿一张到手里', cards: top, min: 0, max: 1 }, []);
    },
    keepOne(ctx, chosen, ask) {
      putBack(ctx.battle, without(ask.cards, chosen));
      ctx.battle.hand.push(...chosen);
      for (const card of chosen) ctx.events.push({ type: 'draw', uid: card.uid });
    },
    index(ctx, chosen, ask) {
      ctx.battle.hand.push(...chosen);
      for (const card of chosen) ctx.events.push({ type: 'draw', uid: card.uid });
      sift(ctx, without(ask.cards, chosen));
    },
    page(ctx, chosen, ask) {
      putBack(ctx.battle, without(ask.cards, chosen));
      chosen.forEach((card) => playFree(ctx, card));
    },
    bury(ctx, chosen, ask) {
      putBack(ctx.battle, without(ask.cards, chosen));
      chosen.forEach((card) => exhaustCard(ctx, card));
    },
    note({ battle }, chosen, ask) {
      battle.hand = [...without(ask.cards, chosen), ...battle.hand];
      for (const { kept, ...card } of chosen) battle.draw.push({ ...card, cut: (card.cut || 0) + 1 });
    },
  },

  says: {
    seek: (env, fx) => [
      '求索 ', env.number(val(fx.n, env.up)), ...(fx.play ? ['，弃掉的牌都会打出来'] : []), ...(fx.flow ? ['，弃掉的每张由流形演一遍'] : []),
    ],
    plume: (env, fx) => ['羽翼 +', env.number(val(fx.n, env.up))],
    index: (env, fx) => ['看牌堆顶 ', env.number(fx.n), ' 张，拿 ', env.number(val(fx.take, env.up)), ' 张，其余弃掉'],
    page: (env, fx) => ['看牌堆顶 ', env.number(val(fx.n, env.up)), ' 张，选一张立刻免费打出'],
    bury: (env, fx) => ['看牌堆顶 ', env.number(val(fx.n, env.up)), ' 张，消耗其中任意张'],
    note: () => ['把一张手牌放到牌堆顶，它下次便宜 1'],
    gust: (env, fx) => ['花羽翼使目标浮空', ...(val(fx.less, env.up) ? ['，少花 ', env.number(val(fx.less, env.up)), ' 点'] : []), '；不够就求索 ', env.number(fx.n)],
    liftTop: () => ['生命最高的敌人浮空'],
    ascend: (env) => [env.up ? '花光羽翼，所有敌人浮空；不满 6 点时，差几点就失去几点生命' : '花光羽翼，至少 6 点：所有敌人浮空'],
    airDraw: () => ['拔刀但不花剑势'],
    ground: () => ['目标落地'],
    proof: (env, fx) => [
      '翻开牌堆顶 ', env.number(val(fx.cards, env.up)), ' 张：造成 ', env.number(env.damage(fx.n)), ' 点伤害，它每 1 点费用再加 ', env.number(fx.more), '。翻开的牌拿到手里',
    ],
    finale: (env, fx) => ['翻开牌堆顶 ', env.number(val(fx.n, env.up)), ' 张牌，全部免费打出'],
    cutTop: (env, fx) => ['手里费用最高的一张', ...(val(fx.n, env.up) > 5 ? ['这回合免费'] : ['费用 −', env.number(val(fx.n, env.up))])],
    rave: (env, fx) => ['对所有敌人造成 ', env.number(env.damage(fx.n)), ' 点伤害，每花 3 点羽翼就再来一次'],
  },
  briefs: {
    seek: (env, fx) => ({ id: 'seek', label: '求索', n: val(fx.n, env.up) }),
    plume: (env, fx) => ({ id: 'plume', label: '羽翼', n: val(fx.n, env.up) }),
    index: (env, fx) => ({ id: 'seek', label: '挑牌', n: val(fx.take, env.up) }),
    page: () => ({ id: 'seek', label: '免费打', n: 1 }),
    bury: (env, fx) => ({ id: 'exhaust', label: '挑着耗', n: val(fx.n, env.up) }),
    note: () => ({ id: 'seek', label: '放牌顶', n: 1 }),
    gust: () => ({ id: 'afloat', label: '浮空', n: null, lead: '羽翼' }),
    liftTop: () => ({ id: 'afloat', label: '浮空', n: null }),
    ascend: () => ({ id: 'afloat', label: '浮空', n: null, scope: '全体' }),
    airDraw: () => ({ id: 'sword', label: '拔刀', n: null }),
    ground: () => ({ id: 'afloat', label: '落地', n: null, cost: true }),
    proof: (env, fx) => ({ id: 'hit', label: '伤害', n: env.damage(fx.n), plus: true }),
    finale: (env, fx) => ({ id: 'seek', label: '全打出', n: val(fx.n, env.up) }),
    cutTop: (env, fx) => ({ id: 'energy', label: '减费', n: Math.min(3, val(fx.n, env.up)) }),
    rave: (env, fx) => ({ id: 'hit', label: '', scope: '全体', n: env.damage(fx.n), plus: true }),
  },

  counts: {
    seen: { text: '这回合每求索看过一张', count: ({ battle }) => stateOf(battle).seen },
    sifted: { text: '这回合求索每弃过一张', count: ({ battle }) => stateOf(battle).sifted },
    airborne: { text: '每有一名浮空的敌人', count: ({ battle }) => alive(battle).filter(isAfloat).length },
  },
  conditions: {
    foeAfloat: { text: '若目标浮空', test: ({ target }) => isAfloat(target) },
  },

  hooks: {
    start: ({ battle }) => { battle.ops.heyak = { seen: 0, sifted: 0, recalled: 0, cheap: 0, wind: null }; },
    wake: ({ battle }) => { Object.assign(stateOf(battle), { seen: 0, sifted: 0, recalled: 0, cheap: 0 }); },
    skipAct(ctx, foe) {
      if (!isAfloat(foe)) return null;
      addStatus(ctx, foe, 'afloat', -stacks(foe, 'afloat'));
      markHeld(ctx.battle, foe);
      return '浮空';
    },
    mutes: (ctx, foe) => (isAfloat(foe) ? true : null),
    damage: ({ battle }, src, target) => (isAfloat(target) && target !== battle.me && isOurs(battle, src) ? { mul: AIR_BOOST } : null),
    /** 传承终焉：有敌人浮空时牌便宜 1，每回合最多三张。 */
    cost: ({ battle }) => (has(battle, 'legacy') && stateOf(battle).cheap < LEGACY_LIMIT && alive(battle).some(isAfloat) ? -1 : null),
    play({ battle, played }) {
      const state = stateOf(battle);
      state.wind = null;
      if (has(battle, 'legacy') && played && alive(battle).some(isAfloat)) state.cheap += 1;
    },
    struck(ctx) {
      const { battle, played, target, lost } = ctx;
      const state = stateOf(battle);
      if (played?.key !== ctx.key || state.wind === played.uid || target.hp + lost < target.maxHp * HIGH) return;
      state.wind = played.uid;
      addGauge(ctx, 'plume', 1);
    },
    shuffle(ctx) {
      if (!has(ctx.battle, 'reread')) return;
      addGauge(ctx, 'plume', 4);
      ctx.battle.discounts = [...ctx.battle.discounts, { kind: 'any', n: 9 }];
    },
  },

  view: ({ battle }) => [{
    id: 'plume', name: '羽翼', n: plumeOf(battle), max: null, text: '求索每看一张得 1 点，花掉能把敌人卷上天。',
    lifts: Object.fromEntries(alive(battle).map((foe) => [foe.uid, liftCost(foe)])),
  }],
  rate: ({ battle }) => Math.min(plumeOf(battle), 14) * 1.1 + alive(battle).filter(isAfloat).length * 3,
  /** 电脑玩家：弃掉杂音和太贵的，拿、打费用高的。 */
  answer(run, ask) {
    const worth = (card) => {
      const def = face(card);
      if (def.unplayable) return -5;
      const cost = def.cost === 'x' ? 2 : val(def.cost, card.up);
      return (def.tier || 0) * 2 + (ask.mode === 'page' ? cost * 2 : 1.5 - Math.abs(cost - 1)) + (isNimble(card) && ask.mode === 'seek' ? -9 : 0);
    };
    const ranked = [...ask.cards].sort((a, b) => worth(b) - worth(a));
    if (ask.mode === 'seek') {
      // 比整副牌平均差的就弃掉；有风之所向时弃牌本身就值，放宽一点。
      const { draw, discard, hand, rules } = run.battle;
      const deck = [...draw, ...discard, ...hand, ...ask.cards];
      const line = deck.reduce((sum, card) => sum + worth(card), 0) / deck.length + (rules.heading ? 1 : -0.3);
      return { uids: ranked.filter((card) => worth(card) < line).map((card) => card.uid) };
    }
    if (ask.mode === 'bury') return { uids: ranked.slice(-2).map((card) => card.uid) };
    if (ask.mode === 'note') return { uids: ranked.slice(-1).map((card) => card.uid) };
    return { uids: ranked.slice(0, ask.mode === 'keepOne' ? 1 : ask.max).map((card) => card.uid) };
  },
};

