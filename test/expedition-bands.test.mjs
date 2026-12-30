/** 分队和任务：每一支的效果、任务推进和发奖、解锁，都和说明写的一样。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BAND_LIST, BANDS } from '../app/expedition/content/bands.js';
import { CARDS } from '../app/expedition/content/cards.js';
import { RELICS } from '../app/expedition/content/relics.js';
import { careerOf, lockedBands, openBands } from '../app/expedition/engine/bands.js';
import { note } from '../app/expedition/engine/notes.js';
import { perform } from '../app/expedition/engine/run.js';
import { modOf } from '../app/expedition/engine/values.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { guide } from '../app/expedition/guide.js';
import { choose, fight, inside, newRun, winFight } from './expedition-rooms-kit.mjs';

const tested = new Set();
const bandTest = (id, name, run) => {
  tested.add(id);
  test(`${BANDS.get(id).name}：${name}`, () => run(id));
};
/** 选好这支分队，站在地图上。 */
function join(id, more) {
  const run = newRun(more);
  Object.assign(run, { screen: 'band', bands: [id] });
  const events = perform(run, { type: 'choose_band', id });
  return { run, events };
}
const inBattle = (id) => fight({ setup: (run) => Object.assign(run, { band: id, task: { n: 0, step: 0, done: 0, kinds: [] } }) });
const tell = (run, what, data = {}) => {
  const events = [];
  note(run, what, data, events);
  return events;
};
const refinedOf = (run, code) => run.deck.filter((card) => card.up && CARDS.get(card.id).op === code).length;

bandTest('command', '生命上限和三选一多一张', (id) => {
  const before = newRun().maxHp;
  const { run } = join(id);
  assert.deepEqual([run.maxHp, run.hp, modOf(run, 'choices')], [before + 6, before + 6, 1]);
});

bandTest('logistics', '补给和一件收藏品', (id) => {
  const { run } = join(id);
  assert.deepEqual([run.supply, run.relics.length], [newRun().supply + 70, 1]);
});

bandTest('mind', '毫发无伤赢了才算，一档比一档难，最后一档能反复做', (id) => {
  const { run } = join(id);
  assert.deepEqual(tell(run, 'battle_won', { kind: 'battle', turns: 3, harmed: true, kills: 1 }), []);
  const events = tell(run, 'battle_won', { kind: 'battle', turns: 3, harmed: false, kills: 1 });
  assert.deepEqual(events.map((event) => event.type), ['band_task']);
  const win = () => tell(run, 'battle_won', { kind: 'battle', turns: 3, harmed: false, kills: 1 });
  assert.deepEqual(win().map((event) => event.type), ['band_task', 'band_reward', 'relic_gain']);
  for (let i = 0; i < 6; i += 1) win();
  assert.equal(run.task.done, 3);
  assert.equal(run.relics.length, 3);
});

bandTest('spearhead', '生命上限少两成，开场攻势 2，带一件收藏品', (id) => {
  const base = newRun().maxHp;
  const { run } = join(id);
  assert.equal(run.maxHp, base - Math.round(base * 0.2));
  assert.ok(run.hp <= run.maxHp && run.relics.length === 1);
  assert.equal(inBattle(id).me.status.strength, 2);
});

bandTest('assault', '近卫先锋的牌精修，每打 5 张攻击牌得 1 点费用', (id) => {
  const { run } = join(id, { squad: ['chen', 'texas'] });
  assert.deepEqual([refinedOf(run, 'chen'), refinedOf(run, 'texas')], [2, 0]);
  assert.match(publicRun(run).band.text, /先锋/);
  assert.deepEqual(BANDS.get(id).triggers[0].every, 5);
});

bandTest('fortress', '开场护盾，重装的牌精修，护盾多留一点', (id) => {
  assert.equal(refinedOf(join(id).run, 'hoshiguma'), 2);
  const { run, me } = inBattle(id);
  assert.equal(me.block, 4);
  assert.equal(modOf(run, 'keepBlock'), 0.2);
});

bandTest('ranged', '开场敌人易伤，狙击术师的牌精修', (id) => {
  assert.equal(refinedOf(join(id, { squad: ['w', 'chen'] }).run, 'w'), 1);
  const { battle, foe } = inBattle(id);
  assert.deepEqual([battle.hand.length, foe.status.vulnerable], [5, 1]);
});

bandTest('ruin', '每回合第一次弃牌和第一次消耗各打全体 3 点，特种的牌精修', (id) => {
  assert.equal(refinedOf(join(id).run, 'texas'), 2);
  assert.deepEqual(BANDS.get(id).triggers.map(({ on, limit, fx }) => [on, limit, fx[0].n]), [['discard', 1, 3], ['exhaust', 1, 3]]);
});

bandTest('research', '数不同种类的节点，走重复的不算', (id) => {
  const { run } = join(id);
  for (const kind of ['battle', 'battle', 'event', 'shop', 'rest', 'chest', 'elite']) tell(run, 'node', { kind });
  assert.deepEqual([run.task.n, run.relics.length], [6, 0]);
  tell(run, 'node', { kind: 'boss' });
  assert.deepEqual([run.task.n, run.task.done, run.relics.length], [0, 1, 1]);
  tell(run, 'node', { kind: 'battle' });
  assert.equal(run.task.n, 1);
});

bandTest('swarm', '取一回合里最多的一次，做完四档就没有了', (id) => {
  const { run } = join(id);
  tell(run, 'turn_done', { played: 6 });
  tell(run, 'turn_done', { played: 3 });
  assert.equal(run.task.n, 6);
  tell(run, 'turn_done', { played: 7 });
  assert.deepEqual([run.chips.length, run.task.n], [1, 0]);
  for (const played of [9, 11, 14, 20]) tell(run, 'turn_done', { played });
  assert.deepEqual([run.task.done, run.relics.length], [4, 3]);
  assert.ok(RELICS.get(run.relics[2].id).boss);
  assert.equal(publicRun(run).band.task.active, false);
});

bandTest('summit', '限回合打掉强敌或首领，每进新一层精修 1 张', (id) => {
  const { run } = join(id);
  for (const data of [{ kind: 'battle', turns: 2 }, { kind: 'elite', turns: 5 }]) tell(run, 'battle_won', data);
  assert.equal(run.relics.length, 0);
  tell(run, 'battle_won', { kind: 'elite', turns: 4 });
  assert.equal(run.relics.length, 1);
  tell(run, 'act', { act: 2 });
  assert.equal(run.deck.filter((card) => card.up).length, 1);
});

bandTest('salvage', '能卖牌、能换一轮货', (id) => {
  const { run } = join(id);
  assert.deepEqual([modOf(run, 'sell'), modOf(run, 'refresh'), run.supply], [3, 1, newRun().supply + 110]);
  assert.equal(run.relics.length, 1);
});

bandTest('people', '进新一层时牌少才给奖，删牌半价', (id) => {
  const { run } = join(id);
  tell(run, 'act', { act: 2 });
  assert.equal(run.relics.length, 1);
  assert.ok(RELICS.get(run.relics[0].id).boss);
  run.deck = [...run.deck, ...run.deck].slice(0, 17);
  tell(run, 'act', { act: 3 });
  assert.equal(run.relics.length, 1);
});

bandTest('whim', '宝箱二选一，走进问号有补给，出发带芯片', (id) => {
  assert.equal(join(id).run.chips.length, 1);
  const run = inside('chest');
  run.band = id;
  run.event = null;
  const chest = inside('chest', { seed: 3 });
  assert.equal(publicRun(chest).event.options.length, 1);
  const { run: lucky } = join(id);
  const node = lucky.map.nodes.find((item) => item.row === 0);
  Object.assign(node, { kind: 'chest' });
  perform(lucky, { type: 'move', node: node.id });
  choose(lucky, 'open');
  const { board } = publicRun(lucky).event;
  assert.deepEqual(board.offers.map((face) => face.type).slice(0, 2), ['relic', 'relic']);
  choose(lucky, 'take', { index: 1 });
  assert.deepEqual(lucky.relics.map((relic) => relic.id), [board.offers[1].id]);
});

bandTest('hunt', '真打一场，击倒几名记几名', (id) => {
  const { run } = join(id);
  const node = run.map.nodes.find((item) => item.row === 0);
  node.kind = 'battle';
  perform(run, { type: 'move', node: node.id });
  const foes = run.battle.enemies.length;
  winFight(run);
  assert.equal(run.task.n, foes);
  tell(run, 'battle_won', { kind: 'battle', kills: 22 });
  assert.deepEqual([run.task.n, run.relics.length], [foes, 1]);
});

test('每一支都测到了，一共 15 支，开局能选 8 支', () => {
  assert.deepEqual([...tested].sort(), BAND_LIST.map(({ id }) => id).sort());
  assert.deepEqual([BAND_LIST.length, openBands({ depth: 1, wins: 0, runs: 0, stats: {} }).length], [15, 8]);
  assert.equal(openBands({ depth: 8, wins: 9, runs: 50, stats: { battles: 99, elites: 99, bosses: 99, nodes: 999 } }).length, 15);
});

test('开局先选分队：没解锁的看得见条件，选不了；选完不能换', () => {
  const run = newRun();
  Object.assign(run, { screen: 'band', bands: openBands({ depth: 1, wins: 0, runs: 0, stats: {} }) });
  const { bands } = publicRun(run);
  assert.equal(bands.length, 15);
  assert.ok(bands.every((band) => band.name && band.text + (band.task?.text || '') && band.locked === Boolean(band.unlock)));
  assert.throws(() => perform(run, { type: 'choose_band', id: 'hunt' }), /没解锁/);
  assert.throws(() => perform(run, { type: 'choose_band', id: 'nobody' }), /没有这支/);
  perform(run, { type: 'choose_band', id: 'mind' });
  assert.deepEqual([run.screen, publicRun(run).bands], ['map', null]);
  assert.throws(() => perform(run, { type: 'choose_band', id: 'command' }), /不能这样做/);
  assert.equal(guide().bands.length, 15);
});

test('没解锁的写明条件和做到哪了：累计击败强敌 3/5', () => {
  const progress = { depth: 1, wins: 0, runs: 2, stats: { nodes: 12, battles: 8, elites: 3, bosses: 0 } };
  const run = Object.assign(newRun(), { screen: 'band', bands: openBands(progress), locks: lockedBands(progress) });
  const summit = publicRun(run).bands.find((band) => band.id === 'summit');
  assert.deepEqual([summit.locked, summit.unlock], [true, { text: '累计击败 5 名强敌', need: 5, n: 3 }]);
  perform(run, { type: 'choose_band', id: 'mind' });
  assert.equal(run.locks, null);
});

test('老玩家：记过的累计数照用，没记过的按出发和通关次数折算，不从零开始', () => {
  assert.equal(careerOf({ depth: 1, runs: 9, wins: 0, stats: { battles: 5 } }).battles, 5);
  assert.deepEqual(careerOf({ depth: 1, runs: 0, wins: 0, stats: {} }), { depth: 1, runs: 0, wins: 0, nodes: 0, battles: 0, elites: 0, bosses: 0 });
  const veteran = { depth: 4, runs: 20, wins: 3, stats: {} };
  assert.equal(openBands(veteran).length, 15);
  const casual = openBands({ depth: 1, runs: 6, wins: 0, stats: {} });
  assert.ok(casual.includes('research') && !casual.includes('people') && !casual.includes('hunt'));
});
