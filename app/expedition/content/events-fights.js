/** 特殊作战：带一条额外规则的战斗。撤出来不算输，奖励写在开打之前。写法见 content/events.js。 */
import { faceOf, listItems } from '../engine/room-kit.js';
import { fightFor } from '../engine/pool.js';

/** 开打前的说明、奖励和两个选项都一样，只有规则、敌人和文案不同。 */
function battleRoom({ rule, setup, reward, win, draw, ...room }) {
  return {
    kind: 'fight',
    ...room,
    rule,
    open(k) {
      k.d.foes = fightFor(k, room.foes || 'hard');
      k.d.reward = reward(k);
    },
    board: ({ d }) => ({ rule: { id: room.id, ...rule }, enemies: d.foes, reward: d.reward.map(faceOf) }),
    options: ({ d }) => [
      { id: 'fight', label: '开始', effects: listItems(d.reward), hint: rule.text, act: (k) => k.fight('battle', d.foes, { ...setup, label: room.id }) },
      { id: 'leave', label: '不打', act: (k) => k.end('你们绕开了这片区域。') },
    ],
    fought(k, result) {
      if (result === 'win') k.takeAll(k.d.reward);
      k.end(result === 'win' ? win : draw);
    },
  };
}

const FREEFIRE = battleRoom({
  id: 'freefire',
  name: '火力演习',
  who: 'char_130_doberm',
  text: '“弹药不限，费用不限，时间有限。”杜宾按下秒表，“三回合之后，不管打成什么样，全体收队。”',
  rule: { name: '火力演习', text: '所有牌 0 费，三回合内打完才有奖励' },
  setup: { rules: ['free'], turns: 3 },
  reward: (k) => [k.roll('chip'), k.roll('rare')],
  win: '秒表还没走完。杜宾在本子上画了个勾，看不出她是不是在笑。',
  draw: '哨声响了。“收队。回去写检讨。”',
});

export const FIGHT_ROOMS = [FREEFIRE];
