/** 把行囊里的一枚芯片装到牌上。作战之外随时能装，一张牌一枚，新的顶掉旧的。 */
import { HttpError } from '../../errors.js';
import { CARDS } from '../content/cards.js';

export const chipFits = (card) => CARDS.get(card.id).kind !== 'junk';

export function installChip(run, { index, uid }, events) {
  const chip = Number.isInteger(index) ? run.chips[index] : null;
  if (!chip) throw new HttpError(400, '没有这枚芯片。');
  const card = run.deck.find((item) => item.uid === Number(uid));
  if (!card || !chipFits(card)) throw new HttpError(400, '这张牌装不了芯片。');
  if (card.chip === chip.id) throw new HttpError(400, '这张牌已经装了一样的芯片。');
  const old = card.chip || null;
  card.chip = chip.id;
  run.chips.splice(index, 1);
  events.push({ type: 'chip_set', uid: card.uid, id: chip.id, old });
}
