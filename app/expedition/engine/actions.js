/** 几个画面的动作共用的核对：序号、牌组里的牌、付钱。 */
import { HttpError } from '../../errors.js';
import { changeSupply } from './run-effects.js';

export function choice(list, index, message) {
  const item = Number.isInteger(index) ? list?.[index] : null;
  if (!item) throw new HttpError(400, message);
  return item;
}

export function deckCard(run, uid, test = () => true) {
  const card = run.deck.find((item) => item.uid === Number(uid));
  if (!card || !test(card)) throw new HttpError(400, '这张牌不能选。');
  return card;
}

export function pay(run, price, events) {
  if (run.supply < price) throw new HttpError(400, '补给不够。');
  changeSupply(run, -price, events);
}
