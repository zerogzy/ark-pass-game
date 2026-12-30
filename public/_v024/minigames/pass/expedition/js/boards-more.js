// 其余的房间：改造牌、特殊作战、一路往里走。键是房间 id，写法和 boards-fates.js 一样，只画不绑事件。
import { esc } from '../../play/shell.js?v=20261230-89';
import { after, plate, table, thing } from './boards-fates.js?v=20261230-89';
import { cardHtml } from './card.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { prop, stack } from './things.js?v=20261230-89';
import { faceTile, slotOf, small } from './tiles.js?v=20261230-89';

const optionOf = (options, id) => options.find((option) => option.id === id);
const press = (option) => (option && !option.locked ? `data-choose="${option.id}"` : 'disabled');

/* ---------- 改造牌 ---------- */

const slot = (face, text) => (face ? cardHtml(face.card) : `<span class="ex-blank">${text}</span>`);
function furnace({ offers, made }, options, { did, done }) {
  if (done) return made && did?.id === 'weld' ? `<div class="ex-forged">${cardHtml(made.card)}</div>` : after(stack('furnace_body'), 'is-cold');
  const [a, b, sample] = offers;
  const weld = optionOf(options, 'weld');
  return `<div class="ex-furnace${sample ? ' is-loaded' : ''}">
    <button type="button" class="ex-feed" data-choose="lay" data-claims="lay">${slot(a, '放一张')}${slot(b, '再放一张')}<b>${sample ? '换两张' : '摆上两张'}</b></button>
    <button type="button" class="ex-kiln" ${press(weld)} data-claims="weld">${stack('furnace_body', 'furnace_fire')}${weld ? '<b>点火</b>' : ''}</button>
    <div class="ex-mold">${sample ? `${cardHtml(sample.card)}<small>焊出来是这样</small>` : prop('furnace_mold')}</div></div>`;
}

function bench({ offers }, options, { did, done }) {
  const chip = (face, attrs, cls = '') => `<button type="button" class="ex-claw ${cls}" ${attrs}>${prop('claw')}${faceTile(face, { cls: 'is-big' })}<small>${esc(face.text || '')}</small></button>`;
  if (done) return `<div class="ex-table is-open">${(did?.id === 'take' ? [offers[did.index]] : offers).map((face) => chip(face, 'disabled', 'is-won')).join('')}</div>`;
  return table(`${offers.map((face, index) => chip(face, slotOf(options, 'take', index))).join('')}${thing(options, 'blind', '<span class="ex-blackbox"><u></u><u></u></span>', 'is-blind')}`);
}

function lake({ offers }, options, { did, done }) {
  const cards = offers.map((face, index) => cardHtml(face.card, { tag: 'button', attrs: slotOf(options, 'throw', index) })).join('');
  const copy = optionOf(options, 'copy');
  return `<div class="ex-lake${done && did?.id === 'throw' ? ' is-sunk' : ''}"><i></i><i></i><i></i><div class="ex-afloat">${cards}</div>
    ${copy ? `<button type="button" class="ex-mirrored" data-choose="copy" data-claims="copy">${prop('card_back')}${plate(copy)}</button>` : ''}</div>`;
}

function draft({ offers }, options, { done }) {
  const [now] = offers;
  const redo = now ? 'again' : 'start';
  return `<div class="ex-easel${done ? ' is-done' : ''}"><div class="ex-sheet"><s></s><s></s>${now ? cardHtml(now.card) : '<em>空白的一张</em>'}</div>
    ${done ? '' : thing(options, redo, prop('pen'), 'is-pen')}</div>`;
}

const KIND_ICONS = { attack: 'sword', skill: 'block', power: 'star' };
function scrap({ offers }, options, { done }) {
  const claws = Object.entries(KIND_ICONS).map(([id, mark]) => thing(options, id, `${prop('claw')}<span class="ex-scrap is-${id}">${icon(mark)}</span>`, 'is-claw')).join('');
  const got = offers.map((face) => faceTile(face, { cls: 'is-big' })).join('');
  return done ? `<div class="ex-table ex-pile-up">${got || prop('claw')}</div>` : table(`${claws}${got ? `<div class="ex-pile-up">${got}</div>` : ''}`, 'is-scrap');
}

/* ---------- 特殊作战：一个大场面，点它就开打 ---------- */

const GATES = {
  freefire: '<span class="ex-timer"><b>3</b><b>2</b><b>1</b><em>每张牌 0 费</em></span>',
  doubling: stack('clock_face', 'clock_hour', 'clock_second'),
  hush: `<span class="ex-hum"><u></u><u></u><u></u>${prop('tuning_fork')}</span>`,
  // 镜子里站的是自己的队伍，由 event.js 放进 data-crowd。
  swap: '<span class="ex-mirror"><span data-crowd></span></span>',
};
const gate = (id) => ({ rule, reward }, options, { done }) => {
  const fight = optionOf(options, 'fight');
  return `<div class="ex-gate is-${id}${done ? ' is-over' : ''}"><button type="button" class="ex-gate-art" ${press(fight)} data-claims="fight">${GATES[id]}${fight ? '<b>开打</b>' : ''}</button>
    <section><h2>${esc(rule.name)}</h2><p>${esc(rule.text)}</p><h3>打赢拿走</h3>${small(reward)}</section></div>`;
};

function mimic({ clues, offers }, options, { did, done }) {
  if (done) return after(prop(did?.id === 'leave' ? 'chest_closed' : 'chest_open'), did?.id === 'leave' ? 'is-gone' : '');
  const side = ['poke', 'watch'].map((id) => optionOf(options, id)).filter(Boolean);
  return `<div class="ex-breather"><ul>${clues.map((clue) => `<li>${esc(clue)}</li>`).join('')}</ul>
    <button type="button" class="ex-breath" ${press(optionOf(options, 'open'))} data-claims="open">${prop('chest_closed')}<b>打开</b><small>活的先咬一口，生命 −9</small></button>
    <div class="ex-side-acts">${small(offers)}${side.map((option) => `<button type="button" ${press(option)} data-claims="${option.id}">${plate(option)}</button>`).join('')}</div></div>`;
}

/* ---------- 一路往里走 ---------- */

/** 船剖开了摆着，水从下往上漫。东西捞进背包才算数，点它就捞。 */
function wreck({ steps, at, meter, bag, bag_max: room, found }, options) {
  const down = optionOf(options, 'down');
  const pack = optionOf(options, 'pack');
  const cabin = (name, index) => {
    const here = index === at;
    const item = here && found[0] ? faceTile(found[0], pack ? { tag: 'button', attrs: 'data-choose="pack" data-claims="pack"' } : {}) : '';
    const hatch = index === at + 1 && down ? '<button type="button" class="ex-hatch" data-choose="down" data-claims="down">往下钻</button>' : '';
    return `<li class="${here ? 'is-at' : ''}${index < at ? ' is-past' : ''}"><b>${esc(name)}</b>${item}${hatch}</li>`;
  };
  const held = bag.map((face, index) => faceTile(face, { tag: 'button', attrs: slotOf(options, 'swap', index) })).join('');
  const spare = Array.from({ length: room - bag.length }, () => '<span class="ex-tile is-empty"></span>').join('');
  const full = found[0] && !pack && options.length;
  return `<div class="ex-wreck" style="--sea:${meter.value / meter.max}"><ol>${steps.map(cabin).join('')}<i class="ex-sea"></i></ol>
    <div class="ex-kit">${prop('backpack')}<div class="ex-minis">${held}${spare}</div><small>${full ? '装满了，点一件换下来' : '上岸才算你的'}</small></div>
    <p class="ex-depth"><b>${meter.value}</b><small>/ ${meter.max} 格水</small><small>再下一层涨 2–3</small></p></div>`;
}

const SOUNDS = ['water', 'bell', 'wind'];
const KNOWN = { good: '好门', empty: '空的', bad: '别开' };
function lift({ steps, at, doors, bag }, options) {
  const door = optionOf(options, 'door');
  const floors = steps.map((name, index) => `<li class="${index === at ? 'is-at' : ''}${index < at ? ' is-past' : ''}">${index + 1}</li>`).join('');
  const gates = doors.map(({ sound, name, known }, index) => (
    `<button type="button" class="is-${known || 'unknown'} is-${SOUNDS[sound]}" ${slotOf(options, 'door', index)}><i>${icon(SOUNDS[sound])}</i>${prop(index ? 'gate_right' : 'gate_left')}
      <b>${esc(name)}</b>${known ? `<em>${KNOWN[known]}</em>` : ''}</button>`)).join('');
  return `<div class="ex-lift"><ol>${floors}<small>地下</small></ol><div class="ex-gates">${gates}</div>
    <div class="ex-stakes">${door ? door.effects.map((text, index) => `<p class="${index ? 'is-loss' : 'is-gain'}">${esc(text)}</p>`).join('') : ''}${small(bag)}</div></div>`;
}

/** 灯里的火就是体温。脚印一段段往山上去，走过的亮着。 */
function snow({ steps, at, meter, found, bag }, options, { did, done }) {
  const cold = meter.value <= 0;
  const reached = done && did?.id !== 'leave' && !cold;
  const stop = (name, index) => `<li class="${index === at && !done ? 'is-at' : ''}${index < at || reached ? ' is-past' : ''}"><i></i><b>${esc(name)}</b></li>`;
  const goal = done ? '' : `${thing(options, 'steep', icon('surge'), 'is-coin is-steep')}${thing(options, 'gentle', found[0] ? faceTile(found[0]) : icon('wind'), 'is-find')}`;
  return `<div class="ex-snow${cold ? ' is-frozen' : ''}"><ol>${steps.map(stop).join('')}</ol>
    <div class="ex-lamp" style="--warm:${meter.value / meter.max}">${prop('lamp')}<i></i><b>${meter.value}</b><small>体温，满 ${meter.max}</small></div>
    ${reached ? after(prop('backpack')) : ''}${goal}${bag.length && done ? `<div class="ex-pile-up">${small(bag)}</div>` : ''}</div>`;
}

const gates = Object.fromEntries(Object.keys(GATES).map((id) => [id, gate(id)]));
export const MORE = { furnace, bench, lake, draft, scrap, ...gates, mimic, wreck, lift, snow };
