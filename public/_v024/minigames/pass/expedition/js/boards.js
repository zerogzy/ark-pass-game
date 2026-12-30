// 问号房间的棋盘总表：小游戏在 boards-games.js，有后果的在 boards-fates.js，改造牌、作战和探索在 boards-more.js，剧情在 boards-tale.js，这里放剩下的几种。
import { FATES } from './boards-fates.js?v=20261230-89';
import { GAMES } from './boards-games.js?v=20261230-89';
import { MORE } from './boards-more.js?v=20261230-89';
import { TALES } from './boards-tale.js?v=20261230-89';
import { chest } from './chest.js?v=20261230-89';
import { offerRow } from './tiles.js?v=20261230-89';

const offers = ({ offers: list }, options) => (list?.length ? offerRow(list, options) : '');

/** 按房间 id 画的。 */
const BY_ID = { ...FATES, ...MORE };
const KINDS = { ...GAMES, chest, cards: offers, choice: offers, ...TALES };

/** 主体铺满整个画面的房间，话和选项收在底下一条。 */
export const isShow = ({ id, kind }) => Boolean(BY_ID[id] || GAMES[kind]);

/** 这一间的棋盘。先看房间有没有自己的画法，再看这一类的；dial 是密码拨到一半的几位。 */
export function boardOf(event, dial) {
  const { id, kind, board, options } = event;
  if (BY_ID[id]) return BY_ID[id](board, options, event);
  return board && KINDS[kind] ? KINDS[kind](board, options, dial, event) : '';
}
