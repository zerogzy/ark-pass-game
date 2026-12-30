/** 改造牌的房间：焊接、倒影、改写、装芯片、拆解。写法见 content/events.js。 */
import { faceOf, listItems } from '../engine/room-kit.js';
import { cardOfOwner, isRare, ownerOfCard } from '../engine/pool.js';
import { CARDS } from './cards.js';
import { CHIPS } from './chips.js';
import { fuseCards, weldable } from './fuse.js';

const cardFace = (card) => faceOf({ type: 'card', card });
const kindOf = (card) => CARDS.get(card.id).kind;

/** 双生炉：两张同类的牌焊成一张。先摆上去看成品，满意了再点火。 */
const FURNACE = {
  id: 'furnace',
  kind: 'cards',
  name: '双生炉',
  who: 'char_163_hpsts',
  text: '“两块料，一把刀。同一类的才焊得住。”火神拉下护目镜。\n费用取高的那张，两边的效果都留着。摆上去先看成品，不满意可以换。',
  open(k) {
    Object.assign(k.d, { pair: null, made: null });
  },
  board({ d, run }) {
    const pair = d.pair?.map((uid) => run.deck.find((card) => card.uid === uid));
    return { offers: pair ? [...pair, fuseCards(...pair)].map(cardFace) : [], made: d.made };
  },
  options({ d }) {
    return [
      d.pair ? {
        id: 'weld',
        label: '点火',
        hint: '焊上就分不开了',
        act(k) {
          const [a, b] = d.pair.map((uid) => k.run.deck.find((card) => card.uid === uid));
          const made = fuseCards(a, b);
          k.emit('fuse', { from: [cardFace(a), cardFace(b)], face: cardFace(made) });
          k.remove(a);
          k.remove(b);
          k.gainCard(made);
          Object.assign(d, { pair: null, made: cardFace(made) });
          k.end(`${CARDS.get(made.id).name}。“好刀。别问我它叫什么。”`);
        },
      } : null,
      {
        id: 'lay',
        label: d.pair ? '换两张' : '摆上两张',
        pick: { text: '选两张同类的牌', min: 2, max: 2, of: 'real', test: (card) => weldable(CARDS.get(card.id)) },
        check: ([a, b]) => (kindOf(a) === kindOf(b) ? '' : '要同一类的牌才焊得住。'),
        act(k, { cards }) {
          d.pair = cards.map((card) => card.uid);
        },
      },
      { id: 'leave', label: '不焊了', act: (k) => k.end('炉火又暗了下去。') },
    ];
  },
};

/** 深夜工作台：两枚认识的里挑一枚，或者两枚没贴标签的都拿走。 */
const BENCH = {
  id: 'bench',
  kind: 'cards',
  name: '深夜工作台',
  who: 'char_4228_closur',
  text: '台灯还亮着，可露希尔趴在图纸上睡着了。\n左边两枚芯片写着名字，右边的小盒子上贴着：“没测过，别问，两枚一起。”',
  open(k) {
    const [a, b, ...blind] = k.chips(4);
    k.d.offers = [a, b].map((id) => ({ type: 'chip', id }));
    k.d.opened = null;
    k.hidden.blind = blind.map((id) => ({ type: 'chip', id }));
  },
  board: ({ d }) => ({ offers: (d.opened || d.offers).map(faceOf) }),
  options: ({ d }) => [
    {
      id: 'take',
      label: '拿一枚写了名字的',
      hint: '二选一，拿到后随时能装',
      slots: [0, 1],
      act(k, { index }) {
        k.take(d.offers[index]);
        k.end('她在梦里嘟囔了一句：“记得登记……”');
      },
    },
    {
      id: 'blind',
      label: '拿走小盒子',
      effects: ['两枚芯片'],
      hint: '拿到手才知道是什么',
      act(k) {
        d.opened = k.hidden.blind;
        k.emit('found', { faces: d.opened.map(faceOf) });
        k.takeAll(d.opened);
        k.end(`盒子里是${listItems(d.opened).join('和')}。`);
      },
    },
  ],
};

const LAKE_ASKS = 3;

/** 会还礼的湖：照出一张牌的倒影，再从它挑的三张里扔一张下去。三张一进门就看得到。 */
const LAKE = {
  id: 'lake',
  kind: 'cards',
  name: '会还礼的湖',
  who: 'char_474_glady',
  text: '湖面一丝风都没有。伸手过去，倒影会先一步把牌递给你。\n它也要回礼：水面上浮着的三张里，扔一张下去。',
  open(k) {
    k.d.uids = k.some(k.run.deck, LAKE_ASKS).map((card) => card.uid);
    k.d.copied = false;
  },
  board: ({ d, run }) => ({ offers: d.uids.map((uid) => run.deck.find((card) => card.uid === uid)).filter(Boolean).map(cardFace) }),
  options({ d, run }) {
    if (d.copied) {
      return [{
        id: 'throw',
        label: '扔一张下去',
        slots: d.uids.map((uid, i) => i),
        act(k, { index }) {
          const card = run.deck.find((item) => item.uid === d.uids[index]);
          k.emit('lost', { face: cardFace(card) });
          k.remove(card);
          k.end('没有水花。倒影里的你朝你点了点头。');
        },
      }];
    }
    return [
      {
        id: 'copy',
        label: '照一张牌',
        effects: ['多得一张一样的', '再从那三张里失去一张'],
        pick: { text: '选一张照出倒影', of: 'real' },
        act(k, { cards: [card] }) {
          k.gainCard(card);
          k.emit('found', { face: cardFace(card) });
          d.copied = true;
        },
      },
      { id: 'leave', label: '别靠近', act: (k) => k.end('你退开几步。倒影还站在原地。') },
    ];
  },
};

/** 改到满意为止：每改一稿都换成同一位干员的另一张，代价一次比一次高。 */
const DRAFT = {
  id: 'draft',
  kind: 'cards',
  name: '改到满意为止',
  who: 'char_2015_dusk',
  text: '“画坏了就重画。”夕头也不抬，脚边全是揉成团的纸，“不过每重画一次，都要费点心血。你的心血。”\n旧稿不留。精修和芯片还在。',
  open: (k) => Object.assign(k.d, { uid: null, times: 0 }),
  board: ({ d, run }) => ({ offers: run.deck.filter((card) => card.uid === d.uid).map(cardFace) }),
  options({ d, run }) {
    const redraw = (k, card) => {
      const before = cardFace(card);
      let next = cardOfOwner(k, ownerOfCard(card), { rare: k.chance(0.35) });
      for (let i = 0; i < 20 && next.id === card.id; i += 1) next = cardOfOwner(k, ownerOfCard(card), { rare: k.chance(0.35) });
      card.id = next.id;
      d.uid = card.uid;
      d.times += 1;
      k.events.push({ type: 'card_change', uid: card.uid, id: card.id });
      k.emit('transform', { from: before, faces: [cardFace(card)] });
    };
    const mine = run.deck.find((card) => card.uid === d.uid);
    if (!mine) {
      return [
        { id: 'start', label: '交出一张牌', effects: ['第一稿不要钱'], pick: { text: '选一张重画', of: (card) => Boolean(ownerOfCard(card)) }, act: (k, { cards }) => redraw(k, cards[0]) },
        { id: 'leave', label: '不打扰了', act: (k) => k.end('门自己关上了，画里的门。') },
      ];
    }
    const pain = 1 + d.times * 2;
    return [
      { id: 'again', label: '再改一稿', cost: { hp: pain }, effects: [`生命 −${pain}`], act: (k) => redraw(k, mine) },
      { id: 'leave', label: '就这张', act: (k) => k.end('她终于抬眼看了看。“还行。”') },
    ];
  },
};

/** 什么牌拆出什么件。 */
const PARTS = {
  attack: { name: '攻击牌', chips: ['reap', 'over', 'echo'] },
  skill: { name: '技巧牌', chips: ['circuit', 'hold', 'relay', 'charge'] },
  power: { name: '持续牌', chips: ['prime', 'light', 'resonate'] },
};
const SCRAP_MAX = 2;

/** 拆机佬：拆掉一张牌得一枚芯片，什么牌出什么件写在选项里；难得的牌一次出两枚。 */
const SCRAP = {
  id: 'scrap',
  kind: 'cards',
  name: '拆机佬',
  who: 'char_376_therex',
  text: '“本机认为，一切事物皆可拆解。包括您的战术。”THRM-EX 的机械臂已经热好了身。\n难得的牌能拆出两枚。最多拆两张。',
  open: (k) => Object.assign(k.d, { times: 0, got: [] }),
  board: ({ d }) => ({ offers: d.got.map(faceOf) }),
  options: ({ d }) => [
    ...Object.entries(PARTS).map(([kind, { name, chips }]) => ({
      id: kind,
      label: `拆一张${name}`,
      effects: [`${chips.map((id) => CHIPS.get(id).name).join('、')}里的一枚`],
      pick: { text: `选一张${name}`, of: (card) => kindOf(card) === kind },
      act(k, { cards: [card] }) {
        const found = k.some(chips, isRare(card) ? 2 : 1).map((id) => ({ type: 'chip', id }));
        k.emit('lost', { face: cardFace(card) });
        k.remove(card);
        k.takeAll(found);
        d.got.push(...found);
        d.times += 1;
        k.emit('found', { faces: found.map(faceOf) });
        k.say(`零件里滚出了${listItems(found).join('和')}。`);
        if (d.times >= SCRAP_MAX) k.end('“拆解完成。感谢您对科学的贡献。”');
      },
    })),
    { id: 'leave', label: '不拆了', act: (k) => k.end('“遗憾。本机会在此待机。”') },
  ],
};

export const CRAFT_ROOMS = [FURNACE, BENCH, LAKE, DRAFT, SCRAP];
