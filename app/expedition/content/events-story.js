/** 干员剧情：本人上场才会遇到，每局一次。写法见 content/events.js。 */
import { faceOf } from '../engine/room-kit.js';
import { cardOfOwner } from '../engine/pool.js';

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
  board: ({ d, run }) => ({ offers: run.deck.filter((card) => d.uids.includes(card.uid)).map((card) => faceOf({ type: 'card', card })) }),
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
        k.emit('transform', { faces: gained.map((card) => faceOf({ type: 'card', card })) });
        if (cards.length >= ENOUGH) k.gainChip('nimble');
        k.end(cards.length >= ENOUGH ? '她把巧克力棒咬断，难得地点了点头。“这样就轻了。”' : '她发动了车。“走吧，雨要大了。”');
      },
    },
    { id: 'leave', label: '都留着', act: (k) => k.end('“随你。”她把牌一张张收好，还给你。') },
  ],
};

export const STORY_ROOMS = [ST_TEXAS];
