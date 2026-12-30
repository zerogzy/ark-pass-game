/** 小游戏类的房间。写法见 content/events.js。 */
import { faceOf, listItems } from '../engine/room-kit.js';

const range = (n) => Array.from({ length: n }, (_, i) => i);
const leave = (label, text) => ({ id: 'leave', label, act: (k) => k.end(text) });

/** 十二份档案：六对，翻两份算一次，配上的归自己，杂音也算。 */
const PAIRS = {
  id: 'pairs',
  kind: 'pairs',
  name: '十二份档案',
  who: 'char_405_absin',
  text: '档案柜倒了，十二份档案面朝下铺了一地。每两份是一样的。\n一次翻两份，配上的归你——不管那是什么。',
  open(k) {
    const pairs = [k.roll('rare'), k.roll('card'), k.roll('chip'), k.roll('relic'), k.roll('supply', 45), { type: 'noise', n: 1 }];
    k.hidden.items = k.mix([...pairs, ...pairs]);
    Object.assign(k.d, { cards: range(12).map(() => ({ got: false, item: null })), tries: 6 });
  },
  board: ({ d }) => ({
    tries: d.tries,
    cards: d.cards.map(({ got, item }) => ({ open: Boolean(item), got, face: item && faceOf(item) })),
  }),
  options: ({ d }) => [
    {
      id: 'flip',
      label: '翻开一份',
      hint: `还能翻 ${d.tries} 次，每次两份。六对里有一对是杂音`,
      slots: range(12).filter((i) => !d.cards[i].item),
      act(k, { index }) {
        const first = d.cards.findIndex(({ item, got }) => item && !got);
        const item = k.hidden.items[index];
        d.cards[index].item = item;
        k.emit('flip', { index, face: faceOf(item) });
        if (first < 0) return;
        d.tries -= 1;
        // 同一对用的是同一样东西，内容相同就是配上了。
        const matched = JSON.stringify(d.cards[first].item) === JSON.stringify(item);
        k.emit(matched ? 'match' : 'miss', { slots: [first, index], face: faceOf(item) });
        if (matched) {
          d.cards[first].got = true;
          d.cards[index].got = true;
          k.take(item);
          k.say(item.type === 'noise' ? '配上了。是两份杂音，也归你。' : `配上了：${listItems([item])[0]}。`);
        } else {
          d.cards[first].item = null;
          d.cards[index].item = null;
        }
        if (!d.tries) k.end('脚步声近了，剩下的档案被收走了。');
      },
    },
    // 翻开一份之后要翻完这一对才能走。
    d.cards.some(({ item, got }) => item && !got) ? null : leave('不翻了', '你把剩下的档案原样摆好。'),
  ],
};

const BOMBS = 2;

/** 可露希尔的样品箱：越开越险，炸了桌上的全没，口袋里的那件不会丢。 */
const CRATES = {
  id: 'crates',
  kind: 'crates',
  name: '可露希尔的样品箱',
  who: 'char_4228_closur',
  text: '“九箱样品，随便开，开出来的都给你！哦对，有两箱是我还没调好的炸药。”\n箱子一炸，桌上的东西全毁。口袋只能先塞一件。',
  open(k) {
    const goods = [k.roll('supply', 25), k.roll('supply', 40), { type: 'heal', n: 10 }, k.roll('card'), k.roll('chip'), k.roll('rare'), k.roll('relic')];
    k.hidden.boxes = k.mix([...goods, ...range(BOMBS).map(() => ({ type: 'bomb' }))]);
    Object.assign(k.d, { boxes: range(9).map(() => null), table: [], pocket: null });
  },
  board: ({ d }) => ({
    boxes: d.boxes.map((item) => ({ open: Boolean(item), face: item && faceOf(item) })),
    bombs: BOMBS,
    left: d.boxes.filter((item) => !item).length,
    table: d.table.map(faceOf),
    pocket: d.pocket && faceOf(d.pocket),
  }),
  options({ d }) {
    const left = d.boxes.filter((item) => !item).length;
    return [
      {
        id: 'open',
        label: '打开一箱',
        hint: `剩 ${left} 箱，${BOMBS} 箱会炸（${Math.round((100 * BOMBS) / left)}%）。炸了生命 −8，桌上全没`,
        slots: range(9).filter((i) => !d.boxes[i]),
        act(k, { index }) {
          const item = k.hidden.boxes[index];
          d.boxes[index] = item;
          if (item.type !== 'bomb') {
            d.table.push(item);
            k.emit('flip', { index, face: faceOf(item) });
            if (d.boxes.filter((box) => !box).length === BOMBS) finish(k, '剩下两箱你们谁都没敢碰。');
            return;
          }
          k.emit('boom', { index });
          k.hurt(8);
          const lost = d.table.length;
          d.table = [];
          k.end(lost ? '轰。桌上什么都没剩下。“……我就说还没调好嘛。”' : '轰。还好桌上本来就是空的。');
        },
      },
      !d.pocket && d.table.length ? {
        id: 'pocket',
        label: '塞进口袋',
        hint: '只能塞一件，塞了就是你的',
        slots: d.table.map((item, i) => i),
        act(k, { index }) {
          const [item] = d.table.splice(index, 1);
          d.pocket = item;
          k.take(item);
          k.emit('found', { face: faceOf(item) });
        },
      } : null,
      { id: 'leave', label: d.table.length ? '全拿走' : '不玩了', effects: listItems(d.table), act: (k) => finish(k, '“这么快就走？后面还有更好的呢。”') },
    ];
  },
};

function finish(k, text) {
  k.takeAll(k.d.table);
  k.d.table = [];
  k.end(text);
}

/** 涂掉一格的价钱，一次比一次贵。 */
const ERASE = [15, 25, 40, 60];

/** 被动过手脚的转盘：转之前可以花补给把坏格子涂掉，涂掉的不会停。 */
const WHEEL = {
  id: 'wheel',
  kind: 'wheel',
  name: '被动过手脚的转盘',
  who: 'char_214_kafka',
  text: '“转盘是公平的，四格好，四格坏。”摊主压低声音，“不过嘛，油漆也卖。”\n涂掉的格子不会停。只能转一次。',
  open(k) {
    const good = [k.roll('relic'), k.roll('rare'), k.roll('chip'), k.roll('supply', 80)];
    const bad = [{ type: 'hp', n: -10 }, { type: 'noise', n: 2 }, { type: 'supply', n: -40 }, { type: 'maxHp', n: -4 }];
    const [goods, bads] = [k.mix(good), k.mix(bad)];
    Object.assign(k.d, { slots: goods.flatMap((item, i) => [{ item, bad: false }, { item: bads[i], bad: true }]), erased: [], landed: null });
  },
  board: ({ d }) => ({
    slots: d.slots.map(({ item, bad }, i) => ({ face: faceOf(item), bad, erased: d.erased.includes(i) })),
    price: ERASE[d.erased.length] ?? null,
    landed: d.landed,
  }),
  options({ d }) {
    const bad = range(8).filter((i) => d.slots[i].bad && !d.erased.includes(i));
    return [
      {
        id: 'spin',
        label: '转',
        hint: bad.length ? `${Math.round(400 / (4 + bad.length))}% 停在好格子` : '坏格子都涂掉了，稳赢',
        act(k) {
          d.landed = k.one(range(8).filter((i) => !d.erased.includes(i)));
          const { item, bad: unlucky } = d.slots[d.landed];
          k.emit('spin', { index: d.landed, face: faceOf(item) });
          k.take(item);
          k.end(unlucky ? '指针晃了晃，停在最不该停的地方。' : '指针停稳了。摊主的笑容有点僵。');
        },
      },
      bad.length ? {
        id: 'erase',
        label: '涂掉一格',
        cost: { supply: ERASE[d.erased.length] },
        effects: [`补给 −${ERASE[d.erased.length]}`],
        slots: bad,
        act(k, { index }) {
          d.erased.push(index);
          k.emit('erase', { index });
        },
      } : null,
      leave('不转了', '“下次再来啊，油漆给你留着。”'),
    ];
  },
};

const BIDDERS = [
  { name: '诗怀雅', who: 'char_308_swire', rich: 1.25, lines: ['诗怀雅抬了抬下巴。', '诗怀雅开始翻钱包。', '诗怀雅的尾巴僵住了。'] },
  { name: '孑', who: 'char_272_strong', rich: 0.85, lines: ['孑磨着刀，头也没抬。', '孑数了数手里的钞票。', '孑擦了擦汗。'] },
  // 老鲤脸上看不出东西，正文里说明了。
  { name: '老鲤', who: 'char_322_lmlee', rich: 1, lines: ['老鲤笑眯眯的。'] },
];
const STEP = 15;
const LOTS = [
  { what: 'relic', from: 45, worth: [60, 125], text: '第一件' },
  { what: 'chip', from: 20, worth: [25, 70], text: '第二件' },
  { what: 'rare', from: 20, worth: [25, 75], text: '最后一件' },
];

/** 底价还剩多少就露出什么样子。 */
const tellOf = (bidder, price) => {
  const left = bidder.max - price;
  return BIDDERS[bidder.i].lines.length < 3 || left > 3 * STEP ? 0 : left < STEP ? 2 : 1;
};

function openLot(k) {
  const { d } = k;
  const lot = LOTS[d.lot];
  d.item = k.roll(lot.what);
  d.price = lot.from;
  d.leading = null;
  k.hidden.bidders = d.bidders.map(({ i }) => ({ i, max: Math.round(k.int(...lot.worth) * BIDDERS[i].rich) }));
  d.bidders = k.hidden.bidders.map((bidder) => ({ i: bidder.i, out: false, tell: tellOf(bidder, d.price) }));
  k.say(`${lot.text}：${listItems([d.item])[0]}，${d.price} 补给起拍。`);
}

function nextLot(k) {
  k.d.lot += 1;
  if (k.d.lot >= LOTS.length) k.end('槌子放下，灯一盏盏灭了。没有人说过一句话。');
  else openLot(k);
}

/** 沉默的拍卖：对手的底价不下发，但快到底价时会露出样子。 */
const AUCTION = {
  id: 'auction',
  kind: 'auction',
  name: '沉默的拍卖',
  who: null,
  text: '这里不许说话，只许举牌。三件东西，价高者得。\n留意别人的小动作——除了老鲤，他脸上什么都看不出来。',
  open(k) {
    Object.assign(k.d, { lot: 0, bidders: k.some(range(3), 2).map((i) => ({ i })) });
    openLot(k);
  },
  board: ({ d }) => ({
    lot: d.lot + 1,
    lots: LOTS.length,
    item: faceOf(d.item),
    price: d.price,
    step: STEP,
    leading: d.leading,
    bidders: d.bidders.map(({ i, out, tell }) => ({ name: BIDDERS[i].name, who: BIDDERS[i].who, out, tell })),
  }),
  options({ d, run }) {
    // 第一口按起拍价，之后每次加一档。
    const price = d.leading ? d.price + STEP : d.price;
    return [
      {
        id: 'bid',
        label: `出 ${price}`,
        effects: [`拍到才付，补给 −${price}`],
        hint: '没人再跟，东西就是你的',
        locked: run.supply < price ? '补给不够' : '',
        act(k) {
          d.price = price;
          d.leading = '你';
          k.emit('bid', { who: 'me', price });
          const rivals = k.hidden.bidders.filter((bidder, i) => {
            const stays = bidder.max >= price + STEP;
            if (!stays && !d.bidders[i].out) {
              d.bidders[i].out = true;
              k.emit('pass', { index: i });
            }
            return stays;
          });
          if (!rivals.length) {
            k.supply(-price);
            k.take(d.item);
            k.emit('sold', { face: faceOf(d.item), price });
            k.say('落槌，是你的。');
            nextLot(k);
            return;
          }
          const rival = k.one(rivals);
          d.price = price + STEP;
          d.leading = BIDDERS[rival.i].name;
          k.hidden.bidders.forEach((bidder, i) => {
            d.bidders[i].tell = tellOf(bidder, d.price);
          });
          k.emit('bid', { who: BIDDERS[rival.i].who, price: d.price });
          const { lines } = BIDDERS[rival.i];
          k.say(`${lines[tellOf(rival, d.price)]}举牌：${d.price}。`);
        },
      },
      { id: 'pass', label: '这件不要', act: nextLot },
      leave('离场', '你放下号牌，从侧门出去了。'),
    ];
  },
};

export const GAME_ROOMS = [PAIRS, CRATES, WHEEL, AUCTION];
