/**
 * 发给前端的公开局面。随机种子、抽牌堆的顺序、还没翻开的内容都不在里面；
 * 抽牌堆只给张数和按名字排好的牌。每个字段的含义见接口说明。
 */
import { getCard } from '../../catalog.js';
import { BIND_CAP } from '../content/balance.js';
import { SUMMONS } from '../content/roster.js';
import { ENEMIES } from '../content/enemies.js';
import { EVENT_BY_ID } from '../content/events.js';
import { RELICS } from '../content/relics.js';
import { askRange } from './ask.js';
import { blockedReason, forecast, needsTarget } from './battle.js';
import { briefOf } from './brief.js';
import { optionLocked, PICKS } from './event.js';
import { priceOf, removePrice } from './loot.js';
import { nextNodes } from './map.js';
import { GAUGES, mechsOf } from './mechs.js';
import { previewCard } from './preview.js';
import { effectTexts } from './run-effects.js';
import { restAmount } from './run.js';
import { cardParts, plain, triggerText, envOf } from './text.js';
import { actOf } from './play.js';
import { costOf, face, isKept, isNimble, powerOf, refinable } from './traits.js';
import { passiveOf } from './triggers.js';
import { val } from './values.js';

/** 数值修正的收藏品没有触发效果，说明在这里按数值写。 */
const signed = (n) => (n > 0 ? `+${n}` : `−${-n}`);
const percent = (n) => `${signed(Math.round(n * 100))}%`;
const MOD_TEXT = {
  energy: (n) => `每回合费用 ${signed(n)}`,
  draw: (n) => `每回合抽牌 ${signed(n)}`,
  burnPlus: (n) => `施加灼燃时多 ${n} 层`,
  bindPlus: (n) => `施加束缚时多 ${n} 层`,
  vulnerable: (n) => `有易伤的敌人多受 ${Math.round(n * 100)}% 伤害`,
  supply: (n) => `作战得到的补给 ${percent(n)}`,
  price: (n) => `行商价格 ${percent(n)}`,
  choices: (n) => `战斗后多 ${n} 张牌可选`,
  restHeal: (n) => `休整回复 ${percent(n)} 生命上限`,
  revive: (n) => `倒下时回复 ${Math.round(n * 100)}% 生命，只生效一次`,
  keepBlock: (n) => `回合开始时保留 ${Math.round(n * 100)}% 护盾`,
};

export function relicView(id) {
  const { name, boss = false, mods = {}, triggers = [], pickup = [] } = RELICS.get(id);
  const lines = [
    ...Object.entries(mods).map(([key, n]) => `${MOD_TEXT[key](n)}。`),
    ...triggers.map((trigger) => triggerText(trigger)),
    ...(pickup.length ? [`${effectTexts(pickup).join('，')}。`] : []),
  ];
  return { id, name, boss, text: lines.join('') };
}

function ownerOf(key) {
  const card = key ? getCard(key) : null;
  return card && { key, id: card.id, name: card.name, stars: card.stars, stage: card.stage };
}

/** 牌面。费用 x 写成 -1；link 是联动的两位代号。 */
export function cardView(card, run = null) {
  const def = face(card);
  const shown = run ? { ...card, power: powerOf(run, card) } : card;
  const parts = cardParts(shown);
  return {
    uid: card.uid ?? null,
    id: card.id,
    name: def.name,
    kind: def.kind,
    tier: def.tier,
    op: def.op || null,
    link: def.link || null,
    cost: def.unplayable ? null : { x: -1 }[def.cost] ?? val(def.cost, card.up),
    refined: card.up,
    text: plain(parts),
    parts,
    brief: briefOf(shown),
    nimble: isNimble(card),
    keep: isKept(card),
    exhaust: Boolean(def.exhaust),
    target: needsTarget(def),
    act: actOf(def),
    chip: card.chip || null,
    grown: card.grown || 0,
    owner: ownerOf(card.key),
  };
}

/** 牌组里的牌多带一份精修后的样子，给休整和查看牌组用。 */
function deckView(card, run) {
  const next = refinable(card) ? cardView({ ...card, up: true }, run) : null;
  return { ...cardView(card, run), next: next && { cost: next.cost, text: next.text, parts: next.parts, brief: next.brief, nimble: next.nimble } };
}

function handView(run, card) {
  const reason = run.battle.asks.length ? '请先选好。' : blockedReason(run, card);
  const shown = { ...card, power: powerOf(run, card) };
  return {
    ...cardView(card, run),
    cost_now: face(card).unplayable ? null : costOf(run, card),
    playable: !reason,
    reason,
    live: cardParts(shown, run),
    brief: briefOf(shown, run),
    preview: previewCard(run, card),
  };
}

const statusList = (unit) => Object.entries(unit.status).map(([id, n]) => ({ id, n }));

function enemyView(run, enemy, plan) {
  const def = ENEMIES.get(enemy.id);
  const passive = passiveOf(enemy);
  return {
    uid: enemy.uid,
    id: enemy.id,
    model: def.model,
    name: def.name,
    kind: def.kind,
    hp: enemy.hp,
    max_hp: enemy.maxHp,
    block: enemy.block,
    statuses: statusList(enemy),
    bind_cap: enemy.cap,
    phase: enemy.phase + 1,
    phases: def.phases.length,
    phase_name: def.phases[enemy.phase].name || '',
    passive: passive && {
      name: passive.name,
      text: triggerText(passive, { enemy: true }),
      n: passive.every ? enemy.passive.n || 0 : null,
      every: passive.every || null,
    },
    bombs: enemy.bombs || [],
    intent: plan.get(enemy.uid) || null,
  };
}

function pile(cards, sorted = false) {
  const list = sorted ? [...cards].sort((a, b) => a.id.localeCompare(b.id) || a.uid - b.uid) : cards;
  return { count: cards.length, cards: list.map((card) => cardView(card)) };
}

/** 上场几位的计数：剑势、弹药、炸弹……按队伍顺序。 */
function gaugeViews(run) {
  const { battle } = run;
  return run.squad.flatMap((member) => {
    const [mech] = mechsOf({ squad: [member] });
    if (!mech) return [];
    const own = Object.keys(mech.gauges || {}).filter((id) => !GAUGES[id].hidden).map((id) => (
      { id, name: GAUGES[id].name, n: battle.gauge[id] || 0, max: GAUGES[id].max ?? null, text: GAUGES[id].text }
    ));
    return [...own, ...(mech.view?.(run) || [])].map((item) => ({ ...item, key: member.key }));
  });
}

const MODES = { discard: '弃掉', exhaust: '消耗', keep: '保留', stage: '保留并减费', cut: '减费', hone: '精修', copy: '复制', top: '放回抽牌堆顶' };

/** 正等玩家选什么。look 是翻出来的牌，option 是选项。 */
function askView(run) {
  const [ask] = run.battle.asks;
  if (!ask) return null;
  const { min, max } = askRange(run.battle);
  const count = min === max ? `${max}` : `最多 ${max}`;
  return {
    zone: ask.zone,
    mode: ask.mode,
    min,
    max,
    text: ask.text || `选 ${count} 张${MODES[ask.mode]}`,
    cards: ask.zone === 'look' ? ask.cards.map((card) => cardView(card, run)) : [],
    options: ask.options || [],
    owner: ownerOf(ask.ctx.key),
  };
}

const allyView = (ally) => {
  const { name, model } = SUMMONS.get(ally.id);
  return { uid: ally.uid, id: ally.id, key: ally.key, name, model, hp: ally.hp, max_hp: ally.maxHp, statuses: statusList(ally) };
};

/** 正在生效的持续牌；没有来源牌的（临时效果）不列。 */
function auraView(aura) {
  const card = cardView({ id: aura.card, key: aura.key, up: aura.up, power: aura.power });
  const env = envOf({ up: aura.up, power: aura.power });
  return { uid: aura.uid, id: aura.card, name: card.name, owner: card.owner, text: aura.fx ? triggerText(aura.fx, env) : card.text };
}

function battleView(run) {
  const { battle } = run;
  const { me } = battle;
  const plan = forecast(run);
  return {
    kind: battle.kind,
    turn: battle.turn,
    energy: battle.energy,
    label: battle.label,
    turns: battle.turns,
    ask: askView(run),
    gauges: gaugeViews(run),
    allies: battle.allies.map(allyView),
    draw_stopped: Boolean(battle.drawStopped),
    me: { hp: me.hp, max_hp: me.maxHp, block: me.block, statuses: statusList(me), bind_cap: BIND_CAP.me },
    enemies: battle.enemies.map((enemy) => enemyView(run, enemy, plan)),
    hand: battle.hand.map((card) => handView(run, card)),
    draw: pile(battle.draw, true),
    discard: pile(battle.discard),
    exhaust: pile(battle.exhaust),
    auras: battle.auras.filter((aura) => aura.card).map(auraView),
  };
}

function rewardView({ reward }) {
  return {
    kind: reward.kind,
    supply: reward.supply,
    relic: reward.relic && relicView(reward.relic),
    relics: reward.relics && reward.relics.map(relicView),
    cards: reward.cards && reward.cards.map((card) => cardView(card)),
  };
}

function shopView(run) {
  const { shop } = run;
  const goods = (item) => {
    const price = priceOf(run, item.price);
    return { price, sold: item.sold, affordable: price <= run.supply };
  };
  const price = removePrice(run);
  return {
    cards: shop.cards.map((item) => ({ ...cardView(item), ...goods(item) })),
    relics: shop.relics.map((item) => ({ ...relicView(item.id), ...goods(item) })),
    remove: { price, sold: shop.removed, affordable: price <= run.supply },
  };
}

function optionView(run, option, index) {
  const { odds, pick } = option;
  return {
    index,
    label: option.label,
    effects: effectTexts(option.fx || [], run),
    odds: odds ? { chance: Math.round(odds.chance * 100), win: effectTexts(odds.win, run), lose: effectTexts(odds.lose, run) } : null,
    locked: optionLocked(run, option),
    pick: pick ? { mode: pick, text: PICKS[pick].text, uids: run.deck.filter(PICKS[pick].test).map((card) => card.uid) } : null,
  };
}

function eventView(run) {
  const { id, name, text, options } = EVENT_BY_ID.get(run.event.id);
  return { id, name, text, options: options.map((option, index) => optionView(run, option, index)), done: run.event.done };
}

function mapView(run) {
  const { nodes, at, path, boss } = run.map;
  return { nodes, at, path, boss, options: run.screen === 'map' ? nextNodes(run.map) : [] };
}

export const memberView = ({ key, id, code, name, stars, stage, profession, team, owned }) => (
  { key, id, code, name, stars, stage, profession, team, owned }
);

/** 整局的公开局面。 */
export function publicRun(run) {
  const { screen } = run;
  return {
    run_id: run.id,
    screen,
    depth: run.depth,
    act: run.act,
    hp: run.hp,
    max_hp: run.maxHp,
    supply: run.supply,
    squad: run.squad.map(memberView),
    band: run.band || null,
    relics: run.relics.map((relic) => ({ ...relicView(relic.id), n: relic.n || 0, used: relic.id === 'needle' && Boolean(relic.used) })),
    deck: run.deck.map((card) => deckView(card, run)),
    map: mapView(run),
    battle: screen === 'battle' ? battleView(run) : null,
    reward: screen === 'reward' ? rewardView(run) : null,
    shop: screen === 'shop' ? shopView(run) : null,
    rest: screen === 'rest' ? { heal: restAmount(run), refine: run.deck.filter(refinable).map((card) => card.uid), trim: run.deck.map((card) => card.uid) } : null,
    chest: screen === 'chest' ? { relics: run.chest.relics.map(relicView) } : null,
    event: screen === 'event' ? eventView(run) : null,
    result: run.result,
    stats: { ...run.stats },
  };
}
