// 第一次进来的引导：一盘摆好的残局，三步下完，学会比大小、同数和同分怎么算。不连服务器，对手的两步是写好的。
import { openSheet, sound } from '../../play/shell.js?v=20261229-85';
import { info, remember } from './data.js?v=20261229-85';
import { openMatch } from './match.js?v=20261229-85';
import { applyEvent, playOut, winnerOf } from './rules.js?v=20261229-85';

const MINE = ['char_222_bpipe:1', 'char_179_cgbird:1', 'char_124_kroos:1'];
const FOES = ['char_103_angel:1', 'char_263_skadi:1', 'char_340_shwaz:1'];
const BOARD = { 1: ['foe', 'char_144_red:1'], 2: ['me', 'char_002_amiya:1'], 3: ['foe', 'char_136_hsguma:1'], 4: ['foe', 'char_102_texas:1'] };

/** 每一步要放哪张、放哪格、怎么说，和对手接着走的那一步。 */
const STEPS = [
  { slot: 0, cell: 7, text: '挨着的边，点数大的翻小的', reply: [0, 8] },
  { slot: 1, cell: 0, text: '两边都相等，一起翻', reply: [1, 5] },
  { slot: 2, cell: 6, text: '同分时，最后翻子的赢' },
];

const card = (key, slot) => ({ slot, key, edges: info(key).edges, covered: false });

function firstView() {
  return {
    id: 'lesson',
    mode: 'lesson',
    foe: { name: '练习对局', key: FOES[0], line: '三步学会', avatar: '' },
    rules: ['same'],
    terrain: Array(9).fill(''),
    first: 'me',
    turn: 4,
    next: 'me',
    board: Array.from({ length: 9 }, (_, cell) => {
      const [side, key] = BOARD[cell] || [];
      return key ? { side, key, edges: info(key).edges, boost: 0 } : null;
    }),
    hand: MINE.map(card),
    foe_hand: FOES.map(card),
    score: { me: 4, foe: 6 },
    tie: 'foe',
    result: null,
  };
}

/** 和 match.js 里的 serverDriver 一样的用法，多一个 hint：现在该走哪一步。 */
export function lessonDriver() {
  const view = firstView();
  const stepAt = ({ turn }) => STEPS[(turn - 4) / 2];
  const act = (side, slot, cell) => {
    const hand = side === 'me' ? view.hand : view.foe_hand;
    const events = playOut(view, side, hand.find((one) => one.slot === slot).key, cell, info);
    events[0].slot = slot;
    for (const event of events) applyEvent(view, event);
    return events;
  };

  return {
    view: structuredClone(view),
    hint: stepAt,
    async move({ hand, cell }) {
      const { reply } = stepAt(view);
      const events = act('me', hand, cell);
      if (reply) events.push(...act('foe', ...reply));
      else {
        view.next = null;
        view.result = { outcome: winnerOf(view) === 'me' ? 'win' : 'lose', reason: 'flips', score: { ...view.score } };
      }
      return { events, match: structuredClone(view) };
    },
  };
}

/** 开始引导。onDone(学完了没有) 在收起以后调用，跳过时是 false；不管哪种都不会再自动弹出来。 */
export function openLesson(onDone) {
  const driver = lessonDriver();
  let learned = false;
  openMatch({ match: driver.view, events: [] }, {
    driver,
    practice: true,
    onClose() {
      remember('lesson', true);
      onDone(learned);
    },
    done(view, close) {
      sound.play('win');
      openSheet({
        title: '学会了',
        note: `${view.score.me} : ${view.score.foe}，你赢了`,
        body: '<p class="pl-text">每赢一位守擂人，都会遇到新的规约。</p>',
        foot: '<button class="btn foil" type="button" data-act="close">去打第一局</button>',
        onClose() {
          learned = true;
          close();
        },
      });
    },
  });
}
