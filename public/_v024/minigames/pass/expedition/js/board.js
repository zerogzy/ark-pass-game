// 战斗画面里我方这一边：生命、状态、费用、两叠牌、结束回合，还有播事件时要用的几个动作。
import { isStill } from '../../play/shell.js?v=20261230-88';
import { paintBar, statusHtml } from './foe.js?v=20261230-88';
import { move, shake, spotOf } from './fx.js?v=20261230-88';
import { icon } from './icons.js?v=20261230-88';
import { game } from './store.js?v=20261230-88';

/** me 是播放中的我方数值，battle() 取服务器最新的战斗局面，launch(uid, 敌人 uid) 把牌打出去。 */
export function createBoard({ root, me, foes, piles, battle, launch }) {
  const $ = (selector) => root.querySelector(selector);

  const auraHtml = () => (battle()?.auras.length
    ? `<span class="ex-status is-aura" data-status="aura">${icon('loop')}<b>${battle().auras.length}</b></span>` : '');

  function paintMe() {
    paintBar($('.ex-mine'), me);
    const html = statusHtml([...me.status].filter(([, n]) => n), auraHtml());
    if ($('.ex-mine .ex-statuses').innerHTML !== html) $('.ex-mine .ex-statuses').innerHTML = html;
  }

  /** 按编号找牌：刚抽到又被弃掉的，在别的牌堆里。 */
  function find(uid) {
    const now = battle();
    const lists = now ? [now.hand, now.discard.cards, now.exhaust.cards, now.draw.cards] : [];
    return [...lists, game.run.deck].flat().find((card) => card.uid === uid) || null;
  }

  const board = {
    me, foes, piles, paintMe, find, launch,
    meBox: $('.ex-me'),
    meSpot: () => spotOf($('.ex-mine')),
    aura: paintMe,

    paintEnergy() {
      const orb = $('.ex-energy');
      if (orb.textContent !== String(me.energy)) move(orb, [{ transform: 'scale(1.25)' }, { transform: 'none' }], 200);
      orb.firstElementChild.textContent = me.energy;
      orb.classList.toggle('is-empty', !me.energy);
    },
    paintPiles() {
      piles.draw.querySelector('b').textContent = me.draw;
      piles.discard.querySelector('b').textContent = me.discard;
    },
    /** 还能打的张数写在结束回合底下，都打不了时按钮亮起来；正在选弃哪张时，这个按钮改写要做什么，点它就是不打了。 */
    paintEnd() {
      // 从便宜的数起，数到费用花完，写的是真能打出去的张数。
      let energy = me.energy;
      let left = 0;
      const playable = (battle()?.hand || []).filter((card) => card.playable).sort((a, b) => a.cost - b.cost);
      for (const card of playable) {
        energy -= card.cost;
        if (energy >= 0) left += 1;
      }
      const button = $('.ex-end');
      button.disabled = !battle();
      button.classList.toggle('primary', !left && !me.asking);
      button.classList.toggle('is-asking', Boolean(me.asking));
      button.firstElementChild.textContent = me.asking || '结束回合';
      button.lastElementChild.textContent = me.asking ? '点这里取消' : left ? `还能打 ${left} 张` : '';
    },
    turn(n) {
      root.classList.remove('is-foe-turn');
      root.dataset.turn = n;
    },
    foeTurn(on) {
      root.classList.toggle('is-foe-turn', on);
    },

    /** 牌的主人在头像那里跳一下。 */
    hop(uid) {
      const id = find(uid)?.owner?.id;
      const head = id && $(`[data-op="${id}"]`);
      if (head) move(head, [{ transform: 'none' }, { transform: 'translateY(-14px) scale(1.18)' }, { transform: 'none' }], 340);
    },
    hurt(lost) {
      shake(board.meBox, lost ? 9 : 4);
      if (lost && !isStill()) $('.ex-edge').animate([{ opacity: 1 }, { opacity: 0 }], 280);
    },
    /** 收藏品、队伍加成起作用时，图标在我方头上冒一下。 */
    badge(html) {
      const el = document.createElement('i');
      el.className = 'ex-relic ex-badge';
      el.innerHTML = html;
      const spot = board.meSpot();
      Object.assign(el.style, { left: `${spot.x}px`, top: `${spot.y - 46}px` });
      $('.ex-layer').append(el);
      move(el, [
        { transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1, offset: 0.3 }, { transform: 'translateY(-16px)', opacity: 0 },
      ], 700, { then: () => el.remove() });
    },
  };
  return board;
}
