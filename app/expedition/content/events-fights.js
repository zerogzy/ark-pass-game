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
  setup: { rules: { free: 1 }, turns: 3 },
  reward: (k) => [k.roll('chip'), k.roll('rare')],
  win: '秒表还没走完。杜宾在本子上画了个勾，看不出她是不是在笑。',
  draw: '哨声响了。“收队。回去写检讨。”',
});

const DOUBLING = battleRoom({
  id: 'doubling',
  name: '加速的钟',
  who: 'char_213_mostma',
  foes: 'easy',
  text: '莫斯提马用杖尖拨了一下钟摆。“从现在开始，每一轮都会比上一轮快一倍。”她笑了笑，“前面会很轻松哦。”',
  rule: { name: '加速的钟', text: '敌人的攻击从一半开始，每回合翻倍' },
  setup: { rules: { doubling: 1 } },
  reward: (k) => [k.roll('relic')],
  win: '钟停了。“刚刚好。”她把时间还给了你们。',
  draw: '',
});

const HUSH = battleRoom({
  id: 'hush',
  name: '静默区',
  who: 'char_4046_ebnhlz',
  text: '黑键竖起一根手指。声音在这里是活的：刀出鞘会引来整片回声，别的动作却能让它们自己震碎。',
  rule: { name: '静默区', text: '不能打攻击牌；每打出一张牌，全体敌人都会失去生命' },
  setup: { rules: { hush: 1 } },
  foes: 'easy',
  reward: (k) => [k.roll('rare'), k.roll('chip')],
  win: '最后一个音落下去，墙上的裂缝也跟着合拢了。',
  draw: '',
});

const SWAP = {
  ...battleRoom({
    id: 'swap',
    name: '角色互换',
    who: 'char_4132_ascln',
    text: '训练场的灯灭了又亮。对面站着的人拿着你们的牌，而你手里是一叠整合运动的招式。\n“了解自己最快的办法。”阿斯卡纶的声音从高处传来。',
    rule: { name: '角色互换', text: '对手每回合从你的牌组里抽两张打你，你用敌人的招式还手' },
    setup: { rules: { mirror: 1 } },
    reward: (k) => [k.roll('relic'), k.roll('card')],
    win: '“现在你知道该改哪里了。”',
    draw: '',
  }),
  open(k) {
    k.d.foes = ['mirror'];
    k.d.reward = [k.roll('relic'), k.roll('card')];
  },
};

/** 每条线索有多大机会说对。 */
const TRUST = 0.75;
const CLUES = [
  { alive: '箱子周围的灰尘有被拖动的痕迹。', real: '箱子周围的灰尘很匀，很久没人动过。' },
  { alive: '锁孔里在往外冒热气。', real: '锁孔里是冷的，还有点锈。' },
  { alive: '你退后一步，它好像也近了一步。', real: '你敲了敲，里面有东西碰撞的闷响。' },
  { alive: '老鼠都绕着它走。', real: '箱底垫着防潮纸，是仓管的习惯。' },
];

/** 会呼吸的箱子：线索各有四分之一是错觉，先试探能少挨一下，但真箱子会被捅坏一半。 */
const MIMIC = {
  id: 'mimic',
  kind: 'mimic',
  name: '会呼吸的箱子',
  who: null,
  text: '走廊中间孤零零一口箱子。你盯着它看了很久，总觉得它的盖子在一起一伏。\n每条线索都有四分之一是你的错觉。',
  open(k) {
    k.hidden.alive = k.chance(0.5);
    const clue = (item) => item[k.chance(TRUST) === k.hidden.alive ? 'alive' : 'real'];
    const picked = k.some(CLUES, 4).map(clue);
    k.hidden.more = picked.pop();
    Object.assign(k.d, { clues: picked, weighed: false, foes: fightFor(k, 'hard'), prize: [k.roll('relic'), k.roll('supply', 50)] });
  },
  board: ({ d }) => ({ clues: d.clues, weighed: d.weighed, offers: d.prize.map(faceOf) }),
  options({ d }) {
    const real = (k, loot, text) => {
      k.takeAll(loot);
      k.emit('found', { faces: loot.map(faceOf) });
      k.end(text);
    };
    return [
      {
        id: 'open',
        label: '打开',
        effects: listItems(d.prize),
        hint: '是活的就先咬一口，生命 −9，然后开打，打赢东西照拿',
        act(k) {
          if (!k.hidden.alive) {
            real(k, d.prize, '只是个箱子。你松了口气，也有点失望。');
            return;
          }
          k.emit('boom');
          k.hurt(9);
          k.say('它张嘴了。');
          k.fight('battle', d.foes, { label: 'mimic' });
        },
      },
      {
        id: 'poke',
        label: '捅一下',
        effects: ['是活的：不会被咬，直接开打', '是真的：捅坏了，只剩补给'],
        act(k) {
          if (!k.hidden.alive) {
            real(k, d.prize.slice(1), '哗啦。里面有什么东西碎了。很贵的那种声音。');
            return;
          }
          k.say('它跳了起来。至少不是你先被咬。');
          k.fight('battle', d.foes, { label: 'mimic' });
        },
      },
      d.weighed ? null : {
        id: 'watch',
        label: '再看一会儿',
        cost: { hp: 2 },
        effects: ['生命 −2', '多一条线索'],
        act(k) {
          d.weighed = true;
          d.clues.push(k.hidden.more);
        },
      },
      { id: 'leave', label: '绕过去', act: (k) => k.end('走出很远之后，你听见身后有盖子合上的声音。') },
    ];
  },
  fought(k) {
    k.takeAll(k.d.prize);
    k.end(`它吐出了吞下去的东西：${listItems(k.d.prize).join('、')}。`);
  },
};

export const FIGHT_ROOMS = [FREEFIRE, DOUBLING, HUSH, SWAP, MIMIC];
