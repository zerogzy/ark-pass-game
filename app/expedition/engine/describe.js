/** 收藏品和分队的说明文字，都由效果生成，改了数值说明自己会变。 */
import { BAND_LIST, BANDS } from '../content/bands.js';
import { RELICS } from '../content/relics.js';
import { stepOf } from './bands.js';
import { outsideText } from './outside.js';
import { effectTexts } from './run-effects.js';
import { triggerText } from './text.js';

const signed = (n) => (n > 0 ? `+${n}` : `−${-n}`);
const percent = (n) => `${signed(Math.round(n * 100))}%`;

/** 数值修正没有触发效果，说明按数值写。 */
const MOD_TEXT = {
  energy: (n) => `每回合费用 ${signed(n)}`,
  draw: (n) => `每回合抽牌 ${signed(n)}`,
  burnPlus: (n) => `施加灼燃时多 ${n} 层`,
  bindPlus: (n) => `施加束缚时多 ${n} 层`,
  vulnerable: (n) => `有易伤的敌人多受 ${Math.round(n * 100)}% 伤害`,
  supply: (n) => `作战得到的补给 ${percent(n)}`,
  price: (n) => `行商价格 ${percent(n)}`,
  choices: (n) => `战斗后多 ${n} 张牌可选`,
  restHeal: (n) => `休整回复 ${percent(n)} 生命上限`,
  revive: (n) => `倒下时回复 ${Math.round(n * 100)}% 生命，只生效一次`,
  keepBlock: (n) => `回合开始时${n < 0.5 ? '多' : ''}保留 ${Math.round(n * 100)}% 护盾`,
  sell: (n) => `能把牌卖给行商，每次最多 ${n} 张`,
  refresh: (n) => `行商能换 ${n} 轮货`,
  removeCost: (n) => `行商处删牌的价格 ${percent(n)}`,
  twinChest: () => '宝箱里有两件收藏品，挑一件',
  unknownSupply: (n) => `每走进一个问号，补给 ${signed(n)}`,
};

function describe({ mods = {}, triggers = [], pickup = [], outside, text = '' }, lead = '') {
  return [
    ...(pickup.length ? [`${lead}${effectTexts(pickup).join('，')}。`] : []),
    ...Object.entries(mods).map(([key, n]) => `${MOD_TEXT[key](n)}。`),
    text,
    ...triggers.map((trigger) => triggerText(trigger)),
    ...(outside ? [outsideText(outside)] : []),
  ];
}

export function relicView(id) {
  const relic = RELICS.get(id);
  return { id, name: relic.name, boss: Boolean(relic.boss), tag: relic.tag, ops: [relic.needs || []].flat(), text: describe(relic, '拿到时').join('') };
}

const REWARDS = { relic: '一件收藏品', bossRelic: '一件首领级收藏品', chip: '一枚芯片' };

/** 分队的样子，不随这一局变化的部分。suits 是对口的职业，界面拿去标出队里合适的人。 */
export function bandView(id) {
  const band = BANDS.get(id);
  const { name, line, unlock, task, suits = [], acts = [] } = band;
  return {
    id,
    name,
    line,
    text: [...describe(band, '出发时'), ...(acts.length ? [`每进新一层，${effectTexts(acts).join('，')}。`] : [])].join(''),
    suits,
    unlock: unlock ? { text: unlock.text, need: unlock.need } : null,
    task: task ? { text: task.text, endless: Boolean(task.loop), steps: task.steps.map(({ need, reward }) => ({ need, reward: REWARDS[reward] })) } : null,
  };
}

/** 这一局带的分队，任务做到哪了。active 为假表示全做完了。 */
export function runBand(run) {
  if (!run.band) return null;
  const view = bandView(run.band);
  const step = stepOf(run);
  const { n, done } = run.task;
  const progress = step ? { n: Math.min(n, step.need), need: step.need, reward: REWARDS[step.reward] } : { n: 0, need: 0, reward: '' };
  return { ...view, task: view.task && { ...view.task, ...progress, done, active: Boolean(step) } };
}

/** 开局那一屏：全部分队，没解锁的也列出来。 */
export const bandChoices = (run) => BAND_LIST.map(({ id }) => {
  const view = bandView(id);
  const locked = !run.bands.includes(id);
  // 解锁了的只给条件；没解锁的带上做到哪了，界面直接写 3/5。
  return { ...view, locked, unlock: view.unlock && { ...view.unlock, n: locked ? run.locks?.[id] ?? 0 : view.unlock.need } };
});
