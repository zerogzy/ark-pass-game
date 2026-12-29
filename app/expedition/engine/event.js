/** 际遇：看选项能不能选、执行选中的那一项。内容在 content/events.js。 */
import { HttpError } from '../../errors.js';
import { EVENT_BY_ID } from '../content/events.js';
import { random } from './rng.js';
import { refinable, runOp } from './run-effects.js';

/** 指定牌的选项里，哪些牌可以选。 */
export const PICKS = {
  remove: { text: '选一张移除', test: () => true },
  refine: { text: '选一张精修', test: refinable },
  swap: { text: '选一张换掉', test: () => true },
  copy: { text: '选一张复制', test: (card) => card.id !== 'noise' },
};

/** 选不了的原因，能选返回空。 */
export function optionLocked(run, option) {
  if (option.need?.supply > run.supply) return '补给不够';
  if (option.pick && !run.deck.some(PICKS[option.pick].test)) return '没有合适的牌';
  return '';
}

export function chooseOption(run, { index, uid }, deckCard, events) {
  if (run.event.done) throw new HttpError(400, '已经选过了。');
  const option = Number.isInteger(index) ? EVENT_BY_ID.get(run.event.id).options[index] : null;
  if (!option) throw new HttpError(400, '没有这个选项。');
  const locked = optionLocked(run, option);
  if (locked) throw new HttpError(400, `${locked}。`);

  const card = option.pick ? deckCard(run, uid, PICKS[option.pick].test) : null;
  const lucky = option.odds ? random(run) < option.odds.chance : true;
  const list = option.odds ? option.odds[lucky ? 'win' : 'lose'] : option.fx;
  events.push({ type: 'event_choice', index, lucky });
  for (const fx of list) runOp(run, fx, card, events);
  run.event.done = { index, text: lucky ? option.result : option.failed };
}

export function leaveEvent(run) {
  if (!run.event.done) throw new HttpError(400, '先做个选择。');
  run.event = null;
}
