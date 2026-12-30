/** 小牌面上的要点：逐张和整句说明比对，代价、条件、持续、对谁、几下都要写出来。以后加牌漏了会在这里失败。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARD_IDS } from '../app/expedition/content/cards.js';
import { STATUSES } from '../app/expedition/engine/statuses.js';
import { face } from '../app/expedition/engine/traits.js';
import { cardView, publicRun } from '../app/expedition/engine/view.js';
import { card, fight } from './expedition-kit.mjs';

const EVERY = [...CARD_IDS, 'bullet'].flatMap((id) => [[id, false], [id, true]]);
const STATUS_ID = Object.fromEntries(Object.entries(STATUSES).map(([id, { name }]) => [name, id]));
const NAMES = Object.keys(STATUS_ID).join('|');

/** 说明里的写法，和要点里必须有的东西。m 是匹配结果，has(条件) 看有没有一条要点对得上。 */
const RULES = [
  [/(弃掉|消耗) (\d+) 张手牌/g, (has, m) => has({ cost: true, label: m[1] === '弃掉' ? '弃牌' : '耗牌', n: Number(m[2]) }) || has({ label: '随机弃' })],
  [/弃光手牌/g, (has) => has({ cost: true, label: '弃光' })],
  [/自己失去 (\d+) 点生命/g, (has, m) => has({ cost: true, label: '失血', n: Number(m[1]) })],
  [/所有敌人造成 (\d+) 点伤害/g, (has, m) => has({ id: 'hit', scope: '全体', n: Number(m[1]) }) || has({ plus: true, scope: '随机' }) || has({ plus: true, id: 'hit' })],
  [/随机一名敌人失去 (\d+) 点生命/g, (has, m) => has({ id: 'hit', scope: '随机', n: Number(m[1]) })],
  [/随机对一名敌人造成 (\d+) 点伤害/g, (has, m) => has({ id: 'hit', scope: '随机', n: Number(m[1]) })],
  [new RegExp(`对所有敌人施加 (\\d+) 层(${NAMES})`, 'g'), (has, m) => has({ id: STATUS_ID[m[2]], scope: '全体', n: Number(m[1]) })],
  [new RegExp(`(?:施加|获得) (\\d+) 层(${NAMES})`, 'g'), (has, m) => has({ id: STATUS_ID[m[2]], n: Number(m[1]) })],
  [/伤害，共 (\d+) 次/g, (has, m) => has({ times: Number(m[1]) }) || has({ id: 'hit', plus: true })],
  [/伤害，无视护盾/g, (has) => has({ scope: '穿透' }) || has({ scope: '随机' }) || has({ scope: '全体' })],
  [/每回合开始时，/g, (has) => has({ lead: '每回合' }) || has({ id: 'rule' })],
  [/下回合开始时，/g, (has) => has({ lead: '下回合' }) || has({ lead: '挨打时' })],
  [/清除自己的减益/g, (has) => has({ label: '净化' })],
];

const matches = (item, want) => Object.entries(want).every(([key, value]) => item[key] === value);

test('小牌面：说明里的代价、对象、次数和时机，要点里都有', () => {
  for (const [id, up] of EVERY) {
    const { name, text, brief } = cardView(card(id, up));
    const has = (want) => brief.some((item) => matches(item, want));
    for (const [pattern, check] of RULES) {
      for (const found of text.matchAll(pattern)) assert.ok(check(has, found), `${name}：「${found[0]}」没写在小牌面上 ${JSON.stringify(brief)}`);
    }
  }
});

test('小牌面：每条都有名字或对象，代价在最前，条件和持续都有记号，放得下', () => {
  for (const [id, up] of EVERY) {
    const it = card(id, up);
    const def = face(it);
    const { brief, name } = cardView(it);
    assert.ok(brief.length >= 1 && brief.length <= 4, `${name} 有 ${brief.length} 条，小牌面放不下`);
    assert.ok(brief.every((item) => item.id && (item.label || item.scope)), name);
    assert.ok(brief.every((item) => item.n === null || item.n === undefined || Number.isFinite(item.n)), name);
    assert.deepEqual(brief.map((item) => item.cost), brief.map((item) => item.cost).sort((a, b) => b - a), `${name} 的代价要在最前`);
    if (def.fx.some((fx) => fx.when && fx.op !== 'aura')) assert.ok(brief.some((item) => item.lead || item.plus), `${name} 的条件`);
    if (def.fx.some((fx) => fx.op === 'aura' || fx.op === 'later')) assert.ok(brief.some((item) => item.lead), `${name} 的持续`);
  }
});

test('小牌面：数值靠护盾、失血比例的，写明是百分比', () => {
  const percent = (id) => cardView(card(id)).brief.find((item) => item.percent)?.n;
  assert.deepEqual([percent('hoshiguma_throw'), percent('hoshiguma_hell'), percent('chen_draw')], [100, 100, undefined]);
});

test('小牌面：手牌里的数字跟着局面变，和整句里的一样', () => {
  const { run, me } = fight({ hand: [card('chen_edge')] });
  me.status.strength = 3;
  const [{ brief, live }] = publicRun(run).battle.hand;
  assert.deepEqual([brief[0].n, brief[0].base], [8, 5]);
  assert.ok(live.some((part) => part.n === 8 && part.base === 5));
});

test('小牌面：不说「改规则」，不重复牌名；整句的短说明不超过 8 个字', () => {
  const wrong = [];
  for (const [id, up] of EVERY) {
    const { name, brief } = cardView(card(id, up));
    for (const { label = '', short } of brief) {
      const long = short && label.replace(/\s/g, '').length > 8;
      if (label === '改规则' || label === name.replace('+', '') || long) wrong.push(`${name}：${label}`);
    }
  }
  assert.deepEqual(wrong, []);
});
