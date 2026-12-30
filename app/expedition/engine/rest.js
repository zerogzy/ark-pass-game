/** 休整：回复、精修、精简、翻工具箱拿芯片、和干员谈话，只能做一样。 */
import { HttpError } from '../../errors.js';
import { REST_HEAL } from '../content/balance.js';
import { depthMods } from '../content/depths.js';
import { TALKS } from '../content/talks.js';
import { choice, deckCard } from './actions.js';
import { chipView, gainChip, rollChips } from './items.js';
import { changeHp, refinable, refineCard, removeCard } from './run-effects.js';
import { triggerText } from './text.js';
import { modOf } from './values.js';

export const restAmount = (run) => Math.round(run.maxHp * Math.max(0.05, REST_HEAL + depthMods(run.depth).restHeal + modOf(run, 'restHeal')));

/** 工具箱里有哪两枚进门时就定好，断线回来还是这两枚。 */
export function openRest(run) {
  run.rest = { chips: rollChips(run, 2) };
}

/** 谈话换来的增益，下一场作战开始时执行。 */
export const boonView = ({ name, fx }) => ({ name, text: `下一场${triggerText({ on: 'battleStart', fx })}` });

export function restView(run) {
  return {
    heal: restAmount(run),
    refine: run.deck.filter(refinable).map((card) => card.uid),
    trim: run.deck.map((card) => card.uid),
    chips: run.rest.chips.map(chipView),
    talks: run.squad.filter(({ code }) => TALKS[code]).map(({ code, key, name }) => ({ code, key, name, line: TALKS[code].line, boon: boonView(TALKS[code]) })),
  };
}

export const REST_ACTIONS = {
  rest: (run, action, events) => changeHp(run, restAmount(run), events),
  refine: (run, { uid }, events) => refineCard(deckCard(run, uid, refinable), events),
  trim: (run, { uid }, events) => removeCard(run, deckCard(run, uid), events),
  chip: (run, { index }, events) => gainChip(run, choice(run.rest.chips, index, '工具箱里没有这一枚。'), events),
  talk(run, { code }, events) {
    const member = run.squad.find((item) => item.code === code);
    const talk = member && TALKS[code];
    if (!talk) throw new HttpError(400, '现在没法和 TA 谈。');
    run.flags.boon = { name: talk.name, fx: talk.fx, key: member.key };
    events.push({ type: 'talk', code, line: talk.line, boon: boonView(talk) });
  },
};
