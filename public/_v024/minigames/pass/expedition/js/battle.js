// 战斗画面的总控：搭出场面、接手牌和点击、把动作发出去、播事件，最后按服务器的局面校准。
import { esc, pushBack, sound, toast } from '../../play/shell.js?v=20261229-85';
import { bust } from './art.js?v=20261229-85';
import { createBoard } from './board.js?v=20261229-85';
import { cardElement } from './card.js?v=20261229-85';
import { coach } from './coach.js?v=20261229-85';
import { barHtml, createFoe, foeLines, statusName } from './foe.js?v=20261229-85';
import { centerOf, fly, forgetSpots, spotOf, useLayer } from './fx.js?v=20261229-85';
import { createHand } from './hand.js?v=20261229-85';
import { icon } from './icons.js?v=20261229-85';
import { createPlayer } from './player.js?v=20261229-85';
import { act, game, getGuide, isStale, report } from './store.js?v=20261229-85';
import { closeTip, showTip } from './tip.js?v=20261229-85';
import { showCards } from './views.js?v=20261229-85';

const root = document.querySelector('#battle');
const pileHtml = (name, label) => `<button class="ex-pile" type="button" data-pile="${name}" aria-label="${label}">${icon(name)}<b>0</b></button>`;

const frame = (squad) => `
  <div class="ex-ground" aria-hidden="true"><i></i></div>
  <div class="ex-foes"></div>
  <div class="ex-me"><div class="ex-heads">${squad.map((member) => (
    `<i data-op="${member.id}"><img src="${bust(member.key)}" alt="${esc(member.name)}"></i>`)).join('')}</div>
    <div class="ex-mine"><div class="ex-vital">${barHtml()}</div><div class="ex-statuses"></div></div></div>
  <div class="ex-desk"><span class="ex-energy" aria-label="费用"><b>0</b></span>${pileHtml('draw', '抽牌堆')}${pileHtml('discard', '弃牌堆')}
    <p class="ex-hint" hidden></p>
    <button class="btn ex-end" type="button" data-end data-sfx="none"><b>结束回合</b><small></small></button></div>
  <div class="ex-hand"></div>
  <div class="ex-focus"></div>
  <svg class="ex-aim" aria-hidden="true"><path/><path/><path d="M-22 -13 6 0-22 13-14 0z"/></svg>
  <div class="ex-edge" aria-hidden="true"></div>
  <div class="ex-layer"></div>`;

let scene = null;

/** 搭一场战斗。onDone(返回) 在分出胜负、播完以后调用，onLost() 在进度对不上、要重画时调用。 */
function createScene({ onDone, onLost }) {
  root.className = 'ex-battle';
  root.innerHTML = frame(game.run.squad);
  root.hidden = false;
  const $ = (selector) => root.querySelector(selector);
  useLayer($('.ex-layer'));

  const battle = () => game.run.battle;
  const first = battle();
  root.dataset.act = game.run.act;
  root.dataset.kind = first.kind;
  $('.ex-foes').dataset.count = first.enemies.length;

  const foes = new Map();
  const me = { status: new Map() };
  const piles = { draw: $('[data-pile="draw"]'), discard: $('[data-pile="discard"]') };
  let locked = false;
  let picking = null;
  let gone = false;
  let hot = null;

  const alive = () => [...foes.values()].filter((foe) => foe.state.hp > 0);
  const alone = () => (alive().length === 1 ? alive()[0].uid : null);

  /** 手指点在哪名敌人上：不用点准立绘，按最近的一列算。 */
  function foeAt(x, y) {
    const area = $('.ex-foes').getBoundingClientRect();
    if (y > area.bottom + 6 || y < area.top) return null;
    const near = alive().map((foe) => ({ uid: foe.uid, gap: Math.abs(centerOf(foe.el).x - x), half: foe.el.offsetWidth / 2 + 24 }));
    const best = near.sort((a, b) => a.gap - b.gap)[0];
    return best && best.gap < best.half ? best.uid : null;
  }

  const board = createBoard({
    root, me, foes, piles, battle,
    launch: (uid, target) => hand.has(uid) && throwCard(uid, target),
  });
  const { paintMe, paintEnergy, paintPiles, paintEnd } = board;

  /* ---------- 手牌 ---------- */

  function guess(card) {
    const preview = card?.preview;
    for (const foe of foes.values()) {
      const list = preview && (Array.isArray(preview) ? preview : preview.all || preview[foe.uid]);
      const hit = [list].flat().find((item) => item && (!item.to || item.to === foe.uid) && item.lost !== undefined);
      foe.guess(foe.state.hp > 0 ? hit || null : null);
    }
    root.classList.toggle('is-aiming', Boolean(card?.target && card.playable));
    root.classList.toggle('is-choosing', Boolean(card));
  }

  function over(uid) {
    if (uid === hot) return;
    hot = uid;
    for (const foe of foes.values()) foe.el.classList.toggle('is-hot', foe.uid === uid);
  }

  const hand = createHand({
    root: $('.ex-hand'), focusBox: $('.ex-focus'), aim: $('.ex-aim'),
    on: { focus: guess, play: tryPlay, choose, over, foeAt, alone },
  });
  board.hand = hand;
  const player = createPlayer(board);

  function throwCard(uid, target) {
    const from = hand.spot();
    const card = hand.remove(uid);
    if (!card) return;
    const el = cardElement(card);
    const foe = target && foes.get(target);
    const middle = spotOf($('.ex-foes'));
    const to = foe ? foe.at() : { ...middle, y: middle.y + 40 };
    const start = from || { ...board.meSpot(), width: 120, height: 168 };
    fly(el, start, card.kind === 'attack' || foe ? to : { ...board.meSpot(), y: board.meSpot().y - 60 }, { ms: 210, scale: 0.35, spin: 8 });
  }

  /* ---------- 发动作 ---------- */

  /** 按服务器的局面校准全部数字和手牌。 */
  function sync() {
    const now = battle();
    if (!now || gone) return;
    Object.assign(me, {
      hp: now.me.hp, max: now.me.max_hp, block: now.me.block, energy: now.energy, draw: now.draw.count, discard: now.discard.count,
      status: new Map(now.me.statuses.map(({ id, n }) => [id, n])),
    });
    for (const data of now.enemies) {
      const foe = foes.get(data.uid);
      Object.assign(foe.state, {
        hp: data.hp, max: data.max_hp, block: data.block, phase: data.phase, passive: data.passive,
        status: new Map(data.statuses.map(({ id, n }) => [id, n])),
      });
      if (data.hp <= 0) foe.die();
      else foe.intent(data.intent);
      foe.paint();
    }
    root.classList.remove('is-foe-turn');
    piles.draw.classList.toggle('is-stopped', now.draw_stopped);
    paintMe();
    paintEnergy();
    paintPiles();
    paintEnd();
    hand.sync(now.hand);
    forgetSpots();
  }

  async function send(action, { before } = {}) {
    if (locked || gone) return;
    locked = true;
    let reply;
    try {
      await player.finish();
      before?.();
      reply = await act(action);
    } catch (error) {
      locked = false;
      if (gone) return;
      if (isStale(error)) onLost();
      else sync();
      report(error);
      return;
    }
    if (gone) return;
    const over_ = !reply.run.battle;
    // 出牌时动作一回来就能接着打下一张，动画接着放；敌人回合要看完。
    locked = over_ || action.type === 'end_turn';
    paintEnd();
    await player.run(reply.events);
    if (gone) return;
    if (over_) {
      onDone(reply);
      return;
    }
    if (game.step !== reply.step) return;
    locked = false;
    sync();
  }

  function tryPlay(uid, target) {
    if (locked) return;
    const card = battle()?.hand.find((item) => item.uid === uid);
    if (!card) return;
    if (!card.playable) {
      toast(card.reason);
      return;
    }
    if (card.picks > 0) {
      startPick(card, target);
      return;
    }
    commit(card, target);
  }

  function commit(card, target, picks = []) {
    over(null);
    send({ type: 'play', uid: card.uid, target: target || undefined, picks }, {
      before() {
        sound.play('place');
        throwCard(card.uid, target);
        me.energy = Math.max(0, me.energy - (card.cost || 0));
        paintEnergy();
      },
    });
  }

  /* ---------- 要另外选手牌的牌 ---------- */

  function startPick(card, target) {
    hand.focus(null);
    picking = { card, target, uid: card.uid, chosen: [], release: pushBack(() => stopPick()) };
    hand.pick(picking);
    hint(`选 ${card.picks} 张${card.pick.mode === 'exhaust' ? '消耗' : '弃掉'}`);
  }
  function stopPick() {
    if (!picking) return;
    picking.release();
    picking = null;
    hand.pick(null);
    hint('');
  }
  function choose(uid) {
    const { card, target, chosen } = picking;
    if (uid === card.uid) {
      stopPick();
      return;
    }
    sound.play('tap');
    picking.chosen = chosen.includes(uid) ? chosen.filter((other) => other !== uid) : [...chosen, uid];
    hand.pick(picking);
    if (picking.chosen.length < card.picks) return;
    const picks = picking.chosen;
    stopPick();
    commit(card, target, picks);
  }
  function hint(text) {
    const node = $('.ex-hint');
    node.hidden = !text;
    node.textContent = text;
  }

  function endTurn() {
    if (locked) return;
    stopPick();
    hand.focus(null);
    sound.play('flip');
    send({ type: 'end_turn' }, { before: () => board.foeTurn(true) });
  }

  /* ---------- 点击和键盘 ---------- */

  async function explain(node) {
    const id = node.dataset.status;
    const foe = foes.get(node.closest('[data-foe]')?.dataset.foe);
    if (id === 'aura') {
      showTip(node, battle().auras.map((aura) => ({ title: aura.name, text: aura.text })));
      return;
    }
    if (id === 'passive') {
      showTip(node, [{ title: foe.state.passive.name, text: foe.state.passive.text }]);
      return;
    }
    const { statuses } = await getGuide();
    const { text } = statuses.find((item) => item.id === id);
    const cap = foe ? battle().enemies.find((item) => item.uid === foe.uid).bind_cap : battle().me.bind_cap;
    showTip(node, [{ title: `${statusName(id)} ${node.dataset.n}${id === 'bind' ? ` / ${cap}` : ''}`, text, icon: icon(id) }]);
  }

  function click(event) {
    const status = event.target.closest('[data-status]');
    const foe = foes.get(event.target.closest('[data-foe]')?.dataset.foe);
    const card = hand.focused === null ? null : battle()?.hand.find((item) => item.uid === hand.focused);
    if (card && event.target.closest('.ex-foes')) {
      const target = card.target ? foeAt(event.clientX, event.clientY) : null;
      if (target || (!card.target && foe)) tryPlay(card.uid, target);
      else hand.focus(null);
    } else if (status && battle()) explain(status).catch((error) => toast(error.message, 'bad'));
    else if (foe && foe.state.hp > 0) showTip(foe.el.querySelector('.ex-intent'), foeLines(foe));
    else if (event.target.closest('[data-end]')) endTurn();
    else if (event.target.closest('[data-pile]') && battle()) {
      const name = event.target.closest('[data-pile]').dataset.pile;
      showCards(name === 'draw' ? '抽牌堆' : '弃牌堆', battle()[name].cards);
    } else if (!event.target.closest('.ex-hand, .ex-focus')) {
      hand.focus(null);
      stopPick();
    }
  }

  /** 数字键选牌、再按一次或回车打出，左右换目标，E 结束回合。 */
  function key(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || document.querySelector('.pl-scrim') || !battle()) return;
    const digit = event.key >= '0' && event.key <= '9' ? (Number(event.key) + 9) % 10 : -1;
    const uid = hand.order()[digit];
    const card = battle().hand.find((item) => item.uid === hand.focused);
    const line = alive().map((foe) => foe.uid);
    if (picking && uid !== undefined) choose(uid);
    else if (uid !== undefined && uid !== hand.focused) hand.focus(uid);
    else if ((uid !== undefined || event.key === 'Enter') && card) tryPlay(card.uid, card.target ? hot || line[0] : null);
    else if (['ArrowLeft', 'ArrowRight'].includes(event.key) && card?.target) {
      over(line[(line.indexOf(hot) + (event.key === 'ArrowRight' ? 1 : -1) + line.length) % line.length]);
    } else if (event.key.toLowerCase() === 'e') endTurn();
    else if (event.key === 'Escape' && (card || picking)) {
      hand.focus(null);
      stopPick();
    } else return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  const idle = setInterval(() => {
    const line = alive();
    if (!locked && !document.hidden && line.length) line[Math.floor(Math.random() * line.length)].flicker();
  }, 3600);
  root.onclick = click;
  window.addEventListener('keydown', key, true);

  return {
    async open(events) {
      const height = Math.round($('.ex-foes').clientHeight * Math.min(3, devicePixelRatio) * (first.enemies.length > 2 ? 0.75 : 1));
      for (const data of first.enemies) {
        const foe = createFoe(data, height);
        foes.set(data.uid, foe);
        $('.ex-foes').append(foe.el);
      }
      if (events.length) {
        const all = first.draw.count + first.discard.count + first.hand.length;
        Object.assign(me, { hp: first.me.hp, max: first.me.max_hp, block: first.me.block, energy: first.energy, draw: all, discard: 0 });
        paintMe();
        paintEnergy();
        paintPiles();
        locked = true;
        await player.run(events);
        locked = false;
      }
      sync();
      if (!gone && game.run.stats.battles === 0 && first.turn === 1) coach(root);
    },
    finish: () => player.finish(),
    close() {
      gone = true;
      clearInterval(idle);
      window.removeEventListener('keydown', key, true);
      hand.destroy();
      stopPick();
      closeTip();
      player.finish();
      root.hidden = true;
      root.replaceChildren();
    },
  };
}

export function closeBattle() {
  scene?.close();
  scene = null;
}

export function openBattle(events, callbacks) {
  closeBattle();
  scene = createScene(callbacks);
  return scene.open(events);
}

/** 退回主站时把正在放的动画收尾，回来看到的就是最后的局面。 */
export const settleBattle = () => scene?.finish();
