/** 电脑玩家打完整局的检查，几份 expedition-whole 测试分着跑不同的种子，一起跑就不用等很久。 */
import assert from 'node:assert/strict';
import { createRun, perform } from '../app/expedition/engine/run.js';
import { publicRun } from '../app/expedition/engine/view.js';
import { nextAction } from '../tools/expedition-bot.mjs';
import { CODES, squadOf } from './expedition-kit.mjs';
import { seeded } from './seeded.mjs';

/** 公开局面里不能出现的东西：种子、内部的牌堆、没翻开的遭遇。 */
function checkHidden(run) {
  const text = JSON.stringify(publicRun(run));
  for (const key of ['"rng"', '"seed"', '"seen"', '"nextUid"', '"marks"', '"flags"']) assert.ok(!text.includes(key), key);
  if (!run.battle) return;
  // 敌人的行动顺序不能提前看到。
  assert.ok(!JSON.stringify(publicRun(run).battle).includes('"loop"'));
  const shown = publicRun(run).battle.draw.cards.map((item) => item.uid);
  assert.deepEqual([...shown].sort((a, b) => a - b), run.battle.draw.map((item) => item.uid).sort((a, b) => a - b));
  // 换一个抽牌顺序，发出去的内容必须一模一样。
  const shuffled = structuredClone(run);
  shuffled.battle.draw.reverse();
  shuffled.rng = 99;
  assert.equal(JSON.stringify(publicRun(shuffled)), text);
}

/** 每个种子打两遍完整的一局：一遍每步都存取并检查泄露，一遍直接打，结果必须一样。 */
export function playWhole(seeds) {
  for (const seed of seeds) {
    const squad = Array.from({ length: 1 + (seed % 3) }, (_, index) => CODES[(seed + index * 2) % CODES.length]);
    const play = (reload) => {
      const random = seeded(seed);
      let run = createRun({ runId: 'x', seed, depth: 1 + (seed % 8), squad: squadOf(squad, true) });
      let steps = 0;
      const log = [];
      while (run.screen !== 'over') {
        steps += 1;
        assert.ok(steps < 4000);
        if (reload) {
          checkHidden(run);
          run = JSON.parse(JSON.stringify(run));
        }
        log.push(...perform(run, nextAction(run, random)));
        assert.ok(run.hp >= 0 && run.hp <= run.maxHp && run.supply >= 0);
        assert.equal(new Set(run.deck.map((item) => item.uid)).size, run.deck.length);
      }
      // 走过的每一层都有一条，走完的层以首领收尾。
      const { trail } = publicRun(run);
      assert.equal(trail.length, run.act);
      assert.ok(trail.slice(0, -1).every((kinds) => kinds.at(-1) === 'boss'));
      return JSON.stringify([run, log]);
    };
    assert.equal(play(true), play(false), `第 ${seed} 局`);
  }
}
