/** 动脑子的小游戏：猜杯子、猜拳、凑七点、猜密码、以物易物。写法见 content/events.js。 */
import { isRare } from '../engine/pool.js';
import { faceOf, listItems } from '../engine/room-kit.js';
import { refinable } from '../engine/run-effects.js';
import { val } from '../engine/values.js';
import { face } from '../engine/traits.js';
import { CARDS } from './cards.js';

const range = (n) => Array.from({ length: n }, (_, i) => i);
const cardFace = (card) => faceOf({ type: 'card', card });
const deckCard = ({ run }, uid) => run.deck.find((card) => card.uid === uid);

/** 精修这张牌，再多得一张一样的。 */
function doubled(k, card) {
  if (refinable(card)) k.refine(card);
  k.gainCard(card);
}

/** 三只杯子：押一张牌，庄家会掀开一只空的，再问换不换。换的赢面是三分之二。 */
const CUPS = {
  id: 'cups',
  kind: 'cups',
  name: '三只杯子',
  who: 'char_237_gravel',
  text: '“押一张牌，猜它在哪只杯子下面。”砾的手快得看不清，“我保证不出千。不过我会多嘴问你一句。”',
  open: (k) => Object.assign(k.d, { uid: null, mine: null, lifted: null, shown: null }),
  board: ({ d, run }) => ({
    card: d.uid ? cardFace(deckCard({ run }, d.uid) || d.lost) : null,
    cups: range(3).map((i) => ({ lifted: d.shown !== null || d.lifted === i, card: d.shown === i })),
    mine: d.mine,
  }),
  options({ d }) {
    if (!d.uid) {
      return [
        {
          id: 'stake',
          label: '押一张牌',
          effects: ['猜中：精修它，再多得一张', '猜错：这张牌归她'],
          pick: { text: '选一张押上', of: 'real' },
          act(k, { cards }) {
            d.uid = cards[0].uid;
            k.hidden.at = k.int(0, 2);
          },
        },
        { id: 'leave', label: '不玩', act: (k) => k.end('“真谨慎。我喜欢谨慎的人。”') },
      ];
    }
    if (d.mine === null) {
      return [{
        id: 'point',
        label: '指一只',
        slots: range(3),
        act(k, { index }) {
          d.mine = index;
          d.lifted = k.one(range(3).filter((i) => i !== index && i !== k.hidden.at));
          k.emit('lift', { index: d.lifted });
          k.say(`她掀开${'左中右'[d.lifted]}边那只，空的。“要不要换？”`);
        },
      }];
    }

    const other = 3 - d.mine - d.lifted;
    const settle = (index) => (k) => {
      const card = deckCard(k, d.uid);
      d.mine = index;
      d.shown = k.hidden.at;
      k.emit('lift', { index: d.shown, card: cardFace(card) });
      if (index === d.shown) {
        doubled(k, card);
        k.end('杯子掀开，牌在。她吹了声口哨：“原来你会算。”');
      } else {
        d.lost = card;
        k.remove(card);
        k.end('空的。“别难过，它在我这儿会过得很好。”');
      }
    };
    return [
      { id: 'stay', label: `不换，还是${'左中右'[d.mine]}边`, act: settle(d.mine) },
      { id: 'switch', label: `换成${'左中右'[other]}边`, act: settle(other) },
    ];
  },
};

const HANDS = [{ id: 'rock', name: '石头' }, { id: 'paper', name: '布' }, { id: 'scissors', name: '剪刀' }];
const ROUNDS = 5;
const HOT_WINS = 3;

/** 从不连着出：对面不会连续两次出同一手，这条规矩是真的。 */
const RPS = {
  id: 'rps',
  kind: 'rps',
  name: '从不连着出',
  who: 'char_196_sunbr',
  text: `“猜拳！古米绝对、绝对不会连着两次出一样的！”她很认真地举起手。\n一共 ${ROUNDS} 把，赢满 ${HOT_WINS} 把有热汤喝。`,
  open: (k) => Object.assign(k.d, { mine: [], theirs: [], result: [], stake: 25 }),
  board: ({ d }) => ({ round: Math.min(ROUNDS, d.mine.length + 1), rounds: ROUNDS, stake: d.stake, mine: d.mine, theirs: d.theirs, result: d.result }),
  options: ({ d }) => [
    ...HANDS.map(({ id, name }, mine) => ({
      id,
      label: name,
      effects: [`赢了补给 +${d.stake}`, '输了补给 −15'],
      act(k) {
        // 出拳的时候才决定，不提前存着。
        const theirs = k.one(range(3).filter((i) => HANDS[i].id !== d.theirs.at(-1)));
        const result = ['tie', 'win', 'lose'][(mine - theirs + 3) % 3];
        d.mine.push(id);
        d.theirs.push(HANDS[theirs].id);
        d.result.push(result);
        k.emit('hand', { mine: id, theirs: HANDS[theirs].id, result });
        if (result !== 'tie') k.supply(result === 'win' ? d.stake : -15);
        k.say(`她出${HANDS[theirs].name}，${{ win: '你赢了', lose: '你输了', tie: '平手' }[result]}。`);
        if (d.mine.length < ROUNDS) return;
        const wins = d.result.filter((item) => item === 'win').length;
        if (wins >= HOT_WINS) k.heal(15);
        k.end(wins >= HOT_WINS ? '“输给你啦！汤还热着，快喝！”' : '“再来再来！……啊，锅要糊了！”');
      },
    })),
    { id: 'leave', label: '不玩了', act: (k) => k.end('“诶——好吧，路上小心哦。”') },
  ],
};

const TARGET = 7;
/** 翻牌时算几点：费用加一，费用不固定的算 3，打不出去的算 0。直接用费用的话，便宜的牌组永远爆不了。 */
const pointsOf = (card) => {
  const { cost, unplayable } = face(card);
  if (unplayable) return 0;
  return cost === 'x' ? 3 : val(cost, card.up) + 1;
};

/** 凑够七点：用自己的牌组当牌堆，一张张翻，点数加起来越近越好，不能超。 */
const SEVEN = {
  id: 'seven',
  kind: 'seven',
  name: '凑够七点',
  who: 'char_2014_nian',
  text: '年把你的牌组洗了洗，扣在桌上。“一张牌的点数是费用加一。一张张翻，凑七点。正好最好，差一两点也行，超了嘛——”她伸出手，“留一张给我。”',
  open(k) {
    k.hidden.order = k.mix(k.run.deck).map((card) => card.uid);
    Object.assign(k.d, { uids: [], prize: '' });
  },
  board: ({ d, run }) => {
    const cards = d.uids.map((uid) => deckCard({ run }, uid)).filter(Boolean);
    const sum = cards.reduce((total, card) => total + pointsOf(card), 0);
    return { target: TARGET, sum, cards: cards.map((card) => cardFace(card).card), left: run.deck.length - cards.length };
  },
  options({ d, run }) {
    const cards = d.uids.map((uid) => deckCard({ run }, uid));
    const sum = cards.reduce((total, card) => total + pointsOf(card), 0);
    if (d.prize) {
      return [{
        id: 'prize',
        label: d.prize === 'double' ? '挑一张：精修并多得一张' : '挑一张精修',
        pick: { text: '从翻开的牌里选', of: (card) => d.uids.includes(card.uid) && (d.prize === 'double' ? !CARDS.get(card.id).unplayable : refinable(card)) },
        act(k, { cards: [card] }) {
          if (d.prize === 'double') doubled(k, card);
          else k.refine(card);
          k.end('“手气不错。下次来打麻将啊。”');
        },
      }];
    }

    const good = sum >= TARGET - 2;
    return [
      d.uids.length < run.deck.length ? {
        id: 'draw',
        label: '翻一张',
        hint: `现在 ${sum} 点。正好 ${TARGET}：精修一张并多得一张；${TARGET - 2}–${TARGET - 1}：精修一张；超了：随机失去一张翻开的`,
        act(k) {
          const uid = k.hidden.order[d.uids.length];
          const card = deckCard(k, uid);
          d.uids.push(uid);
          const total = sum + pointsOf(card);
          k.emit('draw', { face: cardFace(card), sum: total });
          if (total === TARGET) {
            d.prize = 'double';
            k.say('正好七点。年一拍桌子：“通吃！”');
          } else if (total > TARGET) {
            const lost = k.one([...cards, card]);
            k.emit('lost', { face: cardFace(lost) });
            k.remove(lost);
            k.end(`${total} 点，超了。她抽走了${CARDS.get(lost.id).name}。`);
          }
        },
      } : null,
      {
        id: 'stop',
        label: '停手',
        effects: good ? ['精修一张翻开的牌'] : [],
        act(k) {
          if (good && cards.some(refinable)) d.prize = 'refine';
          else k.end(good ? '“都这么亮了，没得修。”' : '“这就停？没意思。”');
        },
      },
    ];
  },
};

const SYMBOLS = 5;
const LENGTH = 3;
const ALARM = 5;
const codeOf = (index) => [Math.floor(index / 25), Math.floor(index / 5) % 5, index % 5];
const CODES = range(125).filter((index) => new Set(codeOf(index)).size === LENGTH);

/** 金库密码：三位不重复，每次告诉你几个全对、几个只是位置错。越早猜中越好。 */
const VAULT = {
  id: 'vault',
  kind: 'vault',
  name: '金库密码',
  who: 'char_214_kafka',
  text: '“密码三位，五种符号，不重复。”卡夫卡把耳朵贴在门上，“试错一次警报响一格，响满五格我就当没见过你。”',
  open(k) {
    k.hidden.code = codeOf(k.one(CODES));
    k.d.guesses = [];
  },
  board: ({ d }) => ({ symbols: SYMBOLS, length: LENGTH, guesses: d.guesses, alarm: d.guesses.length, alarm_max: ALARM }),
  options({ d }) {
    const tried = d.guesses.map(({ code }) => code.join());
    return [
      {
        id: 'guess',
        label: '试一组',
        hint: `三次以内：收藏品和芯片；四次：收藏品；五次：芯片。警报响满生命 −8`,
        slots: CODES.filter((index) => !tried.includes(codeOf(index).join())),
        act(k, { index }) {
          const code = codeOf(index);
          const exact = code.filter((symbol, i) => symbol === k.hidden.code[i]).length;
          const near = code.filter((symbol) => k.hidden.code.includes(symbol)).length - exact;
          d.guesses.push({ code, exact, near });
          k.emit('guess', { code, exact, near });
          const used = d.guesses.length;
          if (exact === LENGTH) {
            const loot = [...(used <= 4 ? [k.promised('relic')] : []), ...(used === 4 ? [] : [k.roll('chip')])];
            k.emit('found', { faces: loot.map(faceOf) });
            k.takeAll(loot);
            k.end(`咔哒。门开了，里面是${listItems(loot).join('和')}。`);
          } else if (used >= ALARM) {
            k.hurt(8);
            k.end('警报响彻整条街。卡夫卡已经不见了，保安还在。');
          }
        },
      },
      { id: 'leave', label: '收手', act: (k) => k.end('你们关上灯，原路退了出去。') },
    ];
  },
};

/** 能换的东西：怎么付、怎么写。card 随便一张牌，rare 是难得的牌。 */
const GOODS = {
  card: { name: '任意一张牌', pick: { text: '选一张换出去', of: 'real' } },
  rare: { name: '一张难得的牌', pick: { text: '选一张难得的牌', of: (card) => isRare(card) } },
  chip: { name: '一枚芯片' },
  relic: { name: '一件收藏品' },
  supply: { name: '60 补给' },
};
const TRADERS = [
  { name: '讯使', who: 'char_198_blackd' },
  { name: '拜松', who: 'char_325_bison' },
  { name: '可颂', who: 'char_201_moeshd' },
  { name: '桃金娘', who: 'char_151_myrtle' },
];
/** 每样东西能换成什么。按这张表接出一条三步的路，再加一个用来打岔的。 */
const SWAPS = { card: ['chip', 'supply'], supply: ['chip', 'rare'], chip: ['rare', 'relic'], rare: ['relic', 'chip'], relic: ['rare', 'supply'] };

const BARTER = {
  id: 'barter',
  kind: 'barter',
  name: '以物易物',
  who: null,
  text: '四个人在避风处摆开摊子，谁也不收钱——好吧，有人收。每人只换一次。\n先找谁、后找谁，差别很大。',
  open(k) {
    const path = ['card'];
    while (path.length < 4) path.push(k.one(SWAPS[path.at(-1)].filter((what) => !path.includes(what))) || 'relic');
    const deals = path.slice(1).map((gives, i) => ({ wants: path[i], gives }));
    const odd = k.one(Object.keys(SWAPS).filter((what) => what !== 'card'));
    deals.push({ wants: odd, gives: k.one(SWAPS[odd]) });
    k.d.traders = k.mix(deals).map((deal, i) => ({ i, ...deal, item: k.roll(deal.gives, 60), used: false }));
  },
  board: ({ d }) => ({
    traders: d.traders.map(({ i, wants, item, used }) => ({ name: TRADERS[i].name, who: TRADERS[i].who, wants: GOODS[wants].name, gives: faceOf(item), used })),
  }),
  options: ({ d, run }) => [
    ...d.traders.filter(({ used }) => !used).map(({ i, wants, item }) => {
      const stock = { chip: run.chips, relic: run.relics }[wants];
      return {
        id: `trade${i}`,
        label: `找${TRADERS[i].name}换`,
        effects: [`给出${GOODS[wants].name}`, `得到${listItems([item])[0]}`],
        cost: wants === 'supply' ? { supply: 60 } : undefined,
        pick: GOODS[wants].pick,
        slots: stock ? range(stock.length) : null,
        locked: stock && !stock.length ? '手里没有' : '',
        act(k, { index, cards }) {
          // 付出去。
          if (stock) {
            const [gone] = stock.splice(index, 1);
            if (wants === 'relic') k.events.push({ type: 'relic_lose', id: gone.id });
          }
          for (const card of cards) k.remove(card);

          d.traders[i].used = true;
          k.take(item);
          k.emit('trade', { index: i, face: faceOf(item) });
          if (d.traders.every(({ used }) => used)) k.end('四个人互相看了看，收摊了。');
        },
      };
    }),
    { id: 'leave', label: '走了', act: (k) => k.end('风大了，摊子也该收了。') },
  ],
};

export const PUZZLE_ROOMS = [CUPS, RPS, SEVEN, VAULT, BARTER];
