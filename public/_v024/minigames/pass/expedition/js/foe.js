// 场上的一名敌人：头顶意图、中间残响立绘、脚下生命和状态。数值由外面给，这里只管画。
import { esc } from '../../play/shell.js?v=20261230-88';
import { bust } from './art.js?v=20261230-88';
import { createEcho, shatter } from './echo.js?v=20261230-88';
import { banner, burst, move, pop, shake, spotOf } from './fx.js?v=20261230-88';
import { icon } from './icons.js?v=20261230-88';
import { STATUS_NAMES } from './words.js?v=20261230-88';

const INTENT_ICON = { attack: 'hit', block: 'block', heal: 'heal', noise: 'noise', bound: 'bind' };

const iconOf = (part) => icon(INTENT_ICON[part.type] || part.id);

/** 意图写成图标加数字；攻击放大，其余小一号。 */
function intentHtml(intent) {
  if (!intent) return '';
  return intent.parts.map((part) => {
    if (part.type === 'attack') {
      const n = part.times > 1 ? `${part.n}<small>×${part.times}</small>` : part.n;
      return `<span class="is-attack">${icon('hit')}<b>${n}</b></span>`;
    }
    return `<span class="is-${part.type}">${iconOf(part)}${part.n ? `<b>${part.n}</b>` : ''}</span>`;
  }).join('');
}

/** 意图说成一句话，点敌人时看。 */
export function intentText(intent) {
  if (!intent) return '';
  const all = (part) => (part.all ? '全体' : '');
  return intent.parts.map((part) => ({
    attack: () => `攻击 ${part.n}${part.times > 1 ? ` × ${part.times}` : ''}`,
    block: () => `${all(part)}护盾 +${part.n}`,
    heal: () => `${all(part)}回复 ${part.n}`,
    buff: () => `${all(part)}${part.name} +${part.n}`,
    debuff: () => `给我方 ${part.n} 层${part.name}`,
    noise: () => `塞入 ${part.n} 张杂音`,
    bound: () => '被束缚，这次不行动',
  }[part.type]?.() || '')).join('，');
}

/** 状态图标一排。statuses 是 [代号, 层数]，extra 是另外的小标。 */
export const statusHtml = (statuses, extra = '') => statuses.map(([id, n]) => (
  `<span class="ex-status is-${id}" data-status="${id}" data-n="${n}">${icon(id)}<b>${n}</b></span>`
)).join('') + extra;

/** 生命条：条上写数字，前面是护盾。 */
export const barHtml = () => `<span class="ex-hp"><i class="ex-hp-lose"></i><i class="ex-hp-now"></i><b></b></span>
  <span class="ex-shield" hidden>${icon('block')}<b></b></span>`;

export function paintBar(root, { hp, max, block }) {
  const bar = root.querySelector('.ex-hp');
  bar.style.setProperty('--hp', Math.max(0, hp / max));
  bar.querySelector('b').textContent = `${Math.max(0, hp)} / ${max}`;
  const shield = root.querySelector('.ex-shield');
  shield.hidden = !block;
  shield.querySelector('b').textContent = block;
  root.classList.toggle('is-guarded', block > 0);
}

export function createFoe(data, height) {
  const el = document.createElement('div');
  el.className = `ex-foe is-${data.kind}`;
  el.dataset.foe = data.uid;
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', data.name);
  el.innerHTML = `<div class="ex-intent"></div>
    <div class="ex-figure"><div class="ex-body"></div></div>
    <div class="ex-under"><strong>${esc(data.name)}</strong><div class="ex-vital">${barHtml()}<em class="ex-guess"></em></div>
    <div class="ex-statuses"></div></div>`;
  const $ = (selector) => el.querySelector(selector);
  const box = $('.ex-body');
  const echo = createEcho(box, data.key, height);
  const state = {
    hp: data.hp, max: data.max_hp, block: data.block, phase: data.phase,
    status: new Map(data.statuses.map(({ id, n }) => [id, n])), intent: data.intent, passive: data.passive,
  };
  echo.set(state.phase > 1);

  const foe = {
    uid: data.uid, data, el, state,
    /** 特效落在身上的位置：胸口附近。 */
    at() {
      const spot = spotOf(box);
      return { ...spot, y: spot.y - spot.height * 0.16 };
    },
    paint() {
      paintBar($('.ex-under'), state);
      const passive = state.passive?.every
        ? `<span class="ex-status is-passive" data-status="passive">${icon('loop')}<b>${state.passive.n}/${state.passive.every}</b></span>`
        : state.passive && `<span class="ex-status is-passive" data-status="passive">${icon('loop')}</span>`;
      const html = statusHtml([...state.status].filter(([, n]) => n), passive || '');
      if ($('.ex-statuses').innerHTML !== html) $('.ex-statuses').innerHTML = html;
    },
    intent(intent) {
      state.intent = intent;
      const html = intentHtml(intent);
      const node = $('.ex-intent');
      if (node.innerHTML === html) return;
      node.innerHTML = html;
      move(node, [{ transform: 'scale(1.18)' }, { transform: 'none' }], 200);
    },
    /** 选中牌时先看看能打掉多少；null 收起。 */
    guess(hit) {
      const node = $('.ex-guess');
      el.classList.toggle('is-kill', Boolean(hit?.kill));
      node.textContent = hit ? (hit.kill ? '击倒' : `−${hit.lost}`) : '';
      $('.ex-hp').style.setProperty('--after', hit ? Math.max(0, (state.hp - hit.lost) / state.max) : 1);
      el.classList.toggle('has-guess', Boolean(hit));
    },
    hurt(kind = 'hit') {
      burst(foe.at(), kind);
      shake(box, data.kind === 'boss' ? 6 : 10);
      move(echo.flash, [{ opacity: 0.85 }, { opacity: 0 }], 180, { easing: 'linear' });
    },
    /** 没事的时候偶尔错开一下，像信号不稳。常驻的摇摆在慢手机上会掉帧，所以只闪这一下。 */
    flicker() {
      move(box, [
        { transform: 'translate(-5px, 0)', opacity: 0.55 },
        { transform: 'translate(6px, -2px)', opacity: 0.9, offset: 0.35 },
        { transform: 'translate(-3px, 1px)', opacity: 0.7, offset: 0.6 },
        { transform: 'none', opacity: 1 },
      ], 260, { easing: 'steps(5)' });
    },
    /** 动手前先往后收一下，再往前压过来。 */
    windup() {
      move(box, [
        { transform: 'none' },
        { transform: 'translateY(-10px) scale(1.03)', offset: 0.45 },
        { transform: 'translateY(26px) scale(1.09)', offset: 0.7 },
        { transform: 'none' },
      ], 520);
      move($('.ex-intent'), [{ transform: 'none' }, { transform: 'scale(1.3)' }, { transform: 'none' }], 300);
    },
    phase({ phase, name, line }) {
      state.phase = phase;
      echo.set(true);
      move(box, [{ transform: 'scale(1.16)' }, { transform: 'none' }], 500);
      return banner({ stamp: name, title: line, art: bust(data.key), cls: 'is-phase' }, 1500);
    },
    die() {
      if (el.classList.contains('is-dead')) return;
      el.classList.add('is-dead');
      foe.intent(null);
      foe.guess(null);
      shatter(box, echo.body);
    },
    word: (text) => pop(foe.at(), text, 'word'),
  };
  if (data.hp <= 0) {
    el.classList.add('is-dead');
    box.classList.add('is-gone');
  } else foe.intent(data.intent);
  foe.paint();
  return foe;
}

/** 点敌人时的说明：名字和意图、机制。 */
export function foeLines({ data, state }) {
  const lines = [];
  if (state.intent) lines.push({ title: state.intent.name, text: intentText(state.intent), icon: iconOf(state.intent.parts[0]) });
  if (state.passive) lines.push({ title: state.passive.name, text: state.passive.text, icon: icon('loop') });
  return lines.length ? lines : [{ title: data.name, text: '' }];
}

export const statusName = (id) => STATUS_NAMES[id] || id;
