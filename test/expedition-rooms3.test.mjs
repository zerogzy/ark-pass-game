/** 问号房间的专项测试（三）：答应过的事会有后续，十二位干员的剧情。 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARDS } from '../app/expedition/content/cards.js';
import { ROOM_RELICS } from '../app/expedition/content/relics-room.js';
import { RELICS } from '../app/expedition/content/relics.js';
import { startBattle } from '../app/expedition/engine/battle.js';
import { rollRelics } from '../app/expedition/engine/loot.js';
import { isRare, isStarter } from '../app/expedition/engine/pool.js';
import { openRoom, roomOptions, roomView } from '../app/expedition/engine/rooms.js';
import { perform } from '../app/expedition/engine/run.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { dueVisit } from '../app/expedition/engine/visits.js';
import { choose, has, inside, newRun, playable, winFight } from './expedition-rooms-kit.mjs';

const seeds = Array.from({ length: 30 }, (_, i) => i + 1);
const optionOf = (run, id) => roomOptions(run).find((option) => option.id === id);

/** 本人的牌还没做进来的剧情先跳过，做进来以后自动测上。 */
const waiting = (id) => ({ skip: playable(id) ? false : '这位干员还没有登记' });

/** 走过足够多的节点，等的人就来了；顺便确认没到时候不会来。 */
function wait(run, id) {
  assert.equal(dueVisit(run), '', `${id} 来早了`);
  run.stats.nodes += 20;
  assert.equal(dueVisit(run), id);
  openRoom(run, id, []);
}

test('甩不掉的源石虫：开战时要么咬敌人要么偷吃，长大后留下壳或者继续跟着', () => {
  const run = inside('pup');
  choose(run, 'keep');
  let bites = 0;
  for (const seed of seeds) {
    const copy = structuredClone(run);
    copy.rng = seed * 104729;
    const events = [];
    startBattle(copy, 'battle', ['greatsword', 'greatsword'], events);
    const { good } = events.find((event) => event.type === 'fate');
    const lost = copy.battle.enemies.reduce((sum, enemy) => sum + enemy.maxHp - enemy.hp, 0);
    assert.deepEqual([lost, copy.supply], good ? [9, 200] : [0, 192]);
    bites += good ? 1 : 0;
  }
  assert.ok(bites > 9 && bites < 27, `${bites}`);
  wait(run, 'pup_grown');
  choose(run, 'free');
  assert.deepEqual([run.relics.map(({ id }) => id), run.flags.pup], [['shell'], undefined]);
});

test('窗台上的花盆：埋牌收三张，埋钱收回更多，收完就没有了', () => {
  const run = inside('planter');
  const rich = structuredClone(run);
  const planted = run.deck.find((card) => card.key);
  const size = run.deck.length;
  choose(run, 'card', { uids: [planted.uid] });
  wait(run, 'harvest');
  assert.equal(roomView(run).board.offers.length, 3);
  while (!run.event.done) choose(run, 'take', { index: 0 });
  assert.equal(run.deck.length, size + 2);
  const same = run.deck.slice(-3).filter((card) => card.id === planted.id);
  assert.ok(same.length >= 2 && same.every((card) => card.up) && same.some((card) => card.chip));
  assert.equal(new Set(run.deck.map((card) => card.uid)).size, run.deck.length);
  assert.equal(run.flags.seed, undefined);

  choose(rich, 'supply');
  assert.equal(rich.supply, 140);
  wait(rich, 'harvest');
  choose(rich, 'take', { index: 0 });
  assert.equal(rich.supply, 300);
});

test('悬赏令：目标都在前面走得到的地方，更难缠；打赢才有赏金，换层作废', () => {
  const run = inside('bounty');
  const { targets } = roomView(run).board;
  assert.ok(targets.length > 1 && targets.every(({ node }) => ['battle', 'elite'].includes(run.map.nodes.find(({ id }) => id === node).kind)));
  choose(run, 'mark', { index: 0 });
  assert.equal(publicRun(run).map.bounty, targets[0].node);
  assert.equal(dueVisit(run), '');

  const plain = structuredClone(run);
  run.map.at = targets[0].node;
  startBattle(run, 'battle', ['greatsword'], []);
  startBattle(plain, 'battle', ['greatsword'], []);
  assert.equal(run.battle.enemies[0].maxHp, Math.round(plain.battle.enemies[0].maxHp * 1.25));
  assert.equal(run.battle.enemies[0].status.strength, 1);
  run.event = null;
  run.screen = 'battle';
  winFight(run);
  assert.equal(publicRun(run).map.bounty, null);
  assert.equal(dueVisit(run), 'bounty_done');
  openRoom(run, 'bounty_done', []);
  const before = run.deck.length + run.relics.length + run.chips.length + run.supply;
  choose(run, 'take');
  assert.ok(run.deck.length + run.relics.length + run.chips.length + run.supply > before);
  assert.equal(run.flags.bounty, undefined);
});

test('替人送信：没拆有收藏品，拆了会被看出来', () => {
  const honest = inside('letter');
  const nosy = structuredClone(honest);
  choose(honest, 'carry');
  wait(honest, 'reply');
  assert.ok(!has(honest, 'confess'));
  choose(honest, 'take');
  assert.equal(honest.relics.length, 1);
  choose(nosy, 'peek');
  assert.equal(nosy.supply, 260);
  wait(nosy, 'reply');
  assert.ok(!has(nosy, 'take'));
  choose(nosy, 'confess');
  assert.deepEqual([nosy.supply, nosy.chips.length], [200, 1]);
});

test('预支明天：下一个首领更强，只强一个；还回去换别的', () => {
  const run = inside('advance');
  choose(run, 'take', { index: 0 });
  const [{ id }] = run.relics;
  assert.equal(RELICS.get(id).boss, true);
  const plain = structuredClone(run);
  delete plain.flags.advance;
  const bossHp = (from) => {
    const copy = structuredClone(from);
    copy.relics = [];
    startBattle(copy, 'boss', ['greatsword'], []);
    return copy.battle.enemies[0].maxHp;
  };
  assert.equal(bossHp(run), Math.round(bossHp(plain) * 1.15));
  run.flags.advance.at = run.stats.nodes;
  assert.equal(bossHp(run), bossHp(plain));
  openRoom(run, 'dues', []);
  const { maxHp } = run;
  choose(run, 'give');
  assert.equal(run.maxHp, maxHp + 10);
  assert.ok(run.relics.length === 1 && run.relics[0].id !== id);
});

test('房间专属的收藏品不会随机出现', () => {
  const run = newRun();
  const special = ROOM_RELICS.map(({ id }) => id);
  for (let i = 0; i < 80; i += 1) assert.ok(!rollRelics(run, 3, i % 2 === 0).some((id) => special.includes(id)));
});

test('派对打瓶子：子弹照瓶子厚薄花，六发打不完全部', () => {
  for (const seed of seeds) {
    const run = inside('st_exusiai', { seed });
    assert.ok(run.event.d.bottles.reduce((sum, bottle) => sum + bottle.need, 0) > 6);
    let left = 6;
    while (!run.event.done) {
      const [index] = optionOf(run, 'shoot').slots;
      left -= run.event.d.bottles[index].need;
      choose(run, 'shoot', { index });
      assert.equal(run.event.d.bullets, left);
    }
    assert.ok(left >= 0 && run.event.d.bottles.some((bottle) => !bottle.hit));
  }
});

test('剪哪根线：三句话里恰好一句是真的，而且只有一根线说得通', () => {
  const names = ['红', '蓝', '黄', '白'];
  const holds = (line, at) => (line.includes('不是') ? !line.includes(`${names[at]}线`) : line.includes(`${names[at]}线`));
  for (const seed of seeds) {
    const run = inside('st_w', { seed });
    const { lines } = run.event.d;
    const fits = [0, 1, 2, 3].filter((at) => lines.filter((line) => holds(line, at)).length === 1);
    assert.deepEqual(fits, [run.event.hidden.at]);
    const wrong = structuredClone(run);
    choose(run, 'cut', { index: fits[0] });
    assert.deepEqual([run.hp, run.chips[0].id], [run.maxHp, 'echo']);
    const last = run.deck.at(-1);
    assert.ok(isRare(last) && last.up);
    choose(wrong, 'cut', { index: (fits[0] + 1) % 4 });
    assert.deepEqual([wrong.hp, wrong.chips.length], [wrong.maxHp - 12, 0]);
  }
});

test('交出去的警徽：只能放下起始的牌，三张换来的已经精修', () => {
  const run = inside('st_chen');
  const starters = run.deck.filter((card) => isStarter(run, card));
  const few = structuredClone(run);
  choose(run, 'drop', { uids: starters.slice(0, 3).map(({ uid }) => uid) });
  choose(few, 'drop', { uids: [starters[0].uid] });
  assert.ok(isRare(run.deck.at(-1)) && run.deck.at(-1).up);
  assert.ok(isRare(few.deck.at(-1)) && !few.deck.at(-1).up);
  assert.equal(run.deck.length, few.deck.length - 2);
});

test('再来一拳：生命不够就不能挨，三拳拿全部', () => {
  const run = inside('st_hoshiguma');
  const weak = Object.assign(structuredClone(run), { hp: 4 });
  assert.ok(!has(weak, 'punch'));
  for (let i = 0; i < 3; i += 1) choose(run, 'punch');
  assert.equal(run.hp, run.maxHp - 22);
  assert.deepEqual([run.event.done, run.chips.length, run.relics.map(({ id }) => id)], [true, 1, ['oni_mask']]);
});

test('不属于我的记忆：来自没上场的三位，认领后算她的', () => {
  const run = inside('st_surtr');
  const squad = run.squad.map(({ id }) => id);
  const { offers } = run.event.d;
  assert.equal(offers.length, 3);
  choose(run, 'claim', { index: 1 });
  const mine = run.deck.at(-1);
  assert.deepEqual([mine.id, mine.key], [offers[1].card.id, run.squad.find(({ id }) => id === 'char_350_surtr').key]);
  assert.ok(squad.includes('char_350_surtr'));
});

test('九个缪缪：提示的步数是真的，照提示找最多四次一定找得到', waiting('st_muelsyse'), () => {
  const far = (a, b) => Math.abs((a % 3) - (b % 3)) + Math.abs(Math.floor(a / 3) - Math.floor(b / 3));
  for (const seed of seeds) {
    const run = inside('st_muelsyse', { seed });
    while (!run.event.done) {
      const { asked } = run.event.d;
      const index = [0, 1, 2, 3, 4, 5, 6, 7, 8].find((spot) => asked.every(({ at, near }) => far(at, spot) === near) && !asked.some(({ at }) => at === spot));
      choose(run, 'ask', { index });
    }
    assert.ok(run.event.d.asked.at(-1).near === 0, '照提示排除，四次内找得到');
  }
});

test('只许带走两页：撕满两页就结束，翻过去的拿不回来', waiting('st_holhaiya'), () => {
  const run = inside('st_holhaiya');
  const { page } = run.event.d;
  choose(run, 'turn');
  assert.notDeepEqual(run.event.d.page, page);
  choose(run, 'take');
  choose(run, 'take');
  assert.deepEqual([run.event.done, run.event.d.taken.length], [true, 2]);
  const skip = inside('st_holhaiya');
  for (let i = 0; i < 6; i += 1) choose(skip, 'turn');
  assert.equal(skip.event.done, true);
});

test('三声铃：第二声响两遍，一声只能敲一次', waiting('st_sbell2'), () => {
  const run = inside('st_sbell2');
  choose(run, 'polish');
  assert.equal(run.deck.filter((card) => card.up).length, 1);
  assert.ok(!has(run, 'polish'));
  const size = run.deck.length;
  choose(run, 'echo');
  assert.equal(run.deck.length, size + 2);
  const { maxHp } = run;
  choose(run, 'warm');
  assert.deepEqual([run.event.done, run.maxHp], [true, maxHp + 4]);
});

test('一镰一排：一刀割一整排，交叉的格子不会拿两次', waiting('st_crow'), () => {
  const run = inside('st_crow');
  choose(run, 'swing', { index: 0 });
  assert.deepEqual(run.event.d.cells.map(({ cut }) => cut), [1, 1, 1, 0, 0, 0, 0, 0, 0].map(Boolean));
  assert.ok(!optionOf(run, 'swing').slots.includes(0));
  const events = choose(run, 'swing', { index: 3 });
  assert.deepEqual(events.find((event) => event.what === 'swing').cells, [3, 6]);
  assert.equal(run.event.done, true);
});

test('点名册：献几张给几张的份', waiting('st_necras'), () => {
  const run = inside('st_necras');
  const uids = run.deck.filter((card) => !CARDS.get(card.id).unplayable).map(({ uid }) => uid);
  const size = run.deck.length;
  const all = structuredClone(run);
  choose(run, 'call', { uids: uids.slice(0, 1) });
  assert.equal(run.deck.length, size);
  choose(all, 'call', { uids: uids.slice(0, 4) });
  assert.deepEqual([all.deck.length, all.relics.length, all.deck.at(-1).up], [size - 3, 1, true]);
});

test('没人碰的点心：没有毒，信她的人得到最多', waiting('st_bluep'), () => {
  const run = inside('st_bluep');
  run.hp = 5;
  choose(run, 'all');
  assert.ok(run.hp === run.maxHp && run.deck.at(-1).up && isRare(run.deck.at(-1)));
});
