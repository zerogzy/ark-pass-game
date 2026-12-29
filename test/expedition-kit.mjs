/** 远征测试共用：摆一个指定的战斗局面，以及把说明文字里的数字读出来。 */
import { getCard } from '../app/catalog.js';
import { STATUSES } from '../app/expedition/content/keywords.js';
import { startBattle } from '../app/expedition/engine/battle.js';
import { createRun } from '../app/expedition/engine/run.js';
import { memberOf } from '../app/expedition/engine/squad.js';

/** 四个职业、四个阵营都不同，没有队伍加成。 */
export const PLAIN = ['char_122_beagle:1', 'char_283_midn:1', 'char_237_gravel:1', 'char_290_vigna:1'];

export const newRun = (more = {}) => createRun({
  runId: 'test', seed: 7, depth: 1, guests: [], ...more, squad: (more.squad || PLAIN).map((key) => memberOf(getCard(key))),
});

let uid = 1000;
export const card = (id, up = false) => {
  uid += 1;
  return { uid, id, key: 'char_283_midn:1', up, power: 1 };
};

/**
 * 一场战斗：hand 是手牌，敌人默认两名，血很厚。抽牌堆里垫满没有效果的杂音，免得影响结果。
 * relics 只写代号；开场的触发已经执行，事件在 opening 里。
 */
export function fight({ hand = [], enemies = ['nearl', 'nearl'], relics = [], kind = 'battle', hp = 500, squad } = {}) {
  const run = newRun({ squad });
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
    else if ((match = part.match(/(弃掉|消耗) (\d+) 张手牌/))) out.push([match[1] === '弃掉' ? 'discard' : 'exhaust', Number(match[2]), 'me']);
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
