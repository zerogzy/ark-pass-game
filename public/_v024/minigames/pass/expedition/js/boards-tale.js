// 剧情类房间的棋盘：打瓶子、剪线、挨拳、找人、翻页、敲铃、割田、悬赏、箱子的线索。
import { esc } from '../../play/shell.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { faceTile, offerRow, pips, slotOf, small } from './tiles.js?v=20261230-87';

function bottles({ bullets, bottles: list }, options) {
  return `<p class="ex-ammo">子弹${pips(bullets, 6, 'is-ammo')}</p><div class="ex-bottles">${list.map(({ need, face, hit }, index) => (
    `<button type="button" class="${hit ? 'is-hit' : ''}" ${slotOf(options, 'shoot', index)}><i style="--thick:${need}"></i><b>${need} 枪</b>${faceTile(face)}</button>`
  )).join('')}</div>`;
}

const WIRES = { red: '红线', blue: '蓝线', yellow: '黄线', white: '白线' };
function wires({ wires: list, lines }, options) {
  const cutter = options.find((option) => option.slots);
  return `<ul class="ex-lines">${lines.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>
    <div class="ex-wires">${list.map(({ color, cut }, index) => (
    `<button type="button" class="is-${color}${cut ? ' is-cut' : ''}" ${cutter ? slotOf(options, cutter.id, index) : 'disabled'}><i></i><i></i><b>${WIRES[color]}</b></button>`
  )).join('')}</div>`;
}

const punch = ({ at, punches }) => `<ol class="ex-punches">${punches.map(({ name, pain, reward }, index) => (
  `<li class="${index < at ? 'is-past' : ''}${index === at ? ' is-at' : ''}"><b>${esc(name)}</b><span class="is-loss">${icon('hit')}${pain}</span>${small(reward)}</li>`
)).join('')}</ol>`;

function seek({ size, asked, found, tries }, options) {
  const said = new Map(asked.map(({ at, near }) => [at, near]));
  const cell = (_, index) => {
    if (found === index) return `<button type="button" class="ex-pond is-found" disabled>${icon('heart')}</button>`;
    return said.has(index)
      ? `<button type="button" class="ex-pond is-near-${said.get(index)}" disabled><b>${said.get(index)}</b><small>步</small></button>`
      : `<button type="button" class="ex-pond" ${slotOf(options, 'ask', index)}></button>`;
  };
  return `<div class="ex-square" style="--cols:${size}">${Array.from({ length: size * size }, cell).join('')}</div><p class="ex-aside">还能问 <b>${tries}</b> 次</p>`;
}

const pages = ({ total, at, page, taken, max }) => `<div class="ex-pages"><div><small class="pl-stamp">第 ${Math.min(at + 1, total)} 页 / ${total}</small>${page ? offerRow([page]) : ''}</div>
  <section class="is-safe"><h3>带走 <small>${taken.length}/${max}</small></h3>${small(taken, '<em>还没撕</em>')}</section></div>`;

function acts({ acts: list, order, encore, total }) {
  const done = Array.from({ length: total }, (_, index) => {
    const act = list.find((item) => item.id === order[index]);
    return `<li class="${act ? 'is-past' : ''}${index === encore ? ' is-encore' : ''}"><b>${act ? esc(act.name) : index + 1}</b>${index === encore ? '<small>响两次</small>' : ''}</li>`;
  }).join('');
  return `<ol class="ex-bells">${done}</ol>`;
}

/** 田里一次割一整行或一整列，箭头放在行首和列头。 */
function field({ size, cells }, options) {
  const row = (index) => `<button type="button" class="ex-swing" ${slotOf(options, 'swing', index)} aria-label="割第 ${index + 1} 行">${icon('chevron')}</button>`;
  const col = (index) => `<button type="button" class="ex-swing is-down" ${slotOf(options, 'swing', size + index)} aria-label="割第 ${index + 1} 列">${icon('chevron')}</button>`;
  const grid = cells.map(({ face, cut }, index) => (index % size ? '' : row(index / size)) + faceTile(face, { cls: cut ? 'is-spent' : '' })).join('');
  return `<div class="ex-field" style="--cols:${size}"><i></i>${Array.from({ length: size }, (_, index) => col(index)).join('')}${grid}</div>`;
}

const KINDS = { battle: '作战', elite: '强敌' };
const bounty = ({ targets }, options) => `<div class="ex-traders">${targets.map(({ kind, reward }, index) => (
  `<button type="button" ${slotOf(options, 'mark', index)}><i class="ex-node is-${kind}"><i>${icon(kind)}</i></i><b>${KINDS[kind] || '目标'}</b>${small(reward)}</button>`
)).join('')}</div>`;

const mimic = ({ clues, offers }) => `<ul class="ex-lines">${clues.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>
  <section><h3 class="ex-label">箱子里</h3>${small(offers || [])}</section>`;

export const TALES = { bottles, wires, punch, seek, pages, acts, field, bounty, mimic };
