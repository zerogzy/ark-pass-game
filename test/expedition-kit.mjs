/** 远征测试共用：摆一个指定的战斗局面，以及把说明文字里的数字读出来。 */
import { getCard } from '../app/catalog.js';
import { CARDS } from '../app/expedition/content/cards.js';
import { OPERATORS } from '../app/expedition/content/roster.js';
import { pickCards, playCard, startBattle } from '../app/expedition/engine/battle.js';
import { createRun } from '../app/expedition/engine/run.js';
import { memberOf } from '../app/expedition/engine/squad.js';
import { STATUSES } from '../app/expedition/engine/statuses.js';
import { needsTarget } from '../app/expedition/engine/play.js';
import { face } from '../app/expedition/engine/traits.js';

/** 只有 W：她的天赋只在炸弹爆炸时生效，不会干扰别的结果。 */
export const PLAIN = ['w'];
export const CODES = [...OPERATORS.keys()];

export const squadOf = (codes, owned = false, stage = 1) => codes.map((code) => memberOf(getCard(`${OPERATORS.get(code).id}:${stage}`), owned));

/** 开一局，直接站在地图上；分队在 expedition-bands.test.mjs 里测，这里不带。 */
export const newRun = ({ squad = PLAIN, ...more } = {}) => {
  const run = createRun({ runId: 'test', seed: 7, depth: 1, ...more, squad: squadOf(squad) });
  return Object.assign(run, { screen: 'map', bands: [] });
};

let uid = 1000;
const ownerKey = (id) => {
  const def = CARDS.get(id);
  const code = def.link ? def.link[0] : def.op;
  return code ? `${OPERATORS.get(code).id}:1` : '';
};

export const card = (id, up = false, more = {}) => {
  uid += 1;
  return { uid, id, key: ownerKey(id), up, power: 1, ...(CARDS.get(id).token ? { token: true } : {}), ...more };
};

/**
 * 一场战斗：hand 是手牌，敌人默认两名士兵，血很厚。抽牌堆里垫满没有效果的杂音，免得影响结果。
 * relics 只写代号；开场的触发已经执行，事件在 opening 里。
 */
export function fight({ hand = [], enemies = ['soldier', 'soldier'], relics = [], kind = 'battle', hp = 500, squad, seed } = {}) {
  const run = newRun({ squad, seed: seed ?? 7 });
  run.relics = relics.map((id) => ({ id, n: 0 }));
  run.maxHp = 100;
  run.hp = 100;
  run.deck = Array.from({ length: 30 }, () => card('noise'));
  run.screen = 'battle';
  const opening = [];
  startBattle(run, kind, enemies, opening);
  for (const enemy of run.battle.enemies) {
    enemy.maxHp = hp;
    enemy.hp = hp;
  }
  if (hand.length) run.battle.hand = hand;
  run.battle.energy = 10;
  return { run, battle: run.battle, me: run.battle.me, foe: run.battle.enemies[0], opening };
}

/** 打出手里的一张，要选牌就从左边拿；返回全部事件。uids 指定选哪几张。 */
export function use({ run, battle }, item, { target = 'e1', uids = null } = {}) {
  const events = [];
  playCard(run, { uid: item.uid, target: needsTarget(face(item)) ? target : null }, events);
  while (battle.asks.length) {
    const [ask] = battle.asks;
    pickCards(run, { uids: uids || battle.hand.slice(0, Math.min(ask.max, battle.hand.length)).map((one) => one.uid) }, events);
  }
  return events;
}

/** 摆好一张牌直接打出去。prepare 用来改局面。 */
export function cast(id, { up = false, prepare = () => {}, extra = [], ...more } = {}) {
  const it = card(id, up);
  const scene = fight({ hand: [it, ...extra], ...more });
  prepare(scene);
  return { ...scene, it, events: use(scene, it) };
}

export const numbers = (events, type = 'hit') => events.filter((event) => event.type === type).map((event) => event.n);

const STATUS_ID = Object.fromEntries(Object.entries(STATUSES).map(([id, { name }]) => [name, id]));

/** 从一段说明里读出承诺的效果，每条是 [种类, 数值, 对谁]；对象是 me、all 或 one。 */
export function promised(text) {
  const out = [];
  for (const part of text.split(/[，。]/).filter(Boolean)) {
    const all = part.includes('所有敌人');
    const who = all ? 'all' : 'one';
    let match;
    if ((match = part.match(/造成 (\d+) 点伤害/))) out.push(['hit', Number(match[1]), who]);
    else if ((match = part.match(/共 (\d+) 次/))) out.at(-1)[3] = Number(match[1]);
    else if ((match = part.match(/获得 (\d+) 点护盾/))) out.push(['block', Number(match[1]), 'me']);
    else if ((match = part.match(/回复 (\d+) 点生命/))) out.push(['heal', Number(match[1]), 'me']);
    else if ((match = part.match(/自己失去 (\d+) 点生命/))) out.push(['lose', Number(match[1]), 'me']);
    else if ((match = part.match(/失去 (\d+) 点生命/))) out.push(['lose', Number(match[1]), who]);
    else if ((match = part.match(/获得 (\d+) 点费用/))) out.push(['energy', Number(match[1]), 'me']);
    else if ((match = part.match(/抽 (\d+) 张牌/))) out.push(['draw', Number(match[1]), 'me']);
    else if ((match = part.match(/获得 (\d+) 层(..)/))) out.push([STATUS_ID[match[2]], Number(match[1]), 'me']);
    else if ((match = part.match(/施加 (\d+) 层(..)/))) out.push([STATUS_ID[match[2]], Number(match[1]), who]);
    else if ((match = part.match(/^(弃掉|消耗) (\d+) 张手牌/))) out.push([match[1] === '弃掉' ? 'discard' : 'exhaust', Number(match[2]), 'me']);
  }
  return out;
}

/** 把同一批事件整理成和 promised 一样的写法。foes 是场上敌人数。 */
export function happened(events, foes = 2) {
  const out = [];
  const add = (kind, n, who) => {
    const last = out.at(-1);
    if (last && last.kind === kind && last.n === n && who !== 'me' && last.who !== 'me') last.to.push(who);
    else out.push({ kind, n, who: who === 'me' ? 'me' : 'foe', to: [who] });
  };
  for (const event of events) {
    if (event.type === 'hit') add('hit', event.n, event.to);
    if (event.type === 'block') add('block', event.n, 'me');
    if (event.type === 'heal') add('heal', event.n, 'me');
    if (event.type === 'lose') add('lose', event.n, event.who);
    if (event.type === 'energy') add('energy', event.n, 'me');
    if (event.type === 'status') add(event.id, event.n, event.who);
    if (event.type === 'draw') out.push({ kind: 'draw', n: 1, who: 'me', to: ['me'] });
    if (event.type === 'discard' || event.type === 'exhaust') out.push({ kind: event.type, n: 1, who: 'me', to: ['me'] });
  }
  const list = [];
  for (const { kind, n, who, to } of out) {
    const last = list.at(-1);
    if (['draw', 'discard', 'exhaust'].includes(kind) && last?.[0] === kind) last[1] += 1;
    else if (who === 'me') list.push([kind, n, 'me']);
    else {
      const all = new Set(to).size === foes;
      const times = to.length / (all ? foes : 1);
      list.push(kind === 'hit' && times > 1 ? [kind, n, all ? 'all' : 'one', times] : [kind, n, all ? 'all' : 'one']);
    }
  }
  return list;
}
