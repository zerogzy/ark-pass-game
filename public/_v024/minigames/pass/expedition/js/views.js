// 弹层里反复用到的几样：放大看一张牌、看牌组、看收藏品、从牌组里挑一张。
import { esc, openSheet } from '../../play/shell.js?v=20261230-86';
import { cardHtml, refinedOf } from './card.js?v=20261230-86';
import { icon } from './icons.js?v=20261230-86';
import { relicIcon } from './relic-icons.js?v=20261230-86';
import { getGuide } from './store.js?v=20261230-86';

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
              <button class="btn ${danger ? 'danger' : 'primary'}" type="button" data-act="ok">${ok}</button>`,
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
export const relicMark = (relic) => `<i class="ex-relic${relic.boss ? ' is-boss' : ''}">${relicIcon(relic.id)}</i>`;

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
