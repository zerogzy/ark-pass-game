/** 干员剧情（下）：缪尔赛思、霍尔海雅、圣聆初雪、羽毛笔、死芒、蓝毒。写法见 content/events.js。 */
import { cardOfOwner } from '../engine/pool.js';
import { faceOf, listItems } from '../engine/room-kit.js';
import { refinable } from '../engine/run-effects.js';

const range = (n) => Array.from({ length: n }, (_, i) => i);
const cardItem = (card) => ({ type: 'card', card });

const MUELSYSE = 'char_249_mlyss';
const ASKS = 4;
/** 用了几次问到真的，奖励就是哪一档。 */
const FOUND = [['relic', 'rare', 'chip'], ['relic', 'rare'], ['rare', 'chip'], ['rare']];

const steps = (a, b) => Math.abs((a % 3) - (b % 3)) + Math.abs(Math.floor(a / 3) - Math.floor(b / 3));

/** 九个缪缪：问错一个，水面会显出离真的还有几步。 */
const ST_MUELSYSE = {
  id: 'st_muelsyse',
  kind: 'seek',
  name: '九个缪缪',
  who: MUELSYSE,
  op: MUELSYSE,
  text: '生态园的浅水池里站着九个缪尔赛思，同时朝你眨了眨眼。\n“只有一个是我哦。问错了也没关系，水会告诉你差了几步。”横着竖着各算一步，能问四次。',
  open(k) {
    k.hidden.at = k.int(0, 8);
    Object.assign(k.d, { asked: [], found: null });
  },
  board: ({ d }) => ({ size: 3, tries: ASKS - d.asked.length, asked: d.asked, found: d.found }),
  options: ({ d }) => [{
    id: 'ask',
    label: '就是你',
    hint: '越早认出来，谢礼越多',
    slots: range(9).filter((i) => !d.asked.some(({ at }) => at === i)),
    act(k, { index }) {
      const near = steps(index, k.hidden.at);
      d.asked.push({ at: index, near });
      k.emit('found', { index, near });
      if (!near) {
        d.found = index;
        const loot = FOUND[d.asked.length - 1].map((what) => (what === 'rare' ? cardItem(cardOfOwner(k, MUELSYSE, { rare: true })) : k.roll(what)));
        k.takeAll(loot);
        k.end(`“被你找到啦！”另外八个化成水花落回池子里。她塞给你${listItems(loot).join('、')}。`);
        return;
      }
      k.say(`她碎成一捧水，涟漪荡开 ${near} 圈。`);
      if (d.asked.length < ASKS) return;
      d.found = k.hidden.at;
      k.heal(10);
      k.end('真的那个从背后拍了拍你的肩。“好伤心哦——骗你的。喝口水再走吧。”');
    },
  }],
};

const HOLHAIYA = 'char_4027_heyak';
const PAGES = 6;
const PAGE_MAX = 2;

/** 只许带走两页：一页页翻，翻过去就回不来。 */
const ST_HOLHAIYA = {
  id: 'st_holhaiya',
  kind: 'pages',
  name: '只许带走两页',
  who: HOLHAIYA,
  op: HOLHAIYA,
  text: '霍尔海雅合上门，把一本锁着的书放在你面前。“一共六页，只能带走两页。翻过去的就别回头了，它会记仇的。”她显然已经读过了，正等着看你后悔。',
  open(k) {
    const pages = [
      cardItem(cardOfOwner(k, HOLHAIYA, { rare: true, up: true })), k.roll('relic'), cardItem(cardOfOwner(k, HOLHAIYA)), k.roll('chip'), k.roll('supply', 35),
      { type: 'noise', n: 1 },
    ];
    [k.d.page, ...k.hidden.pages] = k.mix(pages);
    Object.assign(k.d, { at: 0, taken: [] });
  },
  board: ({ d }) => ({ total: PAGES, at: d.at, page: d.page && faceOf(d.page), taken: d.taken.map(faceOf), max: PAGE_MAX }),
  options({ d }) {
    const turn = (k, text) => {
      d.at += 1;
      d.page = d.at < PAGES ? k.hidden.pages[d.at - 1] : null;
      if (d.page) k.emit('page', { face: faceOf(d.page) });
      else k.end(text);
    };
    return [
      {
        id: 'take',
        label: '撕下这页',
        effects: listItems([d.page]),
        act(k) {
          k.take(d.page);
          d.taken.push(d.page);
          if (d.taken.length < PAGE_MAX) {
            turn(k, '书翻完了，锁自己扣上了。');
            return;
          }
          const rest = k.hidden.pages.slice(d.at);
          d.page = null;
          k.end(rest.length ? `她当着你的面把剩下的翻完了：${listItems(rest).join('、')}。“真可惜呢。”` : '“运气不错。我还以为你会更贪心一点。”');
        },
      },
      { id: 'turn', label: '翻过去', hint: `后面还有 ${PAGES - 1 - d.at} 页，翻了就回不来`, act: (k) => turn(k, '最后一页也翻过去了。她笑出了声，很轻。') },
    ];
  },
};

const PRAMANIX = 'char_1046_sbell2';
const RINGS = 3;

/** 每声铃做什么。没有合适的牌时什么也不会发生，所以先响哪声很要紧。 */
const BELLS = [
  {
    id: 'polish', name: '雪落', text: '随机精修一张牌',
    ring(k) {
      const [card] = k.some(k.run.deck.filter(refinable), 1);
      if (card) k.refine(card);
    },
  },
  {
    id: 'echo', name: '回响', text: '随机一张已精修的牌多得一张',
    ring(k) {
      const [card] = k.some(k.run.deck.filter((item) => item.up), 1);
      if (card) k.gainCard(card);
    },
  },
  { id: 'warm', name: '山火', text: '生命上限 +4', ring: (k) => k.maxHp(4) },
  {
    id: 'silence', name: '寂静', text: '随机移除一张没精修的牌',
    ring(k) {
      const [card] = k.some(k.run.deck.filter((item) => !item.up), 1);
      if (card) k.remove(card);
    },
  },
];

/** 三声铃：四种铃声里选三声排顺序，第二声会在山谷里再响一遍。 */
const ST_PRAMANIX = {
  id: 'st_sbell2',
  kind: 'acts',
  name: '三声铃',
  who: PRAMANIX,
  op: PRAMANIX,
  text: '初雪站在崖边，风把她的披肩吹得很高。“圣铃只响三声。”她把铃舌交到你手里，“第二声会被群山送回来，再响一遍。想清楚先敲哪一声。”',
  open(k) {
    k.d.order = [];
  },
  board: ({ d }) => ({ acts: BELLS.map(({ id, name, text }) => ({ id, name, text })), order: d.order, encore: 1, total: RINGS }),
  options: ({ d }) => BELLS.filter(({ id }) => !d.order.includes(id)).map(({ id, name, text, ring }) => ({
    id,
    label: `敲「${name}」`,
    effects: [d.order.length === 1 ? `${text}，两次` : text],
    act(k) {
      const times = d.order.length === 1 ? 2 : 1;
      d.order.push(id);
      for (let i = 0; i < times; i += 1) {
        k.emit('ring', { id, again: i });
        ring(k);
      }
      k.say(times === 2 ? `「${name}」响了，山谷隔了一会儿，又响了一遍。` : `「${name}」响了。`);
      if (d.order.length === RINGS) k.end('余音散尽，雪停了一小会儿。');
    },
  })),
};

const LAPLUMA = 'char_421_crow';
const SWINGS = 2;
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8]];

/** 一镰一排：九格麦田割两镰，每镰一整排或一整列，里面有什么都看得见。 */
const ST_LAPLUMA = {
  id: 'st_crow',
  kind: 'field',
  name: '一镰一排',
  who: LAPLUMA,
  op: LAPLUMA,
  text: '羽毛笔站在田埂上，镰刀比人还高。“一刀下去，一整排都要割掉。好的坏的，都是。”她想了想，“你指，我割。两刀，割完就回去吃饭。”',
  open(k) {
    const cells = [
      cardItem(cardOfOwner(k, LAPLUMA, { rare: true })), cardItem(cardOfOwner(k, LAPLUMA)), k.roll('chip'), { type: 'heal', n: 6 }, k.roll('supply', 25), k.roll('supply', 25),
      { type: 'hp', n: -4 }, { type: 'hp', n: -4 }, { type: 'noise', n: 1 },
    ];
    k.d.cells = k.mix(cells).map((item) => ({ item, cut: false }));
    k.d.cuts = SWINGS;
  },
  board: ({ d }) => ({ size: 3, cuts: d.cuts, cells: d.cells.map(({ item, cut }) => ({ face: faceOf(item), cut })) }),
  options: ({ d }) => [
    {
      id: 'swing',
      label: '割这一排',
      hint: `还能割 ${d.cuts} 刀，排上的东西全都归你，包括刺`,
      slots: range(6).filter((i) => LINES[i].some((cell) => !d.cells[cell].cut)),
      act(k, { index }) {
        const cells = LINES[index].filter((cell) => !d.cells[cell].cut);
        for (const cell of cells) d.cells[cell].cut = true;
        k.emit('swing', { index, cells });
        k.takeAll(cells.map((cell) => d.cells[cell].item));
        d.cuts -= 1;
        if (!d.cuts) k.end('“收工。”她把镰刀往肩上一扛，走得比谁都快。');
      },
    },
    { id: 'leave', label: '不割了', act: (k) => k.end('“也好。我饿了。”') },
  ],
};

const NECRASS = 'char_450_necras';
/** 献几张，来的是什么。 */
const ROLL_CALL = [
  { text: '她的一张牌', loot: [{}] },
  { text: '她的一张难得的牌', loot: [{ rare: true }] },
  { text: '一张难得的牌（已精修）和一枚芯片', loot: [{ rare: true, up: true }, 'chip'] },
  { text: '一张难得的牌（已精修）和一件收藏品', loot: [{ rare: true, up: true }, 'relic'] },
];

/** 点名册：献出 1 到 4 张牌，献得越多，来的越不寻常。 */
const ST_NECRASS = {
  id: 'st_necras',
  kind: 'cards',
  name: '点名册',
  who: NECRASS,
  op: NECRASS,
  text: '死芒翻开一本很旧的册子，每个名字后面都有一个空格。“念到的，就不会再回来了。”她把笔递给你，“不过总会有别的什么，替他们应一声。”',
  options: () => [
    {
      id: 'call',
      label: '点名',
      effects: ROLL_CALL.map(({ text }, i) => `${i + 1} 张：${text}`),
      pick: { text: '选要献出的牌', min: 1, max: ROLL_CALL.length, of: 'real' },
      act(k, { cards }) {
        for (const card of cards) k.remove(card);
        const loot = ROLL_CALL[cards.length - 1].loot.map((what) => (typeof what === 'string' ? k.promised(what) : cardItem(cardOfOwner(k, NECRASS, what))));
        k.emit('found', { faces: loot.map(faceOf) });
        k.takeAll(loot);
        k.end('“到。”黑暗里有人应声。那不是你认识的声音。');
      },
    },
    { id: 'leave', label: '合上册子', act: (k) => k.end('“不急。名字总会写上去的。”') },
  ],
};

const BLUEPOISON = 'char_129_bluep';

/** 没人碰的点心：传闻说有毒，她说没有。她说的是真的。 */
const ST_BLUEPOISON = {
  id: 'st_bluep',
  kind: 'choice',
  name: '没人碰的点心',
  who: BLUEPOISON,
  op: BLUEPOISON,
  text: '蓝毒端着一盘点心站在休息室门口，盘子是满的。来往的人都绕着走，有人小声说：“她碰过的东西……有毒吧？”\n“没有毒的。”她轻声说，“我戴了两层手套。”',
  options: () => [
    {
      id: 'all',
      label: '全部吃光',
      hint: '传闻说会中毒。她说不会',
      act(k) {
        k.heal(k.run.maxHp);
        const item = cardItem(cardOfOwner(k, BLUEPOISON, { rare: true, up: true }));
        k.take(item);
        k.end(`没有毒，只是有一点太甜。她愣了很久，然后转过身去擦眼睛。生命全满，她还送了你${listItems([item])[0]}。`);
      },
    },
    {
      id: 'one',
      label: '礼貌地尝一块',
      effects: ['生命 +10', '她的一张牌'],
      act(k) {
        k.heal(10);
        k.take(cardItem(cardOfOwner(k, BLUEPOISON)));
        k.end('“谢谢你。”她把盘子抱得紧了一点。剩下的，她说要自己吃完。');
      },
    },
    {
      id: 'test',
      label: '偷偷用试纸验一下',
      effects: ['知道有没有毒'],
      act(k) {
        k.supply(20);
        k.end('试纸没有变色。你抬起头，她正看着你手里的试纸，盘子已经收起来了。桌上留着她的二十补给，说是给你添麻烦了。');
      },
    },
  ],
};

export const STORY_ROOMS_2 = [ST_MUELSYSE, ST_HOLHAIYA, ST_PRAMANIX, ST_LAPLUMA, ST_NECRASS, ST_BLUEPOISON];
