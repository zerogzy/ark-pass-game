/** 手牌和牌堆：抽、弃、消耗、生成、拿回，以及灵动和减费。战斗里的牌不原地改，要改就换成新的一份，副本之间才不会互相影响。 */
import { HAND_MAX, PLAY_CAP, SHUFFLE_CAP } from '../content/balance.js';
import { emit } from './effects.js';
import { autoPlay } from './play.js';
import { hook } from './mechs.js';
import { pickSome, random, shuffle } from './rng.js';
import { costOf, face, isNimble, refinable } from './traits.js';
import { fire } from './triggers.js';
import { perBonus, val } from './values.js';

/** 离开手牌时去掉只在手里有效的记号。 */
export function settled(card) {
  if (!card.cut && !card.kept && !card.waited) return card;
  const { cut, kept, waited, ...rest } = card;
  return rest;
}

/** 这回合不能再抽了，提示一次。why：plays 打牌太多，shuffles 弃牌堆洗得太多。 */
function stopDrawing({ battle, events }, why, n) {
  if (!battle.drawStopped) events.push({ type: 'draw_stop', why, n });
  battle.drawStopped = true;
}

/** 抽牌堆空了就把弃牌堆洗回来，返回还有没有牌可拿。一回合洗回来的次数有上限；要从牌堆顶拿牌的机制都走这里。 */
export function refill(ctx) {
  const { run, battle, events } = ctx;
  if (battle.draw.length) return true;
  if (!battle.discard.length) return false;
  if (battle.shuffles >= SHUFFLE_CAP) {
    stopDrawing(ctx, 'shuffles', SHUFFLE_CAP);
    return false;
  }
  battle.shuffles += 1;
  battle.draw = shuffle(run, battle.discard);
  battle.discard = [];
  events.push({ type: 'shuffle', count: battle.draw.length });
  fire(ctx, 'shuffle');
  return battle.draw.length > 0;
}

/** 抽牌：抽牌堆空了就把弃牌堆洗回去；手牌满了不再抽。这回合打牌太多、洗牌太多也不再抽。返回抽到的牌。 */
export function drawCards(ctx, count) {
  const { battle, events } = ctx;
  const drawn = [];
  if (battle.played >= PLAY_CAP) {
    stopDrawing(ctx, 'plays', PLAY_CAP);
    return drawn;
  }
  for (let i = 0; i < count && battle.hand.length < HAND_MAX; i += 1) {
    if (!refill(ctx)) break;
    const card = battle.draw.pop();
    battle.hand.push(card);
    drawn.push(card);
    events.push({ type: 'draw', uid: card.uid });
    hook(ctx, 'drawn', card);
  }
  return drawn;
}

export function exhaustCard(ctx, card) {
  ctx.battle.exhaust.push(settled(card));
  ctx.events.push({ type: 'exhaust', uid: card.uid });
  fire({ ...ctx, gone: card }, 'exhaust');
}

export function exhaustCards(ctx, cards) {
  ctx.battle.hand = ctx.battle.hand.filter((card) => !cards.includes(card));
  ctx.tossed = (ctx.tossed || 0) + cards.length;
  for (const card of cards) exhaustCard(ctx, card);
}

/** 因效果弃牌：先一起离手，再逐张触发弃牌效果，最后灵动的牌按弃掉的顺序自己打出来。 */
export function discardCards(ctx, cards) {
  const { battle } = ctx;
  battle.hand = battle.hand.filter((card) => !cards.includes(card));
  const gone = cards.map(settled);
  for (const card of gone) {
    battle.discard.push(card);
    battle.discards += 1;
    ctx.events.push({ type: 'discard', uid: card.uid, why: 'effect', nimble: isNimble(card) });
  }
  ctx.tossed = (ctx.tossed || 0) + gone.length;
  for (const card of gone) fire({ ...ctx, gone: card }, 'discard');
  for (const card of gone) if (isNimble(card)) autoPlay(ctx, card);
}

/** 生成一张牌。手牌满了改放进弃牌堆。 */
export function createCard(ctx, id, { to = 'hand', up = false, ...more } = {}) {
  const { run, battle } = ctx;
  const card = { uid: run.nextUid, id, key: ctx.key ?? '', up, power: ctx.power, token: true, ...more };
  run.nextUid += 1;
  const place = to === 'hand' && battle.hand.length >= HAND_MAX ? 'discard' : to;
  if (place === 'draw') battle.draw.splice(Math.floor(random(run) * (battle.draw.length + 1)), 0, card);
  else battle[place].push(card);
  emit(ctx, { type: 'create', uid: card.uid, id, key: card.key, up, to: place });
  return card;
}

export const replaceInHand = (battle, chosen, change) => {
  battle.hand = battle.hand.map((card) => (chosen.includes(card) ? { ...card, ...change(card) } : card));
};

/** 选中手牌之后做什么：discard 弃掉，exhaust 消耗，keep 保留，stage 保留并减费，cut 减费，hone 本场精修，copy 复制，top 放回抽牌堆顶。 */
export const PICK_MODES = {
  discard: discardCards,
  exhaust: exhaustCards,
  keep: ({ battle }, cards) => replaceInHand(battle, cards, () => ({ kept: true })),
  stage: ({ battle }, cards, n) => replaceInHand(battle, cards, (card) => ({ kept: true, cut: (card.cut || 0) + n })),
  cut: ({ battle }, cards, n) => replaceInHand(battle, cards, (card) => ({ cut: (card.cut || 0) + n })),
  hone: ({ battle }, cards) => replaceInHand(battle, cards.filter(refinable), () => ({ up: true })),
  /** 复制出来的不带芯片：两张装了减费芯片的备份会免费互相复制，没有尽头。 */
  copy(ctx, cards) {
    for (const { id, key, power, up } of cards) createCard({ ...ctx, key, power }, id, { up });
  },
  top({ battle }, cards) {
    battle.hand = battle.hand.filter((card) => !cards.includes(card));
    battle.draw.push(...cards.map(settled));
  },
};

export const HAND_OPS = {
  /** 弃牌：how 是 all 弃光手牌，不写就随机弃 n 张。 */
  discard(ctx, fx) {
    const { hand } = ctx.battle;
    discardCards(ctx, fx.how === 'all' ? [...hand] : pickSome(ctx.run, hand, val(fx.n, ctx.up)));
  },

  /** 消耗全部手牌。 */
  burnHand: (ctx) => exhaustCards(ctx, [...ctx.battle.hand]),

  /** 生成 n 张小牌，refined 是已精修的。 */
  create(ctx, fx) {
    const n = val(fx.n, ctx.up) + perBonus(ctx, fx.per);
    if (n <= 0) return;
    for (let i = 0; i < n; i += 1) createCard(ctx, fx.card, { to: fx.to, up: Boolean(val(fx.refined, ctx.up)) });
    fire({ ...ctx, made: fx.card }, 'create');
  },

  /** 往弃牌堆里塞杂音。 */
  add(ctx, fx) {
    for (let i = 0; i < fx.n; i += 1) createCard({ ...ctx, key: '', power: 1 }, fx.card, { to: 'discard' });
  },

  /** 把弃牌堆最上面的牌拿回手里；only 限定哪一类。 */
  recover(ctx, fx) {
    const { battle } = ctx;
    for (let i = 0; i < val(fx.n, ctx.up) && battle.hand.length < HAND_MAX; i += 1) {
      const card = battle.discard.findLast((item) => !fx.only || RECOVER[fx.only].test(item));
      if (!card) return;
      battle.discard = battle.discard.filter((item) => item !== card);
      battle.hand.push(card);
      ctx.events.push({ type: 'recover', uid: card.uid });
    }
  },

  /** 随机一张手牌（或全部）这一次出牌便宜 n 点。 */
  cut(ctx, fx) {
    const { battle, run } = ctx;
    const able = battle.hand.filter((card) => !face(card).unplayable && costOf(run, card) > 0);
    PICK_MODES.cut(ctx, fx.how === 'all' ? able : pickSome(run, able, 1), val(fx.n, ctx.up));
  },

  /** 这回合下一张（某类）牌便宜 n 点。 */
  discount(ctx, fx) {
    ctx.battle.discounts = [...ctx.battle.discounts, { kind: fx.kind || 'any', n: val(fx.n, ctx.up) }];
  },

  /** 随机精修手里 n 张牌，只管这场战斗。 */
  hone(ctx, fx) {
    const able = ctx.battle.hand.filter(refinable);
    PICK_MODES.hone(ctx, fx.how === 'all' ? able : pickSome(ctx.run, able, val(fx.n, ctx.up)));
  },
};

/** 拿回时可以限定的种类。 */
export const RECOVER = {
  nimble: { text: '有灵动的', test: isNimble },
  attack: { text: '攻击', test: (card) => face(card).kind === 'attack' },
  skill: { text: '技巧', test: (card) => face(card).kind === 'skill' },
};
