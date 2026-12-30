/** 小牌面上的要点：逐张和整句说明比对，代价、条件、持续、对谁、几下都要写出来。以后加牌漏了会在这里失败。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARD_IDS, CARDS } from '../app/expedition/content/cards.js';
import { STATUSES } from '../app/expedition/content/keywords.js';
import { briefOf } from '../app/expedition/engine/text.js';
import { cardView, publicRun } from '../app/expedition/engine/view.js';
import { card, fight } from './expedition-kit.mjs';

const EVERY = CARD_IDS.flatMap((id) => [[id, false], [id, true]]).filter(([id]) => CARDS.get(id).kind !== 'junk');
const STATUS_ID = Object.fromEntries(Object.entries(STATUSES).map(([id, { name }]) => [name, id]));

/** 说明里的写法，和要点里必须有的东西。m 是匹配结果，has(条件) 看有没有一条要点对得上。 */
const RULES = [
  [/(弃掉|消耗) (\d+) 张手牌/g, (has, m) => has({ cost: true, label: m[1] === '弃掉' ? '弃牌' : '耗牌', n: Number(m[2]) })],
  [/自己失去 (\d+) 点生命/g, (has, m) => has({ cost: true, label: '失血', n: Number(m[1]) })],
  [/所有敌人造成 (\d+) 点伤害/g, (has, m) => has({ id: 'hit', scope: '全体', n: Number(m[1]) })],
  [/所有敌人失去 (\d+) 点生命/g, (has, m) => has({ id: 'hit', scope: '全体', n: Number(m[1]) })],
  [/随机一名敌人失去 (\d+) 点生命/g, (has, m) => has({ id: 'hit', scope: '随机', n: Number(m[1]) })],
  [/随机对一名敌人造成 (\d+) 点伤害/g, (has, m) => has({ id: 'hit', scope: '随机', n: Number(m[1]) })],
  [/所有敌人施加 (\d+) 层(..)/g, (has, m) => has({ id: STATUS_ID[m[2]], scope: '全体', n: Number(m[1]) })],
  [/随机一名敌人施加 (\d+) 层(..)/g, (has, m) => has({ id: STATUS_ID[m[2]], scope: '随机', n: Number(m[1]) })],
  [/(?:施加|获得) (\d+) 层(..)/g, (has, m) => has({ id: STATUS_ID[m[2]], n: Number(m[1]) })],
  [/共 (\d+) 次/g, (has, m) => has({ times: Number(m[1]) })],
  [/无视护盾/g, (has) => has({ scope: '穿透' })],
  [/(?:^|。)若[^。]*再(?:造成|获得)/g, (has) => has({ plus: true })],
  [/每有|每打出过|每经过|再加上/g, (has) => has({ plus: true })],
  [/每回合(?:开始|结束)时/g, (has) => has({ lead: '每回合' })],
  [/每打出 (\d+) 张攻击牌/g, (has, m) => has({ lead: `每${m[1]}攻击` })],
  [/回复生命时/g, (has) => has({ lead: '回复时' })],
  [/每因效果弃掉一张牌/g, (has) => has({ lead: '弃牌时' })],
  [/清除自己的减益/g, (has) => has({ label: '净化' })],
  [/立刻结算/g, (has) => has({ label: '引爆' })],
];

const matches = (item, want) => Object.entries(want).every(([key, value]) => item[key] === value);

test('小牌面：说明里的代价、条件、持续、对象和次数，要点里都有', () => {
  for (const [id, up] of EVERY) {
    const { name, text, brief } = cardView(card(id, up));
    const has = (want) => brief.some((item) => matches(item, want));
    for (const [pattern, check] of RULES) {
      for (const found of text.matchAll(pattern)) assert.ok(check(has, found), `${name}：「${found[0]}」没写在小牌面上 ${JSON.stringify(brief)}`);
    }
    // 「若……」要么是单独一条带「若」的，要么并进前面的数字带加号。
    if (/(^|。)若/.test(text)) assert.ok(brief.some((item) => item.lead === '若' || item.plus), `${name} 的条件`);
  }
});

test('小牌面：效果数据里的每一条都有着落，代价排在最前，没有条件的不乱加记号', () => {
  for (const [id, up] of EVERY) {
    const def = CARDS.get(id);
    const brief = briefOf(card(id, up));
    const flat = def.fx.flatMap((fx) => (fx.op === 'aura' ? fx.fx.map((inner) => ({ ...inner, aura: true })) : [fx]));
    const merged = brief.filter((item) => item.plus).length;
    assert.ok(brief.length >= flat.length - merged && brief.length <= flat.length, `${def.name} 少了要点`);
    assert.equal(brief.filter((item) => item.lead && item.lead !== '若').length, flat.filter((fx) => fx.aura).length, `${def.name} 的持续`);
    const conditional = flat.some((fx) => fx.when || fx.per);
    assert.equal(brief.some((item) => item.plus || item.lead === '若'), conditional, `${def.name} 的条件`);
    assert.deepEqual(brief.map((item) => item.cost), brief.map((item) => item.cost).sort((a, b) => b - a), `${def.name} 的代价要在最前`);
    assert.ok(brief.length >= 1 && brief.length <= 4, `${def.name} 有 ${brief.length} 条，小牌面放不下`);
    assert.ok(brief.every((item) => item.label || item.scope), def.name);
  }
});

test('小牌面：手牌里的数字跟着局面变，和整句里的一样', () => {
  const it = card('caster_orb');
  const { run, me } = fight({ hand: [it] });
  me.status.strength = 3;
  const [{ brief, live }] = publicRun(run).battle.hand;
  assert.deepEqual([brief[0].n, brief[0].base], [9, 6]);
  assert.ok(live.some((part) => part.n === 9 && part.base === 6));
});
