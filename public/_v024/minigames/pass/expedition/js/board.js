// 战斗画面里我方这一边：共用的生命和护盾、状态、费用、两叠牌、结束回合，还有播事件时要用的几个动作。
import { isStill } from '../../play/shell.js?v=20261230-89';
import { paintBar, statusHtml } from './foe.js?v=20261230-89';
import { boxOf } from './field.js?v=20261230-89';
import { burst, move, pop, shake } from './fx.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { idOf } from './ops.js?v=20261230-89';
import { game } from './store.js?v=20261230-89';

/** me 是播放中的我方数值，battle() 取服务器最新的战斗局面，launch(uid, 敌人 uid) 把牌打出去。 */
export function createBoard({ root, cast, me, foes, piles, battle, gauges, launch }) {
  const $ = (selector) => root.querySelector(selector);

  /** 有主人的持续牌挂在干员头上，剩下的在血条下面写个数。 */
  const loose = () => (battle()?.auras || []).filter(({ owner }) => !owner);
  const auraHtml = () => (loose().length
    ? `<span class="ex-status is-aura" data-status="aura">${icon('loop')}<b>${loose().length}</b></span>` : '');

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
    me, foes, piles, cast, gauges, paintMe, find, launch,
    meSpot: cast.team,
    /** 能力牌生效了：图标挂到干员头上，以后触发时闪一下。 */
    aura(uid) {
      const fresh = battle()?.auras.find((aura) => aura.uid === uid);
      if (fresh) gauges.gain(fresh);
      paintMe();
    },
    auraFire: (uid) => gauges.fire(uid),

    /** 血条摆在大家脚下。 */
    place({ mine }) {
      $('.ex-mine').style.cssText = `left:${mine.x}px;top:${mine.y}px;width:${mine.width}px`;
    },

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
    /** 还能打的张数写在结束回合底下，都打不了时按钮亮起来；正在选牌时，这个按钮改写要选什么，点它就是选好了。 */
    paintEnd() {
      // 从便宜的数起，数到费用花完，写的是真能打出去的张数。
      let energy = me.energy;
      let left = 0;
      const playable = (battle()?.hand || []).filter((card) => card.playable).sort((a, b) => a.cost_now - b.cost_now);
      for (const card of playable) {
        energy -= card.cost_now;
        if (energy >= 0) left += 1;
      }
      const button = $('.ex-end');
      button.disabled = !battle();
      button.classList.toggle('primary', !left && !me.asking);
      button.classList.toggle('is-asking', Boolean(me.asking));
      button.classList.toggle('is-ready', Boolean(me.asking?.ready));
      button.firstElementChild.textContent = me.asking?.text || '结束回合';
      if (me.asking) button.lastElementChild.textContent = me.asking.note;
      else button.lastElementChild.textContent = left ? `还能打 ${left} 张` : '';
    },
    /** 在这位干员头上冒一个词。 */
    word(key, text) {
      const id = idOf(key);
      if (cast.has(id)) pop(cast.chest(id), text, 'word');
    },
    /** 流形照着谁：form 是队员的 key，或者敌人的 uid。 */
    reshape(form) {
      const flow = battle()?.allies.find((ally) => /mlyss/.test(ally.model));
      const member = game.run.squad.find(({ key }) => key === form);
      const near = !member || ['warrior', 'tank', 'pioneer', 'special'].includes(member.profession);
      if (flow) cast.stance(flow.uid, near ? 2 : 3);
    },
    /** 召唤物当场站出来，数值先用事件里写的。 */
    summoned({ uid }) {
      const now = battle();
      if (!now) return;
      cast.summons(now.allies);
      gauges.sync(now);
      if (cast.has(uid)) burst(cast.chest(uid), 'block');
    },
    turn(n) {
      root.classList.remove('is-foe-turn');
      root.dataset.turn = n;
    },
    foeTurn(on) {
      root.classList.toggle('is-foe-turn', on);
    },

    hurt(lost) {
      cast.hurtTeam(lost ? 'hit' : 'block');
      shake($('.ex-view'), lost ? 7 : 3);
      if (lost && !isStill()) $('.ex-edge').animate([{ opacity: 1 }, { opacity: 0 }], 280);
    },
    /** 收藏品起作用：顶上那排里它自己跳一下；没露出来的、队伍加成，图标在我方头上冒一下。 */
    badge(html, id) {
      const own = id && document.querySelector(`.ex-strip [data-relic="${id}"]`);
      const strip = own && boxOf(own.parentElement);
      if (own && boxOf(own).right <= strip.right + 1) {
        move(own, [{ transform: 'none' }, { transform: 'translateY(35%) scale(1.5)' }, { transform: 'none' }], 460);
        return;
      }
      const el = document.createElement('i');
      el.className = 'ex-relic ex-badge';
      el.innerHTML = html;
      const spot = board.meSpot();
      Object.assign(el.style, { left: `${spot.x}px`, top: `${spot.y - spot.height * 0.4}px` });
      $('.ex-layer').append(el);
      move(el, [
        { transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1, offset: 0.3 }, { transform: 'translateY(-16px)', opacity: 0 },
      ], 700, { then: () => el.remove() });
    },
  };
  return board;
}
