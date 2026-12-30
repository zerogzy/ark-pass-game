// 牌打出去以后还要选的那一步：从手牌里选、从翻出来的几张里选、选一个选项。规则在等着，选完才接着结算。
import { esc, sound } from '../../play/shell.js?v=20261230-87';
import { cardHtml } from './card.js?v=20261230-87';
import { idOf } from './ops.js?v=20261230-87';
import { game } from './store.js?v=20261230-87';

/** box 放翻出来的牌和选项；send 把选好的发出去；label(文字, 能不能按) 改写结束回合那个按钮。 */
export function createPicker({ box, hand, send, label }) {
  let ask = null;
  let chosen = [];

  const count = () => chosen.length;
  const ready = () => ask && count() >= ask.min && count() <= ask.max;
  /** 只要一个、又不能不选的，点了就算数，不用再按确定。 */
  const instant = () => ask.max === 1 && ask.min === 1;

  function paint() {
    if (!ask) return;
    if (ask.zone === 'hand') hand.pick({ uid: null, chosen });
    for (const node of box.querySelectorAll('[data-choice]')) node.classList.toggle('is-on', chosen.includes(node.dataset.choice));
    label({ text: ask.text.replace(/^选 最多/, '最多选'), note: count() || ask.min ? `确定 ${count()}/${ask.max}` : '不选', ready: ready() });
  }

  function confirm() {
    if (!ready()) return;
    const ids = chosen;
    const { zone } = ask;
    close();
    sound.play('place');
    send(zone === 'option' ? { type: 'pick', ids } : { type: 'pick', uids: ids.map(Number) });
  }

  function toggle(id) {
    if (!ask) return;
    sound.play('tap');
    if (chosen.includes(id)) chosen = chosen.filter((other) => other !== id);
    else chosen = [...(ask.max === 1 ? [] : chosen.slice(count() >= ask.max ? 1 : 0)), id];
    paint();
    if (instant() && count() === 1) confirm();
  }

  function boxHtml() {
    if (ask.zone === 'look') return `<h3>${esc(ask.text)}</h3><div>${ask.cards.map((card) => cardHtml(card, { tag: 'button', attrs: `data-choice="${card.uid}"` })).join('')}</div>`;
    if (ask.zone !== 'option') return '';
    return `<h3>${esc(ask.text)}</h3><div class="is-options">${ask.options.map(({ id, name = '', text }) => (
      `<button type="button" data-choice="${esc(id)}"><b>${esc(name || game.run.battle.enemies.find(({ uid }) => uid === id)?.name || '')}</b>${text ? `<small>${esc(text)}</small>` : ''}</button>`)).join('')}</div>`;
  }

  function open(next) {
    ask = next;
    chosen = [];
    box.innerHTML = boxHtml();
    box.hidden = ask.zone === 'hand';
    paint();
  }

  function close() {
    ask = null;
    chosen = [];
    box.hidden = true;
    box.replaceChildren();
    hand.pick(null);
    label(null);
  }

  box.addEventListener('click', (event) => {
    const node = event.target.closest('[data-choice]');
    if (node) toggle(node.dataset.choice);
  });

  return {
    /** 局面里有要选的就打开，没有就收起。 */
    sync(next) {
      if (next) open(next);
      else if (ask) close();
    },
    card: (uid) => toggle(String(uid)),
    /** 选项里有场上的人时，点人也算。 */
    person(uid, key) {
      const hit = ask?.zone === 'option' && ask.options.find(({ id }) => id === uid || (key && idOf(id) === key));
      if (hit) toggle(hit.id);
      return Boolean(hit);
    },
    confirm,
    get open() {
      return Boolean(ask);
    },
  };
}
