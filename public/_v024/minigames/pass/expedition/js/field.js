// 局内的横屏场地。竖着拿的触屏把整个页面转 90 度铺满，手机真转过来就正常显示；窗口太窄的电脑按比例缩小。
// 局内所有长度都按 rem 写，1rem 是设计稿（844×390 的横屏手机）上的 100 像素，这里按场地大小换算。
// 转过来以后浏览器给的坐标还是屏幕上的，量位置、读手指一律走 boxOf 和 pointOf，得到的是场地里的坐标。
import { host } from '../../play/host.js?v=20261230-87';

const DESIGN = { width: 844, height: 390 };
/** 场地最方也就这个比例，再高就上下留空。 */
const SQUAREST = 1.25;
/** 场地高过这么多 rem，就有地方把牌摆大。 */
const ROOMY = 4.6;
/** 屏幕大了不按比例一路放大，字会大得发笨。 */
const GROWTH = 0.72;

/** 按窗口大小排出场地：转不转、多大、放在哪、1rem 是多少像素。 */
export function planField({ width, height, touch }) {
  const turned = touch && height > width;
  const [w, full] = turned ? [height, width] : [width, height];
  const h = turned ? full : Math.min(full, Math.round(w / SQUAREST));
  const ratio = Math.min(w / DESIGN.width, h / DESIGN.height);
  const unit = ratio > 1 ? 1 + (ratio - 1) * GROWTH : ratio;
  return { turned, width: w, height: h, top: turned ? 0 : Math.round((full - h) / 2), screen: width, rem: Math.round(unit * 1000) / 10 };
}

/** 屏幕上的一点在场地里是哪里。 */
export const pointIn = (plan, x, y) => (plan.turned ? { x: y, y: plan.screen - x } : { x, y: y - plan.top });

/** 屏幕上的一块矩形在场地里是哪一块；x、y 是中心。 */
export function boxIn(plan, { left, top, width, height }) {
  const corner = plan.turned ? { x: top, y: plan.screen - left - width } : pointIn(plan, left, top);
  const [w, h] = plan.turned ? [height, width] : [width, height];
  return { left: corner.x, top: corner.y, right: corner.x + w, bottom: corner.y + h, width: w, height: h, x: corner.x + w / 2, y: corner.y + h / 2 };
}

/** 刘海和手势条在场地的哪一边：转过来以后屏幕顶边是场地的左边。 */
export const edgesIn = (plan, { top, right, bottom, left }) => (
  plan.turned ? { top: right, right: bottom, bottom: left, left: top } : { top, right, bottom, left });

const SIDES = ['top', 'right', 'bottom', 'left'];
const NO_EDGES = Object.fromEntries(SIDES.map((side) => [side, `env(safe-area-inset-${side}, 0px)`]));
const flat = { turned: false, width: 0, height: 0, top: 0, screen: 0, rem: 100 };
const watchers = new Set();
let plan = flat;
let on = false;

/** 现在的场地，只读。 */
export const field = {
  get width() {
    return on ? plan.width : innerWidth;
  },
  get height() {
    return on ? plan.height : innerHeight;
  },
  /** 设计稿上的一个像素现在是多少。 */
  get unit() {
    return plan.rem / 100;
  },
  get turned() {
    return plan.turned;
  },
};
export const pointOf = (event) => pointIn(plan, event.clientX, event.clientY);
export const boxOf = (el) => boxIn(plan, el.getBoundingClientRect());

/** 场地大小变了时执行，返回取消函数。 */
export function onField(run) {
  watchers.add(run);
  return () => watchers.delete(run);
}

function apply() {
  const { style } = document.body;
  const root = document.documentElement;
  plan = on ? planField({ width: innerWidth, height: innerHeight, touch: matchMedia('(pointer: coarse)').matches }) : flat;
  root.style.fontSize = `${plan.rem}px`;
  document.body.classList.toggle('is-turned', plan.turned);
  if (!on) {
    for (const name of ['inset', 'width', 'height', 'transform', 'transform-origin']) style.removeProperty(name);
    return;
  }
  Object.assign(style, {
    inset: '0 auto auto 0',
    width: `${plan.width}px`,
    height: `${plan.height}px`,
    transformOrigin: '0 0',
    // 不转也写上：弹层、提示才会跟着场地走，而不是跟着窗口走。
    transform: plan.turned ? `translateX(${plan.screen}px) rotate(90deg)` : `translate(0px, ${plan.top}px)`,
  });
  const edges = edgesIn(plan, host?.edges() || NO_EDGES);
  for (const side of SIDES) style.setProperty(`--field-${side}`, edges[side]);
  document.body.classList.toggle('is-tall-field', plan.height / plan.rem > ROOMY);
  for (const run of watchers) run();
}

/** 能锁方向的环境（全屏、装到桌面的）顺手锁成横的；锁不了就靠自己转，不用告诉玩家。 */
function lock() {
  try {
    screen.orientation.lock('landscape').catch(() => undefined);
  } catch { /* 没有这个接口 */ }
}
function unlock() {
  try {
    screen.orientation.unlock();
  } catch { /* 没有这个接口 */ }
}

/** 进出横屏。 */
export function setField(next) {
  if (next === on) return;
  on = next;
  if (on) lock();
  else unlock();
  apply();
}

if (globalThis.window) window.addEventListener('resize', () => on && apply());
