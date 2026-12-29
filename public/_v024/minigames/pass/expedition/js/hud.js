// 局内顶上的常驻条：生命、补给、收藏品、牌组和菜单。战斗里生命在手牌旁边，这里换成在第几层。
import { ask, back, icon as shellIcon, openSheet, rollNumber, sound } from '../../play/shell.js?v=20261229-85';
import { icon } from './icons.js?v=20261229-85';
import { showRules } from './rules.js?v=20261229-85';
import { game, pace } from './store.js?v=20261229-85';
import { showCards, showRelics } from './views.js?v=20261229-85';

const hud = document.querySelector('#hud');
const KIND = { battle: '作战', elite: '强敌', boss: '首领' };
let onAbandon = () => undefined;

const toggle = (name, act, label, on) => `<button class="pl-row ex-toggle" type="button" data-act="${act}" aria-pressed="${on}">
  ${icon(name)}<span class="pl-row-copy"><b>${label}</b></span><i></i></button>`;

const menuBody = () => `<div class="pl-rows">
  ${toggle('fast', 'fast', '快速战斗', pace.fast)}
  ${toggle('sound', 'sound', '声音', !sound.muted)}
  <button class="pl-row" type="button" data-act="rules">${icon('book')}<span class="pl-row-copy"><b>规则</b></span>${icon('chevron')}</button>
  <button class="pl-row" type="button" data-act="home">${icon('flag')}<span class="pl-row-copy"><b>回大厅</b></span>${icon('chevron')}</button>
</div>`;

function openMenu() {
  openSheet({
    title: '菜单',
    note: `深度 ${game.run.depth}`,
    body: menuBody(),
    foot: '<button class="btn" type="button" data-act="abandon">放弃这一局</button>',
    actions: {
      fast(_, sheet) {
        pace.set(!pace.fast);
        sheet.update({ body: menuBody() });
      },
      sound(_, sheet) {
        document.querySelector('[data-sound]').click();
        sheet.update({ body: menuBody() });
      },
      rules: () => showRules(),
      home(_, sheet) {
        sheet.close(true);
        back();
      },
      async abandon(_, sheet) {
        if (!await ask({ title: '放弃这一局吗', text: '走到这里就结算。', ok: '放弃', danger: true })) return;
        sheet.close(true);
        onAbandon();
      },
    },
  });
}

const ACTIONS = {
  back,
  menu: openMenu,
  relics: () => showRelics(game.run.relics),
  deck: () => showCards('牌组', game.run.deck),
};

hud.addEventListener('click', (event) => {
  const button = event.target.closest('[data-hud]');
  if (!button) return;
  sound.play('tap');
  ACTIONS[button.dataset.hud]();
});

export const setAbandon = (run) => {
  onAbandon = run;
};

let last = '';
/** 按现在的局面画。只有数字变了就让数字滚过去，不重画。 */
export function paintHud() {
  const { run } = game;
  hud.hidden = !run;
  if (!run) {
    last = '';
    return;
  }
  const { battle } = run;
  const shape = `${run.run_id}${run.act}${battle?.kind}`;
  if (shape !== last) {
    last = shape;
    const title = battle
      ? `<span class="pl-stamp">第 ${run.act} 层 · ${KIND[battle.kind]}</span>`
      : `<span class="ex-hud-hp">${icon('heart')}<b data-n="hp">${run.hp}</b><small>/ <i data-n="max">${run.max_hp}</i></small></span>
        <span class="ex-hud-supply">${icon('supply')}<b data-n="supply">${run.supply}</b></span>`;
    hud.innerHTML = `<button class="ex-hud-back" type="button" data-hud="back" aria-label="回大厅">${shellIcon('back')}</button>
      <div class="ex-hud-main">${title}</div>
      <button type="button" data-hud="relics" aria-label="收藏品">${icon('relic')}<b data-n="relics"></b></button>
      <button type="button" data-hud="deck" aria-label="牌组">${icon('cards')}<b data-n="deck"></b></button>
      <button type="button" data-hud="menu" aria-label="菜单">${icon('menu')}</button>`;
  }
  const values = { hp: run.hp, max: run.max_hp, supply: run.supply, relics: run.relics.length, deck: run.deck.length };
  for (const node of hud.querySelectorAll('[data-n]')) {
    const next = values[node.dataset.n];
    if (node.textContent === '') node.textContent = next;
    const from = Number(node.textContent);
    if (from === next) continue;
    if (node.dataset.n !== 'max') node.animate({ color: [next > from ? 'var(--good)' : 'var(--bad)', 'inherit'] }, 900);
    rollNumber(node, from);
    rollNumber(node, next);
  }
}
