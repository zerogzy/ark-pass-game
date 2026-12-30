/** 结算计分：走过的节点、打赢的战斗、剩余生命和深度；分数再换成缘元。 */
import { REWARD, SCORE } from '../content/balance.js';

/** 结束时算一次。lines 给结算画面逐条显示，加起来乘深度倍率就是总分。 */
export function scoreOf(run, outcome) {
  const { stats } = run;
  const won = outcome === 'win';
  const lines = [
    { id: 'nodes', name: '走过的节点', count: stats.nodes, score: Math.round(stats.depthNodes * SCORE.node) },
    { id: 'battles', name: '击退残响', count: stats.battles, score: stats.battles * SCORE.battle },
    { id: 'elites', name: '击败强敌', count: stats.elites, score: stats.elites * SCORE.elite },
    { id: 'bosses', name: '击败首领', count: stats.bosses, score: stats.bosses * SCORE.boss },
  ];
  if (won) {
    lines.push({ id: 'clear', name: '打穿三层', count: 1, score: SCORE.clear });
    const left = Math.round((run.hp / run.maxHp) * 100);
    lines.push({ id: 'hp', name: '剩余生命', count: left, score: Math.round((left / 100) * SCORE.hp) });
  }
  const rate = 1 + SCORE.depth * (run.depth - 1);
  const score = Math.round(lines.reduce((sum, line) => sum + line.score, 0) * rate);
  return { lines: lines.filter((line) => line.count > 0), rate: Math.round(rate * 100), score };
}

/** 这个分数值多少缘元；胜场不够的不给。 */
export function coinsOf(run, score) {
  const wins = run.stats.battles + run.stats.elites + run.stats.bosses;
  return wins < REWARD.minWins ? 0 : Math.min(REWARD.max, Math.floor(score * REWARD.rate));
}
