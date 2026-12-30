/** 干员剧情（上）：德克萨斯、能天使、W、陈、星熊、史尔特尔。本人上场才会遇到，每局一次。写法见 content/events.js。 */
import { cardOfOwner, CREW, isStarter } from '../engine/pool.js';
import { faceOf, listItems } from '../engine/room-kit.js';

const range = (n) => Array.from({ length: n }, (_, i) => i);
const cardItem = (card) => ({ type: 'card', card });

const TEXAS = 'char_1028_texas2';
const HAND = 5;
const ENOUGH = 3;

/** 叙拉古的雨：摊开五张牌，扔几张就换几张她的。 */
const ST_TEXAS = {
  id: 'st_texas',
  kind: 'cards',
  name: '叙拉古的雨',
  who: TEXAS,
  op: TEXAS,
  text: '雨下得和很多年前一样。德克萨斯把五张牌摊在车前盖上。\n“用不上的就扔在这里。别回头捡。”扔几张，她就补几张自己的。',
  open(k) {
    k.d.uids = k.some(k.run.deck, HAND).map((card) => card.uid);
  },
  board: ({ d, run }) => ({ offers: run.deck.filter((card) => d.uids.includes(card.uid)).map((card) => faceOf(cardItem(card))) }),
  options: ({ d }) => [
    {
      id: 'toss',
      label: '扔掉',
      hint: `扔 ${ENOUGH} 张以上，再给一枚灵动芯片`,
      pick: { text: '选要扔的牌', min: 1, max: HAND, of: (card) => d.uids.includes(card.uid) },
      act(k, { cards }) {
        for (const card of cards) k.remove(card);
        const gained = cards.map(() => k.gainCard(cardOfOwner(k, TEXAS)));
        d.uids = gained.map((card) => card.uid);
        k.emit('transform', { faces: gained.map((card) => faceOf(cardItem(card))) });
        if (cards.length >= ENOUGH) k.gainChip('nimble');
        k.end(cards.length >= ENOUGH ? '她把巧克力棒咬断，难得地点了点头。“这样就轻了。”' : '她发动了车。“走吧，雨要大了。”');
      },
    },
    { id: 'leave', label: '都留着', act: (k) => k.end('“随你。”她把牌一张张收好，还给你。') },
  ],
};

const EXUSIAI = 'char_103_angel';
const BULLETS = 6;

/** 派对打瓶子：六发子弹，瓶子厚薄随机，全打是打不完的。 */
const ST_EXUSIAI = {
  id: 'st_exusiai',
  kind: 'bottles',
  name: '派对打瓶子',
  who: EXUSIAI,
  op: EXUSIAI,
  text: '“苹果派还要烤十分钟，来比一局！”能天使把七个瓶子摆上栏杆，瓶子里都塞了东西。\n“六发子弹，厚的瓶子要多打几枪。可别打到招牌，大帝会哭的。”',
  open(k) {
    const loot = [
      cardItem(cardOfOwner(k, EXUSIAI, { rare: true })), cardItem(cardOfOwner(k, EXUSIAI, { up: true })), k.roll('chip'), k.roll('relic'),
      k.roll('supply', 50), { type: 'heal', n: 12 }, { type: 'maxHp', n: 5 },
    ];
    const thick = [...k.mix([3, 3, 2, 4]), ...k.mix([1, 2, 1])];
    k.d.bottles = k.mix(loot.map((item, i) => ({ item, need: thick[i], hit: false })));
    k.d.bullets = BULLETS;
  },
  board: ({ d }) => ({ bullets: d.bullets, bottles: d.bottles.map(({ item, need, hit }) => ({ need, face: faceOf(item), hit })) }),
  options: ({ d }) => [
    {
      id: 'shoot',
      label: '开枪',
      hint: `还剩 ${d.bullets} 发`,
      slots: range(d.bottles.length).filter((i) => !d.bottles[i].hit && d.bottles[i].need <= d.bullets),
      act(k, { index }) {
        const bottle = d.bottles[index];
        bottle.hit = true;
        d.bullets -= bottle.need;
        k.emit('shoot', { index, times: bottle.need, face: faceOf(bottle.item) });
        k.take(bottle.item);
        if (!d.bottles.some(({ hit, need }) => !hit && need <= d.bullets)) k.end('“漂亮！”烤箱叮的一声，整条街都是苹果和肉桂的味道。');
      },
    },
    { id: 'leave', label: '收枪', act: (k) => k.end('“留两发当纪念？也行！”') },
  ],
};

const W = 'char_113_cqbw';
const WIRES = [{ color: 'red', name: '红' }, { color: 'blue', name: '蓝' }, { color: 'yellow', name: '黄' }, { color: 'white', name: '白' }];

/** 三句话，每句说的是哪几根线；只有一句是真的，且能推出唯一的答案。 */
function riddle(k) {
  const lines = [
    ...WIRES.map(({ name }, i) => ({ text: `“是${name}线。”`, on: [i] })),
    ...WIRES.map(({ name }, i) => ({ text: `“不是${name}线。”`, on: range(4).filter((n) => n !== i) })),
    ...range(4).flatMap((a) => range(4).filter((b) => b > a).map((b) => ({ text: `“是${WIRES[a].name}线或者${WIRES[b].name}线。”`, on: [a, b] }))),
  ];
  for (;;) {
    const said = k.some(lines, 3);
    const fits = range(4).filter((i) => said.filter(({ on }) => on.includes(i)).length === 1);
    if (fits.length === 1) return { said: said.map(({ text }) => text), at: fits[0] };
  }
}

/** 剪哪根线：W 说三句话，只有一句是真的。 */
const ST_W = {
  id: 'st_w',
  kind: 'wires',
  name: '剪哪根线',
  who: W,
  op: W,
  text: '倒计时在走。W 盘腿坐在炸弹旁边，托着腮看你。“我说三句，只有一句是真的。剪对了，里面的东西归你。剪错了嘛——”她比了个烟花的手势。',
  open(k) {
    const { said, at } = riddle(k);
    k.hidden.at = at;
    Object.assign(k.d, { lines: said, cut: null });
  },
  board: ({ d }) => ({ wires: WIRES.map(({ color }, i) => ({ color, cut: d.cut === i })), lines: d.lines }),
  options: ({ d }) => [
    {
      id: 'cut',
      label: '剪断',
      effects: ['剪对：她的一张难得的牌（已精修）和双响芯片', '剪错：生命 −12，她赔你一张牌'],
      slots: range(4),
      act(k, { index }) {
        d.cut = index;
        const right = index === k.hidden.at;
        k.emit('cut', { index, right, answer: k.hidden.at });
        if (right) {
          k.take(cardItem(cardOfOwner(k, W, { rare: true, up: true })));
          k.gainChip('echo');
          k.end('滴。倒计时停在 00:01。“啧，没意思。”她看起来其实挺开心。');
        } else {
          k.hurt(12);
          k.take(cardItem(cardOfOwner(k, W)));
          k.end(`是${WIRES[k.hidden.at].name}线。W 笑得倒在地上，好半天才从废墟里扒拉出一样东西扔给你。“赔你的，赔你的。”`);
        }
      },
    },
    { id: 'leave', label: '扭头就跑', act: (k) => k.end('身后没有爆炸声，只有她的笑声。它从头到尾都没装药。') },
  ],
};

const CHEN = 'char_010_chen';

/** 交出去的警徽：放下起始的牌，换她真正的剑。 */
const ST_CHEN = {
  id: 'st_chen',
  kind: 'cards',
  name: '交出去的警徽',
  who: CHEN,
  op: CHEN,
  text: '警徽被轻轻放在桌上，没有发出声音。“有些东西，带着只会让剑出不了鞘。”陈看向你，“你呢，还有什么放不下的？”',
  board: ({ run }) => ({ offers: run.deck.filter((card) => isStarter(run, card)).map((card) => faceOf(cardItem(card))) }),
  options: ({ run }) => [
    {
      id: 'drop',
      label: '放下',
      effects: ['换来陈的一张难得的牌'],
      hint: '放下满三张，换来的那张已经精修',
      pick: { text: '选要放下的起始牌', min: 1, max: 3, of: (card) => isStarter(run, card) },
      act(k, { cards }) {
        for (const card of cards) k.remove(card);
        const item = cardItem(cardOfOwner(k, CHEN, { rare: true, up: cards.length >= 3 }));
        k.emit('found', { face: faceOf(item) });
        k.take(item);
        k.end('赤霄出鞘的声音很轻。桌上的警徽，她没有再看一眼。');
      },
    },
    { id: 'leave', label: '还放不下', act: (k) => k.end('“不必勉强。我也想了很久。”') },
  ],
};

const HOSHIGUMA = 'char_136_hsguma';
const PUNCHES = [{ pain: 4, name: '第一拳' }, { pain: 7, name: '第二拳' }, { pain: 11, name: '第三拳' }];

/** 再来一拳：每一拳多疼、给什么都说在前面。 */
const ST_HOSHIGUMA = {
  id: 'st_hoshiguma',
  kind: 'punch',
  name: '再来一拳',
  who: HOSHIGUMA,
  op: HOSHIGUMA,
  text: '“想学怎么挨打？”星熊活动着手腕，笑得很爽朗，“好说。我一共出三拳，一拳比一拳重。顶不住就喊停，不丢人。”',
  open(k) {
    k.d.at = 0;
    k.d.loot = [[k.roll('supply', 50)], [k.roll('chip')], [{ type: 'relic', id: 'oni_mask' }, cardItem(cardOfOwner(k, HOSHIGUMA, { rare: true }))]];
  },
  board: ({ d }) => ({ at: d.at, punches: PUNCHES.map(({ name, pain }, i) => ({ name, pain, reward: d.loot[i].map(faceOf) })) }),
  options: ({ d }) => [
    {
      id: 'punch',
      label: `挨${PUNCHES[d.at].name}`,
      cost: { hp: PUNCHES[d.at].pain },
      effects: [`生命 −${PUNCHES[d.at].pain}`, ...listItems(d.loot[d.at])],
      act(k) {
        k.emit('punch', { index: d.at });
        k.takeAll(d.loot[d.at]);
        k.say(['“站住了？不错。”', '“嚯，还站着。”'][d.at] || '你跪在地上喘气，她朝你伸出手。');
        if (d.at === PUNCHES.length - 1) k.end('“这面具裂了，可还能唬住人。拿去。”');
        else d.at += 1;
      },
    },
    { id: 'leave', label: '喊停', act: (k) => k.end('“行，懂得停也是本事。走，请你喝一杯。”') },
  ],
};

const SURTR = 'char_350_surtr';

/** 不属于我的记忆：三段别人的记忆，认领一段，那张牌从此算她的。 */
const ST_SURTR = {
  id: 'st_surtr',
  kind: 'cards',
  name: '不属于我的记忆',
  who: SURTR,
  op: SURTR,
  text: '冰淇淋化了一半，史尔特尔盯着勺子。“我记得这个味道。可吃它的人不是我。”她脑子里还有三段这样的记忆，哪一段都不是她的，哪一段都很清楚。',
  open(k) {
    const away = CREW.filter((id) => !k.run.squad.some((member) => member.id === id));
    const { key, power } = k.run.squad.find((member) => member.id === SURTR);
    k.d.offers = k.some(away, 3).map((id) => cardItem({ ...cardOfOwner(k, id, { rare: true }), key, power }));
  },
  board: ({ d }) => ({ offers: d.offers.map(faceOf) }),
  options: ({ d }) => [
    {
      id: 'claim',
      label: '认领一段',
      hint: '从此算她的牌，由她出手',
      slots: range(d.offers.length),
      act(k, { index }) {
        k.take(d.offers[index]);
        k.end('“……算了。既然在我脑子里，那就是我的。”她把剩下的冰淇淋一口吃完。');
      },
    },
    {
      id: 'leave',
      label: '都不是我的',
      effects: ['生命上限 +7'],
      act(k) {
        k.maxHp(7);
        k.end('“那就重新记。从今天这杯开始。”');
      },
    },
  ],
};

export const STORY_ROOMS = [ST_TEXAS, ST_EXUSIAI, ST_W, ST_CHEN, ST_HOSHIGUMA, ST_SURTR];
