/** 残响远征的牌：每张都真的打一遍，发生的和说明文字逐项比对；再守住几条写牌的规矩。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getCard } from '../app/catalog.js';
import { ACE, CARD_IDS, CARDS, cardsOf, linksOf, startingCards } from '../app/expedition/content/cards.js';
import { ENEMIES } from '../app/expedition/content/enemies.js';
import { pairNote } from '../app/expedition/content/pairs.js';
import { OPERATORS } from '../app/expedition/content/roster.js';
import { rollCards } from '../app/expedition/engine/loot.js';
import { cardParts, plain } from '../app/expedition/engine/text.js';
import { face } from '../app/expedition/engine/traits.js';
import { val } from '../app/expedition/engine/values.js';
import { card, cast, CODES, happened, newRun, numbers, promised } from './expedition-kit.mjs';

const BOTH = CARD_IDS.flatMap((id) => [[id, false], [id, true]]);
const PLAIN_OPS = new Set(['hit', 'block', 'heal', 'lose', 'status', 'draw', 'energy']);
const immediate = (text) => text.split('。').filter((part) => !/^(若|每|本回合内|下回合|到下回合|保留|灵动|消耗)/.test(part)).join('。');

test('效果全是通用写法的牌：打出后发生的，和说明写的一样（原版和精修）', () => {
  let checked = 0;
  for (const [id, up] of BOTH) {
    const def = face(card(id, up));
    if (!def.fx.every((fx) => PLAIN_OPS.has(fx.op) && !fx.per && !fx.timesPer && !fx.when && fx.to !== 'random')) continue;
    const { events, it, battle } = cast(id, { up, extra: [card('noise'), card('noise')], prepare: ({ battle: b, me }) => { b.played = 1; me.hp = 80; } });
    const text = plain(cardParts(it));
    const actual = events.filter((event) => event.type !== 'exhaust' || event.uid !== it.uid);
    assert.deepEqual(happened(actual), promised(immediate(text)), `${def.name}：${text}`);
    assert.equal(battle.exhaust.some((item) => item.uid === it.uid), text.includes('消耗。'), `${def.name} 的去向`);
    checked += 1;
  }
  assert.ok(checked >= 30, `只查了 ${checked} 张`);
});

test('每张牌的说明：没有写坏的数字，精修一定有变化，句子不重复', () => {
  for (const id of CARD_IDS) {
    const [before, after] = [false, true].map((up) => plain(cardParts(card(id, up))));
    for (const text of [before, after]) {
      assert.doesNotMatch(text, /undefined|NaN|null|，，|。。|，。| {2}/, `${id}：${text}`);
      assert.match(text, /。$/);
    }
    const cost = (up) => face(card(id, up)).cost;
    assert.ok(before !== after || cost(false) !== cost(true), `${id} 精修没有变化`);
  }
});

test('没有一张牌自己既造成伤害又给护盾，小牌和联动牌也一样', () => {
  const HARM = new Set(['hit', 'shoot', 'emptyMag', 'plant', 'detonate']);
  const flat = (list) => list.flatMap((fx) => (fx.fx ? flat(fx.fx) : [fx]));
  for (const def of CARDS.values()) {
    for (const fx of [def.fx, def.up?.fx || []].map(flat)) {
      const harm = fx.some((item) => HARM.has(item.op) || (item.op === 'lose' && item.to !== 'self'));
      const guard = fx.some((item) => ['block', 'swell', 'steal'].includes(item.op));
      assert.ok(!(harm && guard), def.name);
    }
  }
});

/** 一张牌「值几点」：伤害、护盾按点数，抽牌、费用、状态折算。只比有固定数字的攻击和技巧。 */
function worth(def, up) {
  const RATE = { hit: 1, block: 1, heal: 1.4, draw: 4, energy: 6, lose: 1 };
  const STATUS = { vulnerable: 3.5, weak: 3.5, bind: 4, thorns: 4 };
  let total = def.nimble ? 3 : 0;
  for (const fx of def.fx) {
    const n = val(fx.n, up) || 0;
    const wide = fx.to === 'foes' ? 1.6 : 1;
    const base = n * (val(fx.times, up) ?? 1) * (fx.op === 'status' ? STATUS[fx.id] : RATE[fx.op]) * wide * (fx.when ? 0.5 : 1);
    total += fx.op === 'lose' && fx.to === 'self' ? -base * 1.2 : base;
  }
  return total;
}

test('数值有上下限：固定数字的牌，同样费用值的点数差不离，没有废牌和离谱的牌', () => {
  const LIMITS = { 0: [2, 16], 1: [5, 17], 2: [13, 30], 3: [22, 48] };
  for (const [id, up] of BOTH) {
    const def = face(card(id, up));
    const fixed = def.kind !== 'power' && !def.cheaper && def.cost !== 'x' && !def.grow
      && def.fx.every((fx) => PLAIN_OPS.has(fx.op) && !fx.per && !fx.timesPer && (fx.op !== 'status' || ['vulnerable', 'weak', 'bind', 'thorns'].includes(fx.id)));
    if (!fixed) continue;
    const [low, high] = LIMITS[val(def.cost, up)].map((n, index) => (index && def.tier === ACE ? n * 1.45 : n));
    const value = worth(def, up);
    assert.ok(value >= low && value <= high, `${def.name}${up ? '+' : ''} 值 ${value}`);
  }
});

test('每位干员的牌：起始 3 种、王牌 3 到 4 张、持续牌 4 张以上，常见牌里只加数字的不超过 3 张', () => {
  for (const op of OPERATORS.values()) {
    const tier = (n) => op.cards.filter((item) => item.tier === n);
    assert.ok(op.cards.length >= 20 && op.cards.length <= 25, `${op.name} ${op.cards.length} 张`);
    assert.equal(tier(0).length, 3, op.name);
    assert.ok(tier(ACE).length >= 3 && tier(ACE).length <= 4, op.name);
    assert.ok(op.cards.filter((item) => item.kind === 'power').length >= 3, op.name);
    const dull = tier(1).filter((item) => !item.nimble && !item.keep && item.fx.every((fx) => ['hit', 'block'].includes(fx.op) && !fx.per && !fx.when));
    assert.ok(dull.length <= 3, `${op.name} 纯数值：${dull.map((item) => item.name)}`);
    assert.deepEqual(cardsOf(op.code, ACE), tier(ACE).map((item) => item.id));
    assert.equal(op.deck.length, 10);
    assert.equal(op.paths.length, 3);
    for (const id of op.deck) assert.equal(CARDS.get(id).op, op.code);
  }
});

test('持续牌都改规则或挂触发，不是单纯加数字', () => {
  for (const def of [...CARDS.values()].filter((item) => item.kind === 'power')) {
    assert.ok(def.fx.every((fx) => ['aura', 'rule'].includes(fx.op) || !PLAIN_OPS.has(fx.op)), def.name);
  }
});

test('名字、代号不重复，干员和卡面都在目录里', () => {
  assert.equal(new Set([...CARDS.values()].map((item) => item.name)).size, CARDS.size);
  for (const op of OPERATORS.values()) for (const stage of [1, 2]) assert.equal(getCard(`${op.id}:${stage}`).name, op.name);
  for (const def of CARDS.values()) assert.doesNotMatch(def.name + plain(cardParts(card(def.id))), /普通|稀有|史诗|传说|究极/, def.name);
});

test('起始牌组：单人 10 张，双人每位 5 张，三人每位 4 张，都有攻有防', () => {
  for (const code of CODES) {
    for (const [size, count] of [[1, 10], [2, 5], [3, 4]]) {
      const kinds = startingCards(code, size).map((id) => CARDS.get(id).fx.map((fx) => fx.op));
      assert.equal(kinds.length, count);
      assert.ok(kinds.some((ops) => ops.includes('block')), `${code} ${size}`);
      assert.ok(kinds.some((ops) => ops.some((op) => ['hit', 'plant', 'ring'].includes(op))), `${code} ${size}`);
    }
  }
});

test('联动牌：两位都在队里才会出现；每两位都有一句话', () => {
  assert.deepEqual(linksOf(['texas']), []);
  assert.deepEqual(linksOf(['texas', 'exusiai']), ['link_exusiai_texas']);
  for (const a of CODES) for (const b of CODES) if (a !== b) assert.ok(pairNote(a, b), `${a} ${b}`);
  const met = (squad) => {
    const run = newRun({ squad });
    return new Set(Array.from({ length: 200 }, () => rollCards(run, 'battle', 3)).flat().map((item) => CARDS.get(item.id)).filter((def) => def.link).map((def) => def.id));
  };
  assert.deepEqual([...met(['texas'])], []);
  assert.deepEqual([...met(['texas', 'exusiai'])], ['link_exusiai_texas']);
  const { events } = cast('link_exusiai_texas', { squad: ['texas', 'exusiai'] });
  const [play] = events.filter((event) => event.type === 'play');
  assert.deepEqual([play.by, play.with], ['char_103_angel:1', 'char_1028_texas2:1']);
});

test('三选一只给队里的人的牌和中立牌，各不相同；首领只给王牌', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const run = newRun({ seed, squad: ['chen', 'surtr'] });
    for (const [kind, count] of [['shop', 5], ['elite', 4], ['boss', 3]]) {
      const list = rollCards(run, kind, count);
      assert.equal(new Set(list.map((item) => item.id)).size, count);
      for (const { id, key } of list) {
        const def = CARDS.get(id);
        assert.ok(!def.op || ['chen', 'surtr'].includes(def.op), id);
        assert.equal(Boolean(key), Boolean(def.op || def.link), id);
        if (kind === 'boss') assert.equal(def.tier, ACE);
      }
    }
  }
});

test('敌人：都有官方编号和名字，行动都写全了；每层两位首领、三种强敌、十种一般敌人', () => {
  const list = [...ENEMIES.values()];
  for (const enemy of list) {
    assert.match(enemy.model, /^\d+_/, enemy.id);
    for (const phase of enemy.phases) for (const move of phase.loop) assert.ok(enemy.moves[move], `${enemy.id} ${move}`);
  }
  for (const act of [1, 2, 3]) {
    const count = (kind) => list.filter((enemy) => enemy.act === act && enemy.kind === kind).length;
    assert.ok(count('normal') >= 10);
    assert.deepEqual([count('elite'), count('boss')], [3, 2]);
  }
});

test('中立牌里靠局面的：第一张、手牌打空、花光费用', () => {
  assert.equal(numbers(cast('any_first').events, 'energy').length, 1);
  assert.equal(numbers(cast('any_first', { prepare: ({ battle }) => { battle.played = 1; } }).events, 'energy').length, 0);
  assert.deepEqual(numbers(cast('any_last').events), [6, 10]);
  assert.deepEqual(numbers(cast('any_last', { extra: [card('noise')] }).events), [6]);
  const all = cast('any_allin', { prepare: ({ battle }) => { battle.energy = 4; } });
  assert.deepEqual([numbers(all.events), all.battle.energy], [Array(8).fill(7), 0]);
  const drill = cast('any_drill', { extra: [card('any_mark')] });
  assert.equal(drill.battle.hand[0].up, true);
  const top = cast('any_swap', { extra: [card('any_mark')] });
  assert.equal(top.battle.draw.at(-1).id === 'any_mark' || top.battle.draw[0].id === 'any_mark', true);
});
