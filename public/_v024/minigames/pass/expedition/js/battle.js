// 战斗画面的总控：搭出场面、接手牌和点击、把动作发出去、播事件，最后按服务器的局面校准。
import { sound, toast } from '../../play/shell.js?v=20261230-89';
import { figure } from './art.js?v=20261230-89';
import { createBoard } from './board.js?v=20261230-89';
import { cardElement } from './card.js?v=20261230-89';
import { createCast } from './cast.js?v=20261230-89';
import { coach } from './coach.js?v=20261230-89';
import { createExplain } from './explain.js?v=20261230-89';
import { pointOf } from './field.js?v=20261230-89';
import { barHtml, createFoe, foeLines } from './foe.js?v=20261230-89';
import { fly, forgetSpots, spotOf, useLayer } from './fx.js?v=20261230-89';
import { createGauges } from './gauges.js?v=20261230-89';
import { createHand } from './hand.js?v=20261230-89';
import { icon } from './icons.js?v=20261230-89';
import { fieldOf, fieldUrl } from './field-art.js?v=20261230-89';
import { idOf } from './ops.js?v=20261230-89';
import { createPicker } from './pick.js?v=20261230-89';
import { createPlayer } from './player.js?v=20261230-89';
import { act, game, isStale, report } from './store.js?v=20261230-89';
import { closeTip, showTip } from './tip.js?v=20261230-89';
import { showCards } from './views.js?v=20261230-89';

const root = document.querySelector('#battle');
const pileHtml = (name, label) => `<button class="ex-pile" type="button" data-pile="${name}" aria-label="${label}">${icon(name)}<b>0</b></button>`;

/** 按 HTML 里的先后叠放：背景、小人、贴着小人的数值、手牌、特效。 */
const FRAME = `
  <div class="ex-ground" aria-hidden="true"></div>
  <div class="ex-view">
    <div class="ex-halos" aria-hidden="true"></div>
    <canvas class="ex-units" aria-hidden="true"></canvas>
    <div class="ex-foes"></div>
    <div class="ex-mine"><div class="ex-vital">${barHtml()}</div><div class="ex-statuses"></div></div>
    <div class="ex-gauges"></div>
  </div>
  <p class="ex-turns" hidden></p>
  <p class="ex-peek" aria-hidden="true"></p>
  <div class="ex-hand"></div>
  <div class="ex-left"><span class="ex-energy" aria-label="费用"><b>0</b></span>${pileHtml('draw', '抽牌堆')}</div>
  <div class="ex-right"><button class="btn ex-end" type="button" data-end data-sfx="none"><b></b><small></small></button>${pileHtml('discard', '弃牌堆')}</div>
  <div class="ex-ask" hidden></div>
  <div class="ex-focus"></div>
  <svg class="ex-aim" aria-hidden="true"><path/><path/><path d="M-22 -13 6 0-22 13-14 0z"/></svg>
  <div class="ex-edge" aria-hidden="true"></div>
  <div class="ex-layer"></div>`;

let scene = null;

/** 搭一场战斗。onDone(返回) 在分出胜负、播完以后调用，onLost() 在进度对不上、要重画时调用。 */
function createScene({ onDone, onLost }) {
  root.className = 'ex-battle';
  root.innerHTML = FRAME;
  root.hidden = false;
  const $ = (selector) => root.querySelector(selector);
  useLayer($('.ex-layer'));

  const battle = () => game.run.battle;
  const first = battle();
  root.dataset.act = game.run.act;
  root.dataset.kind = first.kind;
  const field = fieldOf({ act: game.run.act, floor: game.run.map?.path?.length, foes: first.enemies.map((foe) => foe.id) });
  $('.ex-ground').style.backgroundImage = `url(${fieldUrl(field)})`;
  const cast = createCast({ view: $('.ex-view'), canvas: $('.ex-units'), squad: game.run.squad, foes: first.enemies });

  const foes = new Map();
  const me = { status: new Map() };
  const piles = { draw: $('[data-pile="draw"]'), discard: $('[data-pile="discard"]') };
  let locked = false;
  let gone = false;
  let hot = null;

  const alive = () => [...foes.values()].filter((foe) => foe.state.hp > 0);
  const alone = () => (alive().length === 1 ? alive()[0].uid : null);

  const foeAt = (x, y) => cast.foeAt(x, y, alive().map((foe) => foe.uid));

  const gauges = createGauges({ root: $('.ex-gauges'), cast, squad: game.run.squad });
  const board = createBoard({
    root, cast, me, foes, piles, battle, gauges,
    launch: (uid, target, auto) => (hand.has(uid) || auto) && throwCard(uid, target),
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
    // 放大的牌会挡住脚下的血条，这时把自己的生命和护盾写到上面。
    $('.ex-peek').innerHTML = card ? `${icon('heart')}<b>${me.hp}</b>${me.block ? `${icon('block')}<b>${me.block}</b>` : ''}` : '';
  }

  function over(uid) {
    if (uid === hot) return;
    hot = uid;
    for (const foe of foes.values()) {
      foe.el.classList.toggle('is-hot', foe.uid === uid);
      cast.mark(foe.uid, foe.uid === uid);
    }
  }

  const hand = createHand({
    root: $('.ex-hand'), focusBox: $('.ex-focus'), aim: $('.ex-aim'),
    on: { focus: guess, play: tryPlay, choose: (uid) => picker.card(uid), over, foeAt, alone,
      edge: () => Math.min(...alive().map((foe) => foe.at().x - cast.spotOf(foe.uid).tag / 2)),
    },
  });
  board.hand = hand;
  const player = createPlayer(board);
  const picker = createPicker({
    box: $('.ex-ask'), hand, send: (action) => send(action),
    where: (id) => [id, idOf(id)].filter((one) => cast.has(one)).map((one) => cast.chest(one))[0] || null,
    label(next) {
      me.asking = next;
      paintEnd();
    },
  });

  /** 牌飞向目标。不在手里的（弃掉以后自己打出来的）从弃牌堆起飞。 */
  function throwCard(uid, target) {
    const held = hand.has(uid);
    const from = held ? hand.spot() : spotOf(piles.discard);
    const card = held ? hand.remove(uid) : board.find(uid);
    if (!card) return;
    const el = cardElement(card);
    const foe = target && foes.get(target);
    const start = from || { ...spotOf($('.ex-hand')), width: 120, height: 168 };
    const line = alive();
    const to = foe || card.kind === 'attack' ? (foe || line[Math.floor(line.length / 2)])?.at() : null;
    fly(el, start, to || cast.team(), { ms: 190, scale: 0.3, spin: 8 });
  }

  /** 台上的东西跟着站位走：血条贴脚下，意图贴头顶。 */
  function place(plan) {
    board.place(plan);
    const standing = alive();
    for (const foe of foes.values()) foe.place(cast.spotOf(foe.uid), cast.chest(foe.uid).height);
    $('.ex-halos').innerHTML = standing.map((foe) => {
      const { x, y } = cast.spotOf(foe.uid);
      return `<i style="left:${x}px;top:${y}px;--body:${Math.round(cast.chest(foe.uid).height)}px"></i>`;
    }).join('');
    gauges.place();
    root.style.setProperty('--floor', `${plan.floor}px`);
    root.style.setProperty('--hand', `${plan.hand}px`);
    root.classList.toggle('is-roomy', plan.roomy);
  }
  cast.onLayout = place;

  /* ---------- 发动作 ---------- */

  function addFoe(data) {
    const foe = createFoe(data, cast);
    foes.set(data.uid, foe);
    $('.ex-foes').append(foe.el);
    if (!cast.has(data.uid) && data.hp > 0) cast.enter(data);
    return foe;
  }

  /** 有回合数限制的作战，把还剩几回合写在顶上。 */
  function paintRule({ turns, turn, label }) {
    const node = $('.ex-turns');
    node.hidden = !turns;
    node.innerHTML = turns ? `${label ? `<small>${label}</small>` : ''}还有 <b>${Math.max(0, turns - turn + 1)}</b> 回合` : '';
  }

  /** 按服务器的局面校准全部数字和手牌。 */
  function sync() {
    const now = battle();
    if (!now || gone) return;
    Object.assign(me, {
      hp: now.me.hp, max: now.me.max_hp, block: now.me.block, energy: now.energy, draw: now.draw.count, discard: now.discard.count,
      status: new Map(now.me.statuses.map(({ id, n }) => [id, n])),
    });
    cast.summons(now.allies);
    gauges.sync(now, now.auras);
    const wings = now.gauges.findLast(({ lifts }) => lifts);
    const snow = now.gauges.findLast(({ id }) => id === 'snow');
    root.style.setProperty('--snow', snow ? Math.min(1, snow.n / 8) : 0);
    for (const data of now.enemies) {
      const foe = foes.get(data.uid) || addFoe(data);
      Object.assign(foe.state, {
        hp: data.hp, max: data.max_hp, block: data.block, phase: data.phase, passive: data.passive, bombs: data.bombs,
        lift: wings?.lifts[data.uid] ? { n: wings.lifts[data.uid], able: wings.n >= wings.lifts[data.uid] } : null,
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
    paintRule(now);
    picker.sync(now.ask);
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
    if (battle().ask) {
      catchUp();
      return;
    }
    if (!card.playable) {
      toast(card.reason);
      return;
    }
    commit(card, target);
  }

  function commit(card, target) {
    over(null);
    send({ type: 'play', uid: card.uid, target: target || undefined }, {
      before() {
        sound.play('place');
        throwCard(card.uid, target);
        me.energy = card.cost < 0 ? 0 : Math.max(0, me.energy - (card.cost_now || 0));
        paintEnergy();
      },
    });
  }

  /** 规则在等着选牌、画面还没播到那儿：先播完，把选牌打开。 */
  async function catchUp() {
    await player.finish();
    if (!gone && !picker.open) sync();
  }

  function endTurn() {
    if (locked) return;
    if (battle()?.ask) {
      catchUp();
      return;
    }
    hand.focus(null);
    sound.play('flip');
    send({ type: 'end_turn' }, { before: () => board.foeTurn(true) });
  }

  /* ---------- 点击和键盘 ---------- */

  function click(event) {
    const status = event.target.closest('[data-status]');
    const foe = foes.get(event.target.closest('[data-foe]')?.dataset.foe);
    const card = hand.focused === null ? null : battle()?.hand.find((item) => item.uid === hand.focused);
    if (picker.open && event.target.closest('.ex-view')) {
      const { x, y } = pointOf(event);
      if (event.target.closest('[data-aura]')) {
        explain.mine(event.target);
        return;
      }
      if (picker.person(foe?.uid || foeAt(x, y), cast.mineAt(x, y))) return;
    }
    if (card && event.target.closest('.ex-view, .ex-ground')) {
      const { x, y } = pointOf(event);
      const target = card.target ? foeAt(x, y) : null;
      if (target || (!card.target && foe)) tryPlay(card.uid, target);
      else hand.focus(null);
    } else if (status && battle()) explain.status(status).catch((error) => toast(error.message, 'bad'));
    else if (foe && foe.state.hp > 0) showTip(foe.el, foeLines(foe), foe.el.querySelector('.ex-intent'));
    else if (event.target.closest('[data-end]')) {
      if (picker.open) picker.confirm();
      else endTurn();
    } else if (!card && explain.mine(event.target)) hand.focus(null);
    else if (event.target.closest('[data-pile]') && battle()) {
      const name = event.target.closest('[data-pile]').dataset.pile;
      showCards(name === 'draw' ? '抽牌堆' : '弃牌堆', battle()[name].cards);
    } else if (!event.target.closest('.ex-hand, .ex-focus')) {
      hand.focus(null);
    }
  }

  /** 数字键选牌、再按一次或回车打出，左右换目标，E 结束回合。 */
  function key(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || document.querySelector('.pl-scrim') || !battle()) return;
    const digit = event.key >= '0' && event.key <= '9' ? (Number(event.key) + 9) % 10 : -1;
    const uid = hand.order()[digit];
    const card = battle().hand.find((item) => item.uid === hand.focused);
    const line = alive().map((foe) => foe.uid);
    if (picker.open) {
      if (uid !== undefined) picker.card(uid);
      else if (event.key === 'Enter') picker.confirm();
      else return;
    } else if (uid !== undefined && uid !== hand.focused) hand.focus(uid);
    else if ((uid !== undefined || event.key === 'Enter') && card) tryPlay(card.uid, card.target ? hot || line[0] : null);
    else if (['ArrowLeft', 'ArrowRight'].includes(event.key) && card?.target) {
      over(line[(line.indexOf(hot) + (event.key === 'ArrowRight' ? 1 : -1) + line.length) % line.length]);
    } else if (event.key.toLowerCase() === 'e') endTurn();
    else if (event.key === 'Escape' && card) hand.focus(null);
    else return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  const explain = createExplain({ battle, foes, gauges });
  root.onclick = click;
  window.addEventListener('keydown', key, true);

  return {
    async open(events) {
      for (const data of first.enemies) addFoe(data);
      gauges.sync(first, events.length ? [] : first.auras);
      for (const { key } of game.run.squad) new Image().src = figure(key);
      cast.summons(first.allies);
      place(cast.plan);
      for (const { unit } of cast.all()) unit.ready.then(() => !gone && place(cast.plan));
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
      window.removeEventListener('keydown', key, true);
      hand.destroy();
      closeTip();
      player.stop();
      cast.destroy();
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
