// 贴着我方的机制计数、生效中的能力牌和召唤物的血条。计数顶在各人头上，召唤物的生命写在自己脚下，都跟着站位走。
import { esc } from '../../play/shell.js?v=20261230-89';
import { cardArt } from './art.js?v=20261230-89';
import { move } from './fx.js?v=20261230-89';
import { idOf, toneOf } from './ops.js?v=20261230-89';

/** 数字越接近上限底色越满；没有上限的只写数字。 */
const gaugeHtml = ({ id, name, n, max }) => `<button type="button" data-gauge="${id}" class="${max && n >= max ? 'is-full' : ''}${n ? '' : ' is-zero'}"
  style="--fill:${max ? Math.min(1, n / max) : 0}"><b>${esc(name)}</b><em>${n}</em></button>`;

/** 头上最多挂这么多个能力图标，多的并成一个数。 */
const AURAS = 4;

function auraHtml(list) {
  const byCard = new Map();
  for (const aura of list) byCard.set(aura.id, [...(byCard.get(aura.id) || []), aura]);
  const groups = [...byCard.values()];
  const shown = groups.length > AURAS ? groups.slice(-(AURAS - 1)) : groups;
  const more = groups.length - shown.length;
  const one = (same) => `<button type="button" data-aura="${same.map(({ uid }) => uid).join(' ')}" aria-label="${esc(same[0].name)}">${cardArt(same[0])}${same.length > 1 ? `<u>${same.length}</u>` : ''}</button>`;
  const rest = groups.slice(0, more).flat();
  return `<span class="ex-auras">${more ? `<button type="button" data-aura="${rest.map(({ uid }) => uid).join(' ')}"><u>+${more}</u></button>` : ''}${shown.map(one).join('')}</span>`;
}

export function createGauges({ root, cast, squad }) {
  const codes = new Map(squad.map((member) => [member.id, member.code]));
  let gauges = [];
  let allies = [];
  let auras = [];

  function place() {
    for (const node of root.children) {
      const spot = node.dataset.ally ? cast.feet(node.dataset.ally) : cast.head(node.dataset.op);
      if (spot) node.style.translate = `${Math.round(spot.x)}px ${Math.round(spot.y)}px`;
    }
  }

  function paint() {
    const people = [...codes.keys()].map((id) => ({
      id, own: gauges.filter(({ key }) => idOf(key) === id), lasting: auras.filter(({ owner }) => idOf(owner?.key) === id),
    })).filter(({ own, lasting }) => own.length || lasting.length);
    const rows = people.map(({ id, own, lasting }) => `<div class="ex-gauge" data-op="${id}" style="--tone:${toneOf(codes.get(id))}">${lasting.length ? auraHtml(lasting) : ''}${own.map(gaugeHtml).join('')}</div>`);
    const life = allies.map(({ uid, hp, max_hp: max, level }) => (
      `<button type="button" class="ex-ally${max > 1 ? '' : ' is-small'}" data-ally="${uid}" style="--hp:${max ? Math.max(0, hp / max) : 1}"><i></i><b>${max > 1 ? hp : ''}</b>${level ? `<em>${'<u></u>'.repeat(level)}</em>` : ''}</button>`
    ));
    const html = rows.concat(life).join('');
    if (root.innerHTML !== html) root.innerHTML = html;
    place();
  }

  const badge = (uid) => [...root.querySelectorAll('[data-aura]')].find((node) => node.dataset.aura.split(' ').includes(uid));

  return {
    place,
    /** 按服务器的局面重写。 */
    sync(next, lasting = auras) {
      auras = lasting;
      // 同一个计数服务器可能给两份：后面那份是干员自己算过的，更细，用它。
      gauges = [...new Map(next.gauges.map((item) => [`${item.key}${item.id}`, { ...item }])).values()];
      allies = next.allies.map((item) => ({ ...item }));
      paint();
    },
    /** 新挂上一个能力。 */
    gain(aura) {
      if (auras.some(({ uid }) => uid === aura.uid)) return;
      auras = [...auras, aura];
      paint();
      const node = badge(aura.uid);
      if (node) move(node, [{ transform: 'scale(3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], 320);
    },
    fire(uid) {
      const node = badge(uid);
      if (node) move(node, [{ transform: 'none' }, { transform: 'scale(1.7)', filter: 'brightness(1.9)', offset: 0.3 }, { transform: 'none' }], 420);
    },
    auraLines: (uids) => auras.filter(({ uid }) => uids.split(' ').includes(uid)).map(({ name, text }) => ({ title: name, text })),
    /** 播放中的变化：改数字，跳一下。 */
    set(id, value) {
      const item = gauges.find((gauge) => gauge.id === id);
      if (!item || item.n === value) return;
      item.n = value;
      paint();
      const node = root.querySelector(`[data-gauge="${id}"]`);
      if (node) move(node, [{ transform: 'scale(1.35)' }, { transform: 'none' }], 240);
    },
    ally(uid, change) {
      const item = allies.find((one) => one.uid === uid);
      if (item) Object.assign(item, change);
      paint();
    },
    lines(id) {
      const item = gauges.find((gauge) => gauge.id === id);
      return item ? [{ title: `${item.name} ${item.n}${item.max ? ` / ${item.max}` : ''}`, text: item.text }] : [];
    },
    allyLines(uid) {
      const item = allies.find((one) => one.uid === uid);
      return item ? [{ title: item.name, text: item.max_hp ? `生命 ${item.hp} / ${item.max_hp}` : '敌人打不到它' }] : [];
    },
  };
}
