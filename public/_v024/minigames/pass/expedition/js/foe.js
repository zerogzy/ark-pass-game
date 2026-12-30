// 场上的一名敌人：头顶意图、脚下血条、名字和状态。身子由 cast.js 的小人演，数值由外面给。
import { esc } from '../../play/shell.js?v=20261230-89';
import { faceOf } from './art.js?v=20261230-89';
import { banner, burst, move, pop } from './fx.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { STATUS_NAMES } from './words.js?v=20261230-89';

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
export const barHtml = () => `<span class="ex-hp"><i class="ex-hp-lose"></i><i class="ex-hp-now"></i><i class="ex-hp-soon"></i><b></b></span>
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

/** 一名敌人：小人在 cast 里，这里是贴着他的意图、名字、血条和状态。 */
export function createFoe(data, cast) {
  const el = document.createElement('div');
  el.className = `ex-foe is-${data.kind}`;
  el.dataset.foe = data.uid;
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', data.name);
  el.innerHTML = `<div class="ex-ice" aria-hidden="true"></div><div class="ex-intent"></div>
    <div class="ex-under"><div class="ex-vital">${barHtml()}<em class="ex-guess"></em></div>
    <strong>${esc(data.name)}</strong><div class="ex-statuses"></div></div>`;
  const $ = (selector) => el.querySelector(selector);
  const state = {
    hp: data.hp, max: data.max_hp, block: data.block, phase: data.phase,
    status: new Map(data.statuses.map(({ id, n }) => [id, n])), intent: data.intent, passive: data.passive, bombs: data.bombs || [],
  };

  const foe = {
    uid: data.uid, data, el, state,
    /** 特效落在身上的位置：胸口。 */
    at: () => cast.chest(data.uid),
    /** 站好位置：脚下在 x、y，body 是身子的高度，tag 是血条宽度。 */
    place({ x, y, tag }, body) {
      el.style.cssText = `left:${x}px;top:${y}px;--tag:${tag}px;--body:${Math.round(body)}px`;
    },
    paint() {
      paintBar($('.ex-under'), state);
      // 毒素回合结束时要扣的那一段先标出来；冻住、卷上天的画在小人身上。
      $('.ex-hp').style.setProperty('--soon', Math.min(state.hp, state.status.get('venom') || 0) / state.max);
      cast.float(data.uid, state.status.has('afloat'));
      cast.freeze(data.uid, state.status.has('frozen'));
      el.classList.toggle('is-frozen', state.status.has('frozen'));
      const passive = state.passive?.every
        ? `<span class="ex-status is-passive" data-status="passive">${icon('loop')}<b>${state.passive.n}/${state.passive.every}</b></span>`
        : state.passive && `<span class="ex-status is-passive" data-status="passive">${icon('loop')}</span>`;
      const bombs = state.bombs.map(({ n, left }) => `<span class="ex-status is-bomb${left <= 1 ? ' is-soon' : ''}" data-status="bomb" data-n="${n}">${icon('bomb')}<b>${n}</b><small>${left}</small></span>`).join('');
      const lift = state.lift && !state.status.has('afloat')
        ? `<span class="ex-status is-lift${state.lift.able ? ' is-able' : ''}" data-status="lift">${icon('plume')}<b>${state.lift.n}</b></span>` : '';
      const html = lift + bombs + statusHtml([...state.status].filter(([, n]) => n), passive || '');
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
      cast.hurt(data.uid, kind);
    },
    phase({ phase, name, line }) {
      state.phase = phase;
      cast.rage(data.uid, true);
      return banner({ stamp: name, title: line, art: faceOf(data), cls: 'is-phase' }, 1400);
    },
    die() {
      if (el.classList.contains('is-dead')) return;
      el.classList.add('is-dead');
      foe.intent(null);
      foe.guess(null);
      cast.die(data.uid);
    },
    word: (text) => pop(foe.at(), text, 'word'),
  };
  if (data.hp <= 0) el.classList.add('is-dead');
  else foe.intent(data.intent);
  if (state.phase > 1) cast.rage(data.uid, true);
  foe.paint();
  return foe;
}

/** 点敌人时的说明：名字、意图和机制。手机上名字只在这里看得到。 */
export function foeLines({ data, state }) {
  const lines = [{ title: data.name, text: `生命 ${Math.max(0, state.hp)} / ${state.max}` }];
  if (state.intent) lines.push({ title: state.intent.name, text: intentText(state.intent), icon: iconOf(state.intent.parts[0]) });
  for (const { n, left } of state.bombs) lines.push({ title: `炸弹 ${n}`, text: `再过 ${left} 回合爆炸`, icon: icon('bomb') });
  if (state.passive) lines.push({ title: state.passive.name, text: state.passive.text, icon: icon('loop') });
  return lines;
}

export const statusName = (id) => STATUS_NAMES[id] || id;
