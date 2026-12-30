// 弹层里反复用到的几样：放大看一张牌、看牌组、看收藏品、从牌组里挑一张。
import { esc, openSheet } from '../../play/shell.js?v=20261230-89';
import { artImage } from './art.js?v=20261230-89';
import { cardHtml, refinedOf } from './card.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { getGuide } from './store.js?v=20261230-89';
import { bigTile } from './tiles.js?v=20261230-89';

/** 牌上提到的状态，各配一句说明。 */
async function keywordRows(text) {
  const { statuses } = await getGuide();
  return statuses.filter(({ name }) => text.includes(name)).map((status) => (
    `<p class="ex-word">${icon(status.id)}<b>${status.name}</b><span>${esc(status.text)}</span></p>`
  )).join('');
}

/** 放大看一张牌，能精修的把精修后的也摆在旁边。 */
export function zoomCard(card) {
  const next = card.next ? `${icon('chevron')}${cardHtml(refinedOf(card))}` : '';
  const sheet = openSheet({
    title: card.name,
    note: card.owner?.name || '',
    body: `<div class="ex-zoom${next ? ' is-pair' : ''}">${cardHtml(card)}${next}</div><div class="ex-words"></div>`,
  });
  keywordRows(card.text).then((rows) => {
    sheet.body.querySelector('.ex-words').innerHTML = rows;
  }, () => undefined);
}

const grid = (cards, able = () => true) => `<div class="ex-grid">${cards.map((card, index) => (
  cardHtml(card, { tag: 'button', attrs: `data-act="pick" data-index="${index}"${able(card) ? '' : ' disabled'}` })
)).join('')}</div>`;

/** 看一叠牌：牌组、抽牌堆、弃牌堆。点一张放大。 */
export function showCards(title, cards) {
  openSheet({
    title,
    note: `${cards.length} 张`,
    wide: true,
    body: cards.length ? grid(cards) : `<div class="pl-empty">${icon('cards')}<b>空的</b></div>`,
    actions: { pick: (button) => zoomCard(cards[button.dataset.index]) },
  });
}

/** 从牌组里挑几张：点了亮起来，够数了才能确定。返回选中的牌，没选就返回 null。 */
export function pickCards({ title, cards, min, max }) {
  return new Promise((resolve) => {
    let chosen = [];
    let done = null;
    const foot = () => `<button class="btn primary" type="button" data-act="ok" ${chosen.length < min ? 'disabled' : ''}>选好了 ${chosen.length}/${max}</button>`;
    openSheet({
      title,
      note: min === max ? `选 ${max} 张` : `选 ${min} 到 ${max} 张`,
      wide: true,
      body: grid(cards),
      foot: foot(),
      actions: {
        pick(button, sheet) {
          const card = cards[button.dataset.index];
          if (chosen.includes(card)) chosen = chosen.filter((other) => other !== card);
          else chosen = [...chosen.slice(chosen.length >= max ? 1 : 0), card];
          for (const node of sheet.body.querySelectorAll('[data-index]')) node.classList.toggle('is-on', chosen.includes(cards[node.dataset.index]));
          sheet.update({ foot: foot() });
        },
        ok(_, sheet) {
          done = chosen;
          sheet.close();
        },
      },
      onClose: () => resolve(done),
    });
  });
}

/** 从收藏品或芯片里挑一样，things 是 [{ index, face }]，返回 index，没选返回 null。 */
export function pickThing(title, things) {
  return new Promise((resolve) => {
    let picked = null;
    openSheet({
      title,
      body: `<div class="ex-row-offer">${things.map(({ index, face }) => bigTile(face, `data-act="take" data-index="${index}"`)).join('')}</div>`,
      actions: {
        take(button, sheet) {
          picked = Number(button.dataset.index);
          sheet.close();
        },
      },
      onClose: () => resolve(picked),
    });
  });
}

/** 装芯片：先挑一枚，再挑装到哪张牌上，顶掉旧的会写明。返回动作，没选返回 null。 */
export async function pickInstall(chips, deck) {
  const index = chips.length > 1 ? await pickThing('装哪一枚芯片', chips.map((chip, at) => ({ index: at, face: { type: 'chip', ...chip } }))) : 0;
  if (index === null) return null;
  const chip = chips[index];
  const cards = deck.filter((card) => card.kind !== 'junk' && card.chip?.id !== chip.id);
  const picked = await pickCards({ title: `${chip.name}：${chip.text}`, cards, min: 1, max: 1 });
  return picked && { type: 'install', index, uid: picked[0].uid };
}

/** 从牌组里挑一张，选中后还要再确认一次。返回这张牌，没选就返回 null。refine 为真时确认画面摆出精修前后。 */
export function pickCard({ title, cards, ok, refine = false, danger = false }) {
  return new Promise((resolve) => {
    let chosen = null;
    const list = openSheet({
      title,
      note: `${cards.length} 张可选`,
      wide: true,
      body: grid(cards),
      actions: {
        pick(button) {
          const card = cards[button.dataset.index];
          openSheet({
            title: card.name,
            note: card.owner?.name || '',
            body: `<div class="ex-zoom${refine ? ' is-pair' : ''}">${cardHtml(card)}${refine ? icon('chevron') + cardHtml(refinedOf(card)) : ''}</div>`,
            foot: `<button class="btn" type="button" data-act="close">再看看</button>
              <button class="btn ${danger ? 'danger' : 'primary'}" type="button" data-act="ok">${typeof ok === 'function' ? ok(card) : ok}</button>`,
            actions: {
              ok(_, sheet) {
                chosen = card;
                sheet.close();
                list.close();
              },
            },
          });
        },
      },
      onClose: () => resolve(chosen),
    });
  });
}

/** 买牌前放大看一眼，点了买下返回 true。 */
export function confirmCard(card, ok) {
  return new Promise((resolve) => {
    let yes = false;
    openSheet({
      title: card.name,
      note: card.owner?.name || '',
      body: `<div class="ex-zoom">${cardHtml(card)}</div>`,
      foot: `<button class="btn" type="button" data-act="close">再看看</button><button class="btn primary" type="button" data-act="ok">${ok}</button>`,
      actions: {
        ok(_, sheet) {
          yes = true;
          sheet.close();
        },
      },
      onClose: () => resolve(yes),
    });
  });
}

/** 一件收藏品的图样。 */
export const relicMark = (relic) => `<i class="ex-relic${relic.boss ? ' is-boss' : ''}">${artImage('relics', relic.id)}${icon('chest')}</i>`;
export const chipMark = (chip) => `<i class="ex-relic is-chip">${artImage('chips', chip.id)}${icon('chip')}</i>`;

export const relicRow = (relic, end = '') => `<div class="pl-row ex-relic-row">${relicMark(relic)}
  <span class="ex-row-copy"><b>${esc(relic.name)}</b><small>${esc(relic.text)}</small></span>${end}</div>`;

export function showRelics(relics) {
  const count = (relic) => (relic.n ? `<b class="ex-count">${relic.n}</b>` : '');
  openSheet({
    title: '收藏品',
    note: `${relics.length} 件`,
    body: relics.length
      ? `<div class="pl-rows">${relics.map((relic) => relicRow(relic, relic.used ? '<span class="pl-tag">已用掉</span>' : count(relic))).join('')}</div>`
      : `<div class="pl-empty">${icon('relic')}<b>还没有收藏品</b><span>击败强敌会有收获</span></div>`,
  });
}
