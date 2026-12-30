/** 残响远征的整局流程：路线、节点、奖励，房间在 expedition-rooms 几份里测；电脑玩家打完整局在 expedition-whole 几份里测。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BOSSES_BY_ACT } from '../app/expedition/content/enemies-strong.js';
import { fitsSquad } from '../app/expedition/content/relic-fit.js';
import { CHEST_ROW, createMap, nextNodes, ROWS } from '../app/expedition/engine/map.js';
import { rollRelics } from '../app/expedition/engine/loot.js';
import { perform, step } from '../app/expedition/engine/run.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { card, fight, newRun } from './expedition-kit.mjs';

test('路线：11 排加首领，第一排作战、正中宝箱、首领前休整，没有交叉、断头和连着的重复', () => {
  for (let seed = 1; seed <= 300; seed += 1) {
    const eliteEarly = seed % 2;
    const { nodes } = createMap({ rng: seed }, { eliteEarly });
    const byId = new Map(nodes.map((node) => [node.id, node]));
    const parents = (id) => nodes.filter((node) => node.next.includes(id));
    for (const node of nodes) {
      if (node.kind === 'boss') continue;
      assert.ok(node.next.length >= 1 && node.next.every((id) => byId.has(id)), `${seed} ${node.id} 断头`);
      if (node.row === 0) assert.equal(node.kind, 'battle');
      else assert.ok(parents(node.id).length >= 1);
      assert.equal(node.kind === 'chest', node.row === CHEST_ROW);
      if (node.row === ROWS - 1) assert.equal(node.kind, 'rest');
      if (node.kind === 'elite') assert.ok(node.row >= (eliteEarly ? 1 : 3));
      for (const next of node.next.map((id) => byId.get(id))) {
        if (node.kind !== 'battle') assert.notEqual(next.kind, node.kind, `${seed} ${node.id}`);
        else if (next.kind === 'battle') assert.ok(next.next.every((id) => byId.get(id).kind !== 'battle'), `${seed} 连着三场作战`);
      }
      for (const other of nodes.filter((item) => item.row === node.row && item.col === node.col + 1)) {
        assert.ok(!(node.next.includes(`${node.row + 1}-${other.col}`) && other.next.includes(`${node.row + 1}-${node.col}`)), `${seed} 交叉`);
      }
    }
    const count = (kind) => nodes.filter((node) => node.kind === kind).length;
    assert.ok(count('shop') >= 2 && count('elite') >= 2 && count('event') >= 3 && count('boss') === 1);
  }
});

test('首领每层两位随机一位，进这一层就看得到，打的就是这一位', () => {
  const met = new Set();
  for (let seed = 1; seed <= 40; seed += 1) {
    const run = newRun({ seed });
    const { boss } = publicRun(run).map;
    assert.ok(BOSSES_BY_ACT[0].includes(boss.id) && boss.name && boss.model);
    met.add(boss.id);
    const last = run.map.nodes.find((node) => node.next.includes('boss'));
    run.map.at = last.id;
    perform(run, { type: 'move', node: 'boss' });
    assert.equal(run.battle.enemies[0].id, boss.id);
  }
  assert.equal(met.size, 2);
});

test('只能走相邻的节点；画面不对的动作会被挡下', () => {
  const run = newRun();
  assert.throws(() => step(run, { type: 'move', node: 'boss' }), /走不到/);
  assert.throws(() => step(run, { type: 'end_turn' }), /现在不能/);
  assert.throws(() => step(run, { type: 'constructor' }), /现在不能/);
  const before = JSON.stringify(run);
  const { run: next } = step(run, { type: 'move', node: nextNodes(run.map)[0] });
  assert.equal(JSON.stringify(run), before);
  assert.equal(next.screen, 'battle');
});

/** 直接到某个画面。 */
const at = (screen, more = {}) => Object.assign(newRun(), { screen, ...more });

/** 走进第一个指定种类的节点。 */
function enter(kind) {
  const run = newRun();
  const node = run.map.nodes.find((item) => item.kind === kind);
  run.map.at = run.map.nodes.find((item) => item.next.includes(node.id)).id;
  perform(run, { type: 'move', node: node.id });
  return run;
}

test('休整三选一：回复、精修、移除', () => {
  const rest = at('rest', { hp: 10 });
  perform(rest, { type: 'rest' });
  assert.deepEqual([rest.hp, rest.screen], [10 + Math.round(rest.maxHp * 0.3), 'map']);
  const refine = at('rest');
  const { uid } = refine.deck[0];
  perform(refine, { type: 'refine', uid });
  assert.equal(refine.deck[0].up, true);
  assert.throws(() => perform(at('rest', { deck: refine.deck }), { type: 'refine', uid }), /不能选/);
  const trim = at('rest');
  perform(trim, { type: 'trim', uid: trim.deck[0].uid });
  assert.equal(trim.deck.length, 9);
});

test('行商买牌、买收藏品、删牌，补给不够就买不了', () => {
  const run = enter('shop');
  assert.deepEqual([run.shop.cards.length, run.shop.relics.length], [5, 3]);
  run.supply = 1000;
  const size = run.deck.length;
  perform(run, { type: 'buy_card', index: 0 });
  assert.throws(() => perform(structuredClone(run), { type: 'buy_card', index: 0 }), /已经卖/);
  perform(run, { type: 'buy_relic', index: 1 });
  assert.equal(run.relics.length, 1);
  perform(run, { type: 'buy_remove', uid: run.deck[0].uid });
  assert.equal(run.deck.length, size);
  assert.throws(() => perform(structuredClone(run), { type: 'buy_remove', uid: run.deck[0].uid }), /只能删一张/);
  run.supply = 0;
  assert.throws(() => perform(structuredClone(run), { type: 'buy_card', index: 1 }), /补给不够/);
  perform(run, { type: 'leave' });
  assert.equal(run.screen, 'map');
});

test('战斗奖励：强敌给收藏品，速写本多一张可选，路线图多给补给；首领三选一后进下一层', () => {
  const win = (kind, relics = []) => {
    const run = newRun();
    run.relics = relics.map((id) => ({ id, n: 0 }));
    run.screen = 'battle';
    const wave = card('chen_edge');
    run.battle = fight({ kind, hand: [wave] }).battle;
    for (const enemy of run.battle.enemies) enemy.hp = 1;
    perform(run, { type: 'play', uid: wave.uid });
    return run;
  };
  assert.equal(win('battle').reward.cards.length, 3);
  assert.equal(win('battle', ['sketchbook']).reward.cards.length, 4);
  assert.ok(win('battle', ['map']).reward.supply >= 18);
  assert.equal(win('elite').relics.length, 1);
  const boss = win('boss');
  boss.hp = 1;
  assert.equal(boss.reward.relics.length, 3);
  perform(boss, { type: 'take_relic', index: 0 });
  assert.equal(boss.act, 1);
  perform(boss, { type: 'skip_card' });
  assert.deepEqual([boss.act, boss.screen, boss.map.at], [2, 'map', null]);
  assert.ok(boss.hp > 25);
});

test('收藏品偏向本队：三选一至少一件和本队有关，其余仍会给别的流派', () => {
  let fit = 0;
  for (let seed = 1; seed <= 200; seed += 1) {
    const run = newRun({ seed, squad: ['chen'] });
    const related = rollRelics(run, 3).filter((id) => fitsSquad(id, run.squad)).length;
    assert.ok(related >= 1);
    fit += related;
  }
  assert.ok(fit > 300 && fit < 500, `600 件里有 ${fit} 件有关`);
});
