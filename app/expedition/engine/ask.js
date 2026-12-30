/**
 * 要玩家选的效果。牌先打出去，执行到这一条时停下，把剩下的效果记在 battle.asks 里，选完再接着执行。
 * 记的都是能存进数据库的普通数据，断线重连后照样接得上。
 * zone：hand 选手牌，look 选翻出来的几张牌（ask.cards），option 选一个选项（ask.options）。
 */
import { HttpError } from '../../errors.js';
import { runEffects } from './effects.js';
import { PICK_MODES } from './hand.js';
import { MECH_PICKS } from './mechs.js';
import { val } from './values.js';

/** 效果返回它，表示已经停下来等玩家选。 */
export const ASKING = Symbol('asking');

function queue(ctx, ask, rest) {
  const { by, act, key, up, power, card, target, tossed, spent, depth } = ctx;
  const kept = {
    by: by ?? null, act: act ?? null, key: key ?? '', up, power, card: card || null, target: target?.uid || null, tossed: tossed || 0, spent: spent || 0, depth: depth || 0,
  };
  ctx.battle.asks = [...ctx.battle.asks, { ...ask, rest, ctx: kept }];
  return ASKING;
}

/** 效果 pick：选手牌。手牌不够选时直接全部处理掉，接着往下执行。 */
export function askPick(ctx, fx, rest) {
  const { battle } = ctx;
  const n = val(fx.n, ctx.up);
  if (!battle.hand.length) return null;
  // 回合结束时没法再问玩家，直接从左边拿。
  if (battle.ending || (!fx.upTo && battle.hand.length <= n && !battle.asks.length)) {
    PICK_MODES[fx.mode](ctx, fx.upTo ? [] : battle.hand.slice(0, n), val(fx.by, ctx.up) || 0);
    return null;
  }
  return queue(ctx, { zone: 'hand', mode: fx.mode, min: fx.upTo ? 0 : n, max: n, cut: val(fx.by, ctx.up) || 0 }, rest);
}

/**
 * 给干员机制用：选翻出来的牌（cards，已经离开原来的牌堆），或选一个选项（options：[{ id, name, text }]）。
 * 选完执行机制里登记的 picks[mode](ctx, 选中的, ask)，没选中的牌在 ask.cards 里自己处理；data 是要带到那时的数据。
 * 写法：效果函数里 return askChoice(ctx, { zone: 'look', mode: 'seek', cards, max: 1 }, rest)。
 */
export function askChoice(ctx, { zone, mode, min = 0, max = 1, text = '', cards = [], options = [], data = null }, rest) {
  const ask = { zone, mode, min, max, text, cards, options, data };
  if (!ctx.battle.ending) return queue(ctx, ask, rest);
  MECH_PICKS[mode](ctx, [], ask);
  return null;
}

const listOf = (battle, ask) => ({ hand: battle.hand, look: ask.cards, option: ask.options })[ask.zone];

/** 现在要选几个：最少 min，最多 max。 */
export function askRange(battle) {
  const [ask] = battle.asks;
  const max = Math.min(ask.max, listOf(battle, ask).length);
  return { min: Math.min(ask.min, max), max };
}

function resolve(run, chosen, events) {
  const { battle } = run;
  const [ask, ...others] = battle.asks;
  battle.asks = others;
  const target = battle.enemies.find((enemy) => enemy.uid === ask.ctx.target) || null;
  const ctx = { ...ask.ctx, run, battle, events, src: battle.me, target };
  if (ask.zone === 'hand') PICK_MODES[ask.mode](ctx, chosen, ask.cut);
  else MECH_PICKS[ask.mode](ctx, chosen, ask);
  runEffects(ctx, ask.rest);
}

/** 前面的选择把手牌用完了，后面排着的就不用再问。 */
export function clearAsks(run, events) {
  const { battle } = run;
  const forced = ([ask]) => ask?.zone === 'hand' && (!battle.hand.length || battle.hand.length <= ask.min);
  while (!battle.over && forced(battle.asks)) resolve(run, [...battle.hand], events);
  if (battle.over) battle.asks = [];
}

/** 玩家选好了：牌用 uids，选项用 ids。 */
export function answerAsk(run, { uids, ids }, events) {
  const { battle } = run;
  if (!battle.asks.length) throw new HttpError(400, '现在不用选。');
  const [ask] = battle.asks;
  const given = ask.zone === 'option' ? ids : uids;
  const wanted = Array.isArray(given) ? [...new Set(given.map((item) => (ask.zone === 'option' ? String(item) : Number(item))))] : [];
  const field = ask.zone === 'option' ? 'id' : 'uid';
  const chosen = wanted.map((id) => listOf(battle, ask).find((item) => item[field] === id));
  const { min, max } = askRange(battle);
  if (chosen.some((item) => !item) || chosen.length < min || chosen.length > max) throw new HttpError(400, '请先选好。');
  resolve(run, chosen, events);
}
