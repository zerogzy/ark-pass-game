// 局内顶上的常驻条：第几层、生命、补给、一排收藏品、牌组和菜单。作战时生命在四人脚下，这里只留层数和补给。
import { ask, back, icon as shellIcon, openSheet, rollNumber, sound } from '../../play/shell.js?v=20261230-87';
import { bandChip, showBand } from './band.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { showRules } from './rules.js?v=20261230-87';
import { game, pace } from './store.js?v=20261230-87';
import { relicIcon } from './relic-icons.js?v=20261230-87';
import { pickInstall, showCards, showRelics } from './views.js?v=20261230-87';

const hud = document.querySelector('#hud');
const KIND = { battle: '作战', elite: '强敌', boss: '首领' };
const ACTS = ['第一层', '第二层', '第三层'];
let onStep = () => undefined;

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
        onStep({ type: 'abandon' });
      },
    },
  });
}

const ACTIONS = {
  back,
  menu: openMenu,
  relics: () => showRelics(game.run.relics),
  deck: () => showCards('牌组', game.run.deck),
  band: () => showBand(game.run.band),
  async chips() {
    const action = await pickInstall(game.run.chips, game.run.deck);
    if (action) onStep(action, 'win');
  },
};

hud.addEventListener('click', (event) => {
  const button = event.target.closest('[data-hud]');
  if (!button) return;
  sound.play('tap');
  ACTIONS[button.dataset.hud]();
});

/** 放弃、装芯片都从顶栏发出去，由总控接手。 */
export const setStep = (run) => {
  onStep = run;
};

/** 一排小图标，新得的在最前；放不下的点开看。 */
function paintStrip(relics) {
  const strip = hud.querySelector('.ex-strip');
  const html = [...relics].reverse().map((relic) => (
    `<i class="ex-relic${relic.boss ? ' is-boss' : ''}${relic.used ? ' is-used' : ''}" data-relic="${relic.id}">${relicIcon(relic.id)}${relic.n ? `<b>${relic.n}</b>` : ''}</i>`
  )).join('');
  if (strip.dataset.html === html) return;
  strip.dataset.html = html;
  strip.innerHTML = html;
}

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
  const shape = `${run.run_id}${run.act}${battle?.kind}${run.band?.id}`;
  if (shape !== last) {
    last = shape;
    const hp = battle ? '' : `<span class="ex-hud-hp">${icon('heart')}<b data-n="hp">${run.hp}</b><small>/ <i data-n="max">${run.max_hp}</i></small></span>`;
    hud.innerHTML = `<button class="ex-hud-back" type="button" data-hud="back" aria-label="回大厅">${shellIcon('back')}</button>
      <span class="pl-stamp">${ACTS[run.act - 1]}${battle && battle.kind !== 'battle' ? ` · ${KIND[battle.kind]}` : ''}</span>
      ${bandChip(run.band)}${hp}<span class="ex-hud-supply">${icon('supply')}<b data-n="supply">${run.supply}</b></span>
      <button class="ex-strip" type="button" data-hud="relics" aria-label="收藏品"></button>
      <button class="ex-hud-chips" type="button" data-hud="chips" aria-label="装芯片">${icon('chip')}<b data-n="chips"></b></button>
      <button type="button" data-hud="deck" aria-label="牌组">${icon('cards')}<b data-n="deck"></b></button>
      <button type="button" data-hud="menu" aria-label="菜单">${icon('menu')}</button>`;
  }
  const values = { hp: run.hp, max: run.max_hp, supply: run.supply, deck: run.deck.length, chips: run.chips.length, task: `${run.band?.task?.n}/${run.band?.task?.max}` };
  hud.querySelector('[data-hud="chips"]').hidden = Boolean(battle) || !run.chips.length;
  paintStrip(run.relics);
  for (const node of hud.querySelectorAll('[data-n]')) {
    const next = values[node.dataset.n];
    if (node.textContent === '') node.textContent = next;
    const from = Number(node.textContent);
    if (from === next || node.textContent === next) continue;
    if (node.dataset.n === 'task') {
      node.textContent = next;
      node.animate({ transform: ['scale(1.5)', 'none'] }, 420);
      continue;
    }
    if (node.dataset.n !== 'max') node.animate({ color: [next > from ? 'var(--good)' : 'var(--bad)', 'inherit'] }, 900);
    rollNumber(node, from);
    rollNumber(node, next);
  }
}
