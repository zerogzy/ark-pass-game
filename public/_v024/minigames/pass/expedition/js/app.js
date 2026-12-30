// 残响远征的总控：大厅、图录、榜单三个分页，编队，和局内各个画面之间怎么走。
import { createTabs, icon as shellIcon, onHide, onShow, pushBack, run as guard, sound, toast } from '../../play/shell.js?v=20261230-89';
import { bandReward, showBands } from './band.js?v=20261230-89';
import { closeBattle, openBattle, settleBattle } from './battle.js?v=20261230-89';
import { setField } from './field.js?v=20261230-89';
import { banner, useLayer } from './fx.js?v=20261230-89';
import { bossOf, faceOf } from './art.js?v=20261230-89';
import { paintHud, setStep } from './hud.js?v=20261230-89';
import { showCodex, showRank } from './library.js?v=20261230-89';
import { showLobby } from './lobby.js?v=20261230-89';
import { ACT_NAMES, showMap } from './map.js?v=20261230-89';
import { clearMinis } from './minis.js?v=20261230-89';
import { showReward } from './offer.js?v=20261230-89';
import { showResult } from './result.js?v=20261230-89';
import { showRoom } from './rooms.js?v=20261230-89';
import { getRoster } from './roster.js?v=20261230-89';
import { showRules } from './rules.js?v=20261230-89';
import { showSquad } from './squad.js?v=20261230-89';
import { act, game, isStale, loadState, report } from './store.js?v=20261230-89';

const { body } = document;
const foot = document.querySelector('#go');
const layer = document.querySelector('#layer');
let tab = 'lobby';
/** 现在在哪：tab 分页、squad 编队、run 局内。 */
let place = 'tab';
let release = null;
let ready = false;

const setTab = createTabs(document.querySelector('#tabs'), openTab);
document.querySelector('#rules').innerHTML = shellIcon('book');
document.querySelector('#rules').addEventListener('click', showRules);

/** 换到另一个地方，顺手把上一处的返回登记和底部按钮收掉。 */
function enter(next, onBack) {
  release?.();
  release = onBack ? pushBack(onBack) : null;
  place = next;
  foot.hidden = true;
  foot.onclick = null;
  body.classList.toggle('ex-running', next === 'run');
  setField(next === 'run');
  body.classList.toggle('ex-deeper', next !== 'tab');
  if (next !== 'run') {
    closeBattle();
    body.classList.remove('ex-fighting');
    document.querySelector('#hud').hidden = true;
  }
}

function openTab(name) {
  if (name === tab && place === 'tab') return;
  enter('tab');
  tab = name;
  setTab(name);
  if (name === 'codex') showCodex();
  else if (name === 'rank') showRank();
  else showLobby(go);
}

function openLobby() {
  tab = '';
  openTab('lobby');
  getRoster({ fresh: true }).catch(() => undefined);
}

function go(where) {
  if (where === 'run') {
    enter('run', openLobby);
    showRun();
  } else {
    enter('squad', openLobby);
    showSquad(() => go('run')).catch((error) => toast(error.message, 'bad'));
  }
}

/* ---------- 局内 ---------- */

/** 按现在的局面换画面。events 是走到这里的那一步发生的事。 */
function showRun(events = []) {
  const { run } = game;
  if (!run) {
    openLobby();
    return;
  }
  foot.hidden = true;
  foot.onclick = null;
  clearMinis();
  const { screen } = run;
  body.classList.toggle('ex-fighting', screen === 'battle');
  if (screen !== 'battle') {
    closeBattle();
    useLayer(layer);
  }
  if (screen === 'over') {
    document.querySelector('#hud').hidden = true;
    showResult({ again, home: afterResult });
    return;
  }
  paintHud();
  if (screen === 'map') showMap(arrive);
  else if (screen === 'band') showBands(step);
  else if (screen === 'reward') showReward(step);
  else if (screen === 'battle') openBattle(events, { onDone: ({ events: list }) => showRun(list), onLost: () => showRun() });
  else showRoom(step);
  if (screen !== 'battle') for (const event of events) if (event.type === 'band_reward') bandReward(event);
  const level = events.find((event) => event.type === 'act');
  if (level) {
    banner({ stamp: '往下走', title: ACT_NAMES[level.n - 1], art: faceOf(bossOf(run)), cls: 'is-boss' }, 1500);
  }
}

/** 走到一个节点以后，或者没走成。 */
function arrive(reply, error) {
  if (place !== 'run') return;
  if (error) {
    report(error);
    if (isStale(error)) showRun();
    return;
  }
  showRun(reply.events);
}

/** 战利品、行商、休整、际遇里的一步。画面没换就原地更新。 */
async function step(action, sfx) {
  const { screen } = game.run;
  const reply = await guard(null, async () => {
    try {
      return await act(action);
    } catch (error) {
      if (!isStale(error)) throw error;
      if (place === 'run') showRun();
      report(error);
      return null;
    }
  });
  if (!reply || place !== 'run') return;
  if (sfx) sound.play(sfx);
  if (action.type === 'install') {
    toast('装好了');
    paintHud();
    return;
  }
  if (reply.run.screen === screen && !['reward', 'over'].includes(screen)) {
    paintHud();
    showRoom(step, { fresh: false, events: reply.events });
    return;
  }
  showRun(reply.events);
}

/** 结算看完以后这一局就没了，回大厅前先把总览换新。 */
async function afterResult() {
  game.run = null;
  await loadState().catch(() => undefined);
  openLobby();
}
async function again() {
  await afterResult();
  go('squad');
}

setStep(step);

/** 图没取到就露出后备的线条图标，见 art.js 的 artImage。 */
document.addEventListener('error', ({ target }) => {
  if (!target.matches?.('img[data-art]')) return;
  target.parentElement?.classList.add('is-bare');
  target.remove();
}, true);

/* ---------- 进来和回来 ---------- */

onShow(async () => {
  const before = game.run && { id: game.run.run_id, step: game.step };
  if (ready && place === 'run' && game.run?.screen === 'over') return;
  try {
    await loadState();
  } catch (error) {
    if (error.status !== 401) failed(error);
    return;
  }
  const moved = before?.id !== game.run?.run_id || before?.step !== game.step;
  if (!ready) {
    ready = true;
    setTab('lobby');
    showLobby(go);
  } else if (place === 'run' && moved) showRun();
  else if (place === 'tab' && tab === 'lobby') {
    getRoster({ fresh: true }).catch(() => undefined);
    showLobby(go, { fresh: false });
  }
});
onHide(settleBattle);

function failed(error) {
  if (ready) return;
  const stage = document.querySelector('#stage');
  stage.innerHTML = `<div class="pl-empty">${shellIcon('route')}<b>${error.message}</b><button class="btn small" type="button">再试一次</button></div>`;
  stage.querySelector('.btn').onclick = () => location.reload();
}
