// 贴着我方的机制计数和召唤物的血条。计数顶在各人头上，召唤物的生命写在自己脚下，都跟着站位走。
import { esc } from '../../play/shell.js?v=20261230-87';
import { move } from './fx.js?v=20261230-87';
import { idOf, toneOf } from './ops.js?v=20261230-87';

/** 数字越接近上限底色越满；没有上限的只写数字。 */
const gaugeHtml = ({ id, name, n, max }) => `<button type="button" data-gauge="${id}" class="${max && n >= max ? 'is-full' : ''}${n ? '' : ' is-zero'}"
  style="--fill:${max ? Math.min(1, n / max) : 0}"><b>${esc(name)}</b><em>${n}</em></button>`;

export function createGauges({ root, cast, squad }) {
  const codes = new Map(squad.map((member) => [member.id, member.code]));
  let gauges = [];
  let allies = [];

  function place() {
    for (const node of root.children) {
      const spot = node.dataset.ally ? cast.feet(node.dataset.ally) : cast.head(node.dataset.op);
      if (spot) node.style.translate = `${Math.round(spot.x)}px ${Math.round(spot.y)}px`;
    }
  }

  function paint() {
    const groups = Map.groupBy ? Map.groupBy(gauges, ({ key }) => idOf(key)) : new Map();
    if (!Map.groupBy) for (const item of gauges) groups.set(idOf(item.key), [...(groups.get(idOf(item.key)) || []), item]);
    const rows = [...groups].map(([id, list]) => `<div class="ex-gauge" data-op="${id}" style="--tone:${toneOf(codes.get(id))}">${list.map(gaugeHtml).join('')}</div>`);
    const life = allies.map(({ uid, hp, max_hp: max, level }) => (
      `<button type="button" class="ex-ally${max > 1 ? '' : ' is-small'}" data-ally="${uid}" style="--hp:${max ? Math.max(0, hp / max) : 1}"><i></i><b>${max > 1 ? hp : ''}</b>${level ? `<em>${'<u></u>'.repeat(level)}</em>` : ''}</button>`
    ));
    const html = rows.concat(life).join('');
    if (root.innerHTML !== html) root.innerHTML = html;
    place();
  }

  return {
    place,
    /** 按服务器的局面重写。 */
    sync(next) {
      // 同一个计数服务器可能给两份：后面那份是干员自己算过的，更细，用它。
      gauges = [...new Map(next.gauges.map((item) => [`${item.key}${item.id}`, { ...item }])).values()];
      allies = next.allies.map((item) => ({ ...item }));
      paint();
    },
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
