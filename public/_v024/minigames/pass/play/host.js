// 和主站的对接：平时嵌在主站里（主站的 play-frame.js），直接打开网址也能用。这里管显示和隐藏、返回键、刘海边距。
function findHost() {
  try {
    return window.parent === window ? null : window.parent.arkPlayHost || null;
  } catch {
    return null; // 被别的网站嵌进去了，当成单独打开的
  }
}

/** 主站给的对接口，单独打开时是 null。 */
export const host = findHost();
const layers = [];
const showing = new Set();
const hiding = new Set();
let awake = !host || host.isOpen();

/** 现在是不是显示着。提前载好还没点开、或者退回主站之后都不是。 */
export const isAwake = () => awake;

/** 每次显示出来时执行；已经显示着的话马上执行一次。返回取消函数。 */
export function onShow(run) {
  showing.add(run);
  if (awake) run();
  return () => showing.delete(run);
}

/** 退回主站时执行。返回取消函数。 */
export function onHide(run) {
  hiding.add(run);
  return () => hiding.delete(run);
}

function wake(on) {
  awake = on;
  for (const run of on ? showing : hiding) run();
}

/**
 * 登记一级可以退的东西（二级页、展开的面板），返回键按后进先出一级级退。
 * close() 负责收起来；返回 false 表示这次先不退（比如弹出了确认），这一级留着。
 * 自己收起来时调用返回的函数把登记撤掉。
 */
export function pushBack(close) {
  const layer = { close };
  layers.push(layer);
  return () => {
    const index = layers.indexOf(layer);
    if (index >= 0) layers.splice(index, 1);
  };
}

/** 还能在玩法里退几级。 */
export const backDepth = () => layers.length;

let leaveWith = () => undefined;

/** 回主站，把最新的缘元带回去。 */
export function leave() {
  if (host) host.leave(leaveWith());
  else location.href = '../';
}

/** 退一级，没有可退的就回主站。 */
export function back() {
  const layer = layers.at(-1);
  if (!layer) {
    leave();
    return true;
  }
  if (layer.close() !== false) {
    const index = layers.indexOf(layer);
    if (index >= 0) layers.splice(index, 1);
  }
  return true;
}

/** 单独打开时，浏览器的返回键也按级退：垫一条历史记录，被退掉时先退本页的。 */
function catchBrowserBack() {
  let armed = false;
  const arm = () => {
    if (armed) return;
    armed = true;
    history.pushState({ ark: 1 }, '');
  };
  window.addEventListener('popstate', () => {
    armed = false;
    if (!layers.length) return;
    back();
    arm();
  });
  document.addEventListener('click', () => layers.length && arm());
}

/** 接上主站。balance() 给出最新的缘元，回主站时带回去。 */
export function connect(balance) {
  leaveWith = balance;
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && layers.length) back();
  });
  if (!host) {
    window.arkBack = back;
    catchBrowserBack();
    return;
  }
  const edges = host.edges();
  for (const side of ['top', 'bottom']) document.documentElement.style.setProperty(`--edge-${side}`, edges[side]);
  window.arkPlay = { awake: wake, back };
  host.ready();
}
