/** 残响远征：缪尔赛思、霍尔海雅、圣聆初雪、羽毛笔、死芒、蓝毒的机制和牌。 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { getCard } from '../app/catalog.js';
import { CARDS, linksOf } from '../app/expedition/content/cards.js';
import { ENEMIES } from '../app/expedition/content/enemies.js';
import { OPERATOR_LIST } from '../app/expedition/content/ops/index.js';
import { pairNote } from '../app/expedition/content/pairs.js';
import { askRange } from '../app/expedition/engine/ask.js';
import { blockedReason, endTurn, pickCards, playCard, startBattle } from '../app/expedition/engine/battle.js';
import { briefOf } from '../app/expedition/engine/brief.js';
import { MECH_LIST } from '../app/expedition/engine/ops/index.js';
import { STEPS } from '../app/expedition/engine/ops/crow.js';
import { memberOf } from '../app/expedition/engine/squad.js';
import { cardParts, plain } from '../app/expedition/engine/text.js';

const MINE = ['mlyss', 'heyak', 'sbell', 'crow', 'necras', 'bluep'];
const member = (code) => memberOf(getCard(`${OPERATOR_LIST.find((item) => item.code === code).id}:1`), false);

/** 一场布置好的战斗：手牌、敌人生命都由测试定，费用管够。 */
function fight(codes, hand, { foes = ['soldier'], hp = 200, me = 70, up = false } = {}) {
  const squad = codes.map(member);
  const run = {
    runId: 't', seed: 7, rng: 7, depth: 1, act: 1, squad, relics: [], hp: me, maxHp: me, nextUid: 100, supply: 0, deck: [], flags: {}, ops: {}, marks: {},
    stats: { turns: 0, kills: 0, cards: 0, damage: 0 },
  };
  startBattle(run, 'battle', foes, []);
  const { battle } = run;
  for (const foe of battle.enemies) Object.assign(foe, { hp, maxHp: hp, block: 0 });
  battle.draw = [];
  battle.discard = [];
  battle.hand = hand.map((id, index) => ({ uid: index + 1, id, key: squad.find((item) => item.code === (CARDS.get(id).op || CARDS.get(id).link[0])).key, up, power: 1 }));
  battle.energy = 20;
  return run;
}

const [first, second] = [0, 1];
const foeOf = (run, index = first) => run.battle.enemies[index];
const play = (run, id, index = first) => {
  const events = [];
  playCard(run, { uid: run.battle.hand.find((card) => card.id === id).uid, target: foeOf(run, index).uid }, events);
  return events;
};
const pile = (ids, from, key) => ids.map((id, index) => ({ uid: from + index, id, key, up: false, power: 1 }));

test('六位各 20 张上下，起始牌 10 张，能力牌 4–5 张，王牌 3–4 张，机制不撞名', () => {
  for (const op of OPERATOR_LIST.filter(({ code }) => MINE.includes(code))) {
    const count = (check) => op.cards.filter(check).length;
    assert.ok(op.cards.length >= 20 && op.cards.length <= 21, op.name);
    assert.equal(op.deck.length, 10, op.name);
    assert.ok(op.deck.every((id) => CARDS.has(id)), op.name);
    assert.ok(count((card) => card.kind === 'power') >= 4 && count((card) => card.kind === 'power') <= 5, op.name);
    assert.ok(count((card) => card.tier === 3) >= 3 && count((card) => card.tier === 3) <= 4, op.name);
    assert.equal(op.paths.length, 3, op.name);
  }
  const seen = new Map();
  for (const mech of MECH_LIST) {
    for (const field of ['ops', 'counts', 'conditions', 'picks', 'statuses', 'gauges']) {
      for (const name of Object.keys(mech[field] || {})) {
        assert.ok(!seen.has(`${field}.${name}`), `${mech.code} 和 ${seen.get(`${field}.${name}`)} 都有 ${name}`);
        seen.set(`${field}.${name}`, mech.code);
      }
    }
  }
});

test('没有一张牌既伤敌又给护盾', () => {
  const hurts = (fx) => ['hit', 'burst', 'ring', 'cull', 'mow', 'pass', 'pressure', 'rave', 'proof', 'flowHits'].includes(fx.op) || (fx.op === 'lose' && fx.to !== 'self');
  for (const card of CARDS.values()) {
    if (!MINE.includes(card.op) && !card.link?.some((code) => MINE.includes(code))) continue;
    for (const fx of [card.fx, card.up?.fx || []]) assert.ok(!(fx.some(hurts) && fx.some((item) => item.op === 'block')), card.name);
  }
});

test('说明和小牌面都写得出来，没有漏填的字', () => {
  for (const card of CARDS.values()) {
    if (!MINE.includes(card.op) && !card.link) continue;
    const codes = card.link || [card.op];
    for (const up of [false, true]) {
      const run = fight(codes, [card.id], { up });
      const text = plain(cardParts({ id: card.id, up, power: 1 }));
      assert.ok(text && !/undefined|NaN|null|\{|。。|，，/.test(text), `${card.name}：${text}`);
      const brief = briefOf(run.battle.hand[0], run);
      assert.ok(brief.length, card.name);
      for (const item of brief) assert.ok(item.id && item.label !== undefined && !Number.isNaN(item.n), `${card.name} ${JSON.stringify(item)}`);
    }
  }
});

test('联动牌两位都在队里才出现，任意两位都有一句话', () => {
  assert.ok(linksOf(['sbell', 'w']).includes('link_sbell_w'));
  assert.ok(!linksOf(['sbell', 'crow']).includes('link_sbell_w'));
  const codes = OPERATOR_LIST.map((item) => item.code);
  for (const a of codes) for (const b of codes) if (a < b) assert.ok(pairNote(a, b), `${a} ${b}`);
});

test('蓝毒：一段一层，回合结束发作再退三分之一，不看护盾；毒死最后一名就赢', () => {
  const run = fight(['bluep'], ['bluep_double', 'bluep_coat', 'bluep_catalyze']);
  play(run, 'bluep_double');
  assert.equal(foeOf(run).status.venom, 2);
  play(run, 'bluep_coat');
  const once = foeOf(run).status.venom;
  assert.ok(once > 2);
  play(run, 'bluep_catalyze');
  assert.equal(foeOf(run).status.venom, once * 2);
  foeOf(run).block = 50;
  const { hp } = foeOf(run);
  endTurn(run, []);
  assert.equal(foeOf(run).hp, hp - once * 2);
  assert.equal(foeOf(run).status.venom, once * 2 - Math.ceil((once * 2) / 3));

  const last = fight(['bluep'], ['bluep_coat'], { hp: 6 });
  play(last, 'bluep_coat');
  endTurn(last, []);
  assert.equal(last.battle.over, 'win');
});

test('羽毛笔：打中几名回几点；击倒记笔，到数了每段更疼，只留到这一局', () => {
  const run = fight(['crow'], ['crow_sweep', 'crow_sweep'], { foes: ['soldier', 'soldier'], hp: 40 });
  run.battle.me.hp = 50;
  play(run, 'crow_sweep');
  assert.equal(run.battle.me.hp, 52);
  foeOf(run, second).hp = 1;
  play(run, 'crow_sweep');
  assert.equal(run.ops.crow.marks, 1);
  run.ops = { crow: { marks: STEPS[1] } };
  run.battle.hand = [{ uid: 50, id: 'crow_cut', key: run.squad[0].key, up: false, power: 1 }];
  const { hp } = foeOf(run);
  play(run, 'crow_cut');
  assert.equal(hp - foeOf(run).hp, 2 * (CARDS.get('crow_cut').fx[0].n + 2));
});

test('死芒：开场一名，烧牌再来，满三名改为升级；悼词不能拿悼词', () => {
  const run = fight(['necras'], ['necras_grave', 'necras_grave', 'necras_grave', 'necras_elegy']);
  assert.equal(run.battle.allies.length, 1);
  play(run, 'necras_grave');
  play(run, 'necras_grave');
  assert.equal(run.battle.allies.length, 3);
  play(run, 'necras_grave');
  assert.equal(run.battle.allies.length, 3);
  assert.equal(run.battle.allies.reduce((sum, ally) => sum + ally.level, 0), 4);
  play(run, 'necras_elegy');
  assert.ok(run.battle.asks[0].cards.every((card) => card.id !== 'necras_elegy'));
});

test('圣聆初雪：每回合积一层；冻住的敌人不行动，下一次拦不住', () => {
  const run = fight(['sbell'], ['sbell_gaze']);
  play(run, 'sbell_gaze');
  assert.ok(run.battle.gauge.snow >= 1);
  const acts = [];
  for (let turn = 0; turn < 3 && !run.battle.over; turn += 1) {
    run.battle.me.hp = 70;
    foeOf(run).status.cold = 9;
    const events = [];
    endTurn(run, events);
    acts.push(events.some((event) => event.type === 'enemy_act'));
  }
  assert.ok(acts.includes(true), '一直冻着，敌人一次都没出手');
});

test('控场叠控场：三位轮着控，首领每 3 回合至少出手一次', () => {
  const run = fight(['heyak', 'sbell', 'w'], [], { foes: [[...ENEMIES.values()].find((item) => item.kind === 'boss').id], hp: 5000 });
  let idle = 0;
  for (let turn = 0; turn < 14; turn += 1) {
    const { battle } = run;
    Object.assign(battle.me, { hp: 9999, maxHp: 9999 });
    const boss = foeOf(run);
    boss.hp = 5000;
    Object.assign(boss.status, { cold: 9, bind: 9 });
    battle.gauge.plume = 99;
    battle.hand = pile(['heyak_gust'], 900 + turn, run.squad[0].key);
    battle.energy = 9;
    play(run, 'heyak_gust');
    const events = [];
    endTurn(run, events);
    idle = events.some((event) => event.type === 'enemy_act' && event.who === boss.uid) ? 0 : idle + 1;
    assert.ok(idle <= 2, `第 ${turn + 1} 回合，首领连着 ${idle} 回合没出手`);
  }
});

test('霍尔海雅：牌堆空了求索先洗牌；全空也不出错；弃掉的灵动牌自动打出', () => {
  const run = fight(['heyak', 'texas'], ['heyak_seek', 'heyak_seek']);
  play(run, 'heyak_seek');
  assert.equal(run.battle.asks.length, 0);
  const nimble = OPERATOR_LIST.find((item) => item.code === 'texas').cards.find((card) => card.nimble && card.kind === 'attack').id;
  run.battle.discard = pile([nimble, nimble], 200, run.squad[1].key);
  run.battle.draw = pile(Array(6).fill('texas_step'), 210, run.squad[1].key);
  run.battle.draw.push(...run.battle.discard.splice(0, 2));
  play(run, 'heyak_seek');
  const [ask] = run.battle.asks;
  const events = [];
  pickCards(run, { uids: ask.cards.filter((card) => card.id === nimble).map((card) => card.uid) }, events);
  assert.ok(events.some((event) => event.type === 'play' && event.auto));
});

test('缪尔赛思：流形把每回合第一张演一遍；照着的敌人倒下了也不出错', () => {
  const run = fight(['mlyss'], ['mlyss_sample', 'mlyss_bolt', 'mlyss_bolt'], { foes: ['soldier', 'soldier'] });
  play(run, 'mlyss_sample');
  foeOf(run).hp = 1;
  play(run, 'mlyss_bolt');
  endTurn(run, []);
  assert.ok(run.battle.allies.length <= 1);
});

/** 固定种子的随机数，乱打的结果每次一样。 */
function dice(seed) {
  let state = seed;
  return (n) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state / 4294967296) * n);
  };
}

function choose(run, roll) {
  const { battle } = run;
  const [ask] = battle.asks;
  const { min, max } = askRange(battle);
  const list = { hand: battle.hand, look: ask.cards, option: ask.options }[ask.zone];
  const from = roll(list.length || 1);
  const some = [...list.slice(from), ...list.slice(0, from)].slice(0, min + roll(max - min + 1));
  pickCards(run, ask.zone === 'option' ? { ids: some.map((item) => item.id) } : { uids: some.map((item) => item.uid) }, []);
}

test('乱打 240 场：每张牌都打得出，牌不会多也不会少，数值都是整数', () => {
  const roll = dice(20261230);
  const codes = OPERATOR_LIST.map((item) => item.code);
  const enemies = [...ENEMIES.keys()];
  const used = new Set();
  for (let round = 0; round < 240; round += 1) {
    const squad = [...new Set([MINE[round % 6], codes[round % 12], codes[roll(12)]])];
    const pool = [...CARDS.values()].filter((card) => !card.token && !card.unplayable && (squad.includes(card.op) || card.link?.every((code) => squad.includes(code))));
    const run = fight(squad, Array.from({ length: 8 }, () => pool[roll(pool.length)].id), { foes: [enemies[roll(enemies.length)], enemies[roll(enemies.length)]], me: 400, up: round % 2 === 1 });
    run.battle.draw = Array.from({ length: 12 }, (_, index) => pool[roll(pool.length)]).map((card, index) => ({ uid: 100000 + index, id: card.id, key: run.squad.find((item) => (card.op ? item.code === card.op : card.link.includes(item.code))).key, up: index % 2 === 1, power: 1 }));
    for (let step = 0; step < 90 && !run.battle.over; step += 1) {
      const ready = run.battle.hand.filter((card) => !blockedReason(run, card));
      if (run.battle.asks.length) choose(run, roll);
      else if (ready.length && roll(10)) {
        const card = ready[roll(ready.length)];
        const foes = run.battle.enemies.filter((enemy) => enemy.hp > 0);
        used.add(card.id);
        run.battle.energy += 2;
        playCard(run, { uid: card.uid, target: foes[roll(foes.length)].uid }, []);
      } else endTurn(run, []);
      const { battle } = run;
      const uids = [battle.draw, battle.hand, battle.discard, battle.exhaust].flat().map((card) => card.uid);
      assert.equal(new Set(uids).size, uids.length, '同一张牌在两个地方');
      const own = [battle.draw, battle.hand, battle.discard, battle.exhaust, ...battle.asks.map((ask) => ask.cards || [])].flat().filter((card) => !card.token);
      assert.ok(new Set(own.map((card) => card.uid)).size <= 20, '牌变多了');
      for (const unit of [battle.me, ...battle.enemies]) {
        assert.ok(Number.isInteger(unit.hp) && Object.values(unit.status).every(Number.isInteger), `${squad} ${JSON.stringify([unit.hp, unit.status])}`);
      }
    }
  }
  const missed = [...CARDS.values()].filter((card) => MINE.includes(card.op) && !used.has(card.id)).map((card) => card.name);
  assert.deepEqual(missed, []);
});
