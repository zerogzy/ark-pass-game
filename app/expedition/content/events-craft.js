/** 改造牌的房间：焊接、倒影、改写、装芯片、拆解。写法见 content/events.js。 */
import { faceOf, listItems } from '../engine/room-kit.js';
import { CARDS } from './cards.js';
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
    k.d.pair = null;
  },
  board({ d, run }) {
    const pair = d.pair?.map((uid) => run.deck.find((card) => card.uid === uid));
    return { offers: pair ? [...pair, fuseCards(...pair)].map(cardFace) : [] };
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
          d.pair = null;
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

export const CRAFT_ROOMS = [FURNACE, BENCH];
