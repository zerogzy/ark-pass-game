/**
 * 发给前端的公开局面。随机种子、抽牌堆的顺序、还没翻开的内容都不在里面；
 * 抽牌堆只给张数和按名字排好的牌。每个字段的含义见接口说明。
 */
import { getCard } from '../../catalog.js';
import { BIND_CAP } from '../content/balance.js';
import { CARDS } from '../content/cards.js';
import { CHIPS } from '../content/chips.js';
import { ENEMIES } from '../content/enemies.js';
import { EVENT_BY_ID } from '../content/events.js';
import { RELICS } from '../content/relics.js';
import { blockedReason, costOf, forecast, needsTarget, pickCount } from './battle.js';
import { priceOf, removePrice } from './loot.js';
import { nextNodes } from './map.js';
import { previewCard } from './preview.js';
import { roomView } from './rooms.js';
import { effectTexts, refinable } from './run-effects.js';
import { restAmount } from './run.js';
import { bonusesOf } from './squad.js';
import { briefOf, cardParts, plain, triggerText } from './text.js';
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

export function bonusView({ id, name, count, triggers = [], maxHp, supply }) {
  const parts = [maxHp && `生命上限 +${maxHp}`, supply && `开局补给 +${supply}`].filter(Boolean);
  return { id, name, count, text: triggers.length ? triggers.map((trigger) => triggerText(trigger)).join('') : `${parts.join('，')}。` };
}

function ownerOf(key) {
  const card = key ? getCard(key) : null;
  return card && { key, id: card.id, name: card.name, stars: card.stars, stage: card.stage };
}

export function chipView(id) {
  if (!id) return null;
  const { name, text } = CHIPS.get(id);
  return { id, name, text };
}

export function cardView(card) {
  const def = CARDS.get(card.id);
  const parts = cardParts(card);
  return {
    uid: card.uid ?? null,
    id: card.id,
    name: def.name,
    kind: def.kind,
    cost: def.unplayable ? null : val(def.cost, card.up),
    refined: card.up,
    text: plain(parts),
    parts,
    brief: briefOf(card),
    exhaust: Boolean(def.exhaust),
    target: needsTarget(def),
    pick: def.pick || null,
    signature: Boolean(def.op),
    owner: ownerOf(card.key),
    chip: chipView(card.chip),
  };
}

/** 牌组里的牌多带一份精修后的样子，给休整和查看牌组用。 */
function deckView(card) {
  const next = refinable(card) ? cardView({ ...card, up: true }) : null;
  return { ...cardView(card), next: next && { cost: next.cost, text: next.text, parts: next.parts, brief: next.brief } };
}

function handView(run, card) {
  const reason = blockedReason(run, card);
  const def = CARDS.get(card.id);
  return {
    ...cardView(card),
    cost: def.unplayable ? null : costOf(run, card),
    playable: !reason,
    reason,
    live: cardParts(card, run),
    brief: briefOf(card, run),
    picks: pickCount(run.battle, def),
    preview: previewCard(run, card),
  };
}

const statusList = (unit) => Object.entries(unit.status).map(([id, n]) => ({ id, n }));

function enemyView(run, enemy, plan) {
  const def = ENEMIES.get(enemy.id);
  const passive = passiveOf(enemy);
  const { name } = getCard(def.op);
  return {
    uid: enemy.uid,
    id: enemy.id,
    key: def.op,
    name,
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
    intent: plan.get(enemy.uid) || null,
  };
}

function pile(cards, sorted = false) {
  const list = sorted ? [...cards].sort((a, b) => a.id.localeCompare(b.id) || a.uid - b.uid) : cards;
  return { count: cards.length, cards: list.map(cardView) };
}

/** 特殊作战的附加规则：名字和说明取自开打的那个房间。 */
function battleRule({ label, turns, turn }) {
  const rule = label && EVENT_BY_ID.get(label).rule;
  return rule ? { id: label, ...rule, left: turns ? turns - turn + 1 : null } : null;
}

function battleView(run) {
  const { battle } = run;
  const { me } = battle;
  const plan = forecast(run);
  return {
    kind: battle.kind,
    turn: battle.turn,
    rule: battleRule(battle),
    energy: battle.energy,
    mimic: (battle.mimic || []).map((uid) => cardView(run.deck.find((card) => card.uid === uid))),
    draw_stopped: Boolean(battle.drawStopped),
    me: { hp: me.hp, max_hp: me.maxHp, block: me.block, statuses: statusList(me), bind_cap: BIND_CAP.me },
    enemies: battle.enemies.map((enemy) => enemyView(run, enemy, plan)),
    hand: battle.hand.map((card) => handView(run, card)),
    draw: pile(battle.draw, true),
    discard: pile(battle.discard),
    exhaust: pile(battle.exhaust),
    auras: battle.auras.map((aura) => {
      const card = cardView({ id: aura.card, key: aura.key, up: aura.up, power: aura.power });
      const trigger = CARDS.get(aura.card).fx[aura.fx];
      return { uid: aura.uid, id: aura.card, name: card.name, owner: card.owner, text: triggerText(trigger, { up: aura.up, power: aura.power }) };
    }),
  };
}

function rewardView({ reward }) {
  return {
    kind: reward.kind,
    supply: reward.supply,
    relic: reward.relic && relicView(reward.relic),
    relics: reward.relics && reward.relics.map(relicView),
    cards: reward.cards && reward.cards.map((card) => ({ ...cardView(card), guest: card.guest })),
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
    cards: shop.cards.map((item) => ({ ...cardView(item), guest: item.guest, ...goods(item) })),
    relics: shop.relics.map((item) => ({ ...relicView(item.id), ...goods(item) })),
    remove: { price, sold: shop.removed, affordable: price <= run.supply },
  };
}

function mapView(run) {
  const { nodes, at, path } = run.map;
  return { nodes, at, path, bounty: run.flags.bounty?.act === run.act && run.flags.bounty.at === undefined ? run.flags.bounty.node : null, options: run.screen === 'map' ? nextNodes(run.map) : [] };
}

export const memberView = ({ key, id, name, stars, stage, profession, team, borrowed, hp }) => (
  { key, id, name, stars, stage, profession, team, borrowed, hp }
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
    bonuses: bonusesOf(run.squad).map(bonusView),
    chips: run.chips.map(({ id }) => chipView(id)),
    relics: run.relics.map((relic) => ({ ...relicView(relic.id), n: relic.n || 0, used: relic.id === 'needle' && Boolean(relic.used) })),
    deck: run.deck.map(deckView),
    map: mapView(run),
    battle: screen === 'battle' ? battleView(run) : null,
    reward: screen === 'reward' ? rewardView(run) : null,
    shop: screen === 'shop' ? shopView(run) : null,
    rest: screen === 'rest' ? { heal: restAmount(run), refine: run.deck.filter(refinable).map((card) => card.uid) } : null,
    event: screen === 'event' ? roomView(run) : null,
    result: run.result,
    stats: { ...run.stats },
  };
}
