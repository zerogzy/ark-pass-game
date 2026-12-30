// 作战舞台上的小人：一个画布画全场。接口说明在文件末尾导出的 createUnits。
import { createActor } from './actor.js?v=20261230-87';
import { ghostModel } from './ghost.js?v=20261230-87';
import { loadModel } from './model.js?v=20261230-87';
import { createMesh, createPainter } from './paint.js?v=20261230-87';
import { drawPlain } from './plain.js?v=20261230-87';

const MEDIA = new URL('../../../media/units/', import.meta.url).href;
/** 骨架单位换成像素：普通干员约 400 个单位，画成 170 像素高。 */
const UNIT = 0.425;
const FADE = 180;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const models = new Map();
/** 同一个小人只下载一次；失败的给替身，下次再要时重新试。 */
function modelOf(id) {
  if (!models.has(id)) {
    models.set(id, loadModel(`${MEDIA}${id}.bin?v=20261230-87`).catch(() => {
      models.delete(id);
      return ghostModel(id);
    }));
  }
  return models.get(id);
}

/** '#rrggbb' 或 [r, g, b]（0–1）。 */
function rgb(color) {
  if (Array.isArray(color)) return color;
  const value = parseInt(color.slice(1), 16);
  return [value >> 16 & 255, value >> 8 & 255, value & 255].map((one) => one / 255);
}
const ease = (t) => 1 - (1 - t) ** 3;

export function createUnits(canvas, { still = reduced.matches, shadow = true, maxRatio = 3 } = {}) {
  const units = new Set();
  const textures = new Map();
  const mesh = createMesh();
  let painter = createPainter(canvas);
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let paused = false;
  let gone = false;
  let dirty = true;

  function resize() {
    // clientWidth 不受外层旋转影响，横屏舞台转了 90 度也对。
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(maxRatio, window.devicePixelRatio || 1);
    const [wide, high] = [Math.max(1, Math.round(width * ratio)), Math.max(1, Math.round(height * ratio))];
    if (canvas.width === wide && canvas.height === high) return;
    canvas.width = wide;
    canvas.height = high;
    dirty = true;
    // 改尺寸会清空画布，当场补画，免得闪一下。
    if (!gone && !document.hidden) paint();
  }

  /** 解码放在后台线程，装进显存时不卡动画。 */
  async function textureOf(model) {
    if (!painter) return null;
    if (!textures.has(model)) {
      textures.set(model, (async () => {
        const picture = model.ghost ? model.picture : await createImageBitmap(model.picture);
        if (gone || painter.lost()) return null;
        const texture = painter.texture(picture);
        picture.close?.();
        return texture;
      })().catch(() => null));
    }
    return textures.get(model);
  }

  async function dress(unit) {
    let model = await modelOf(unit.id);
    let texture = await textureOf(model);
    if (!texture && painter && !gone && !painter.lost()) {
      model = await ghostModel(unit.id);
      texture = await textureOf(model);
    }
    if (gone || !units.has(unit)) return;
    unit.texture = texture;
    unit.born = performance.now();
    unit.actor.ready(model, unit.entering);
    wake();
  }

  function paint() {
    dirty = false;
    const now = performance.now();
    const list = [...units].filter((unit) => unit.actor.model).sort((a, b) => (a.z ?? a.y) - (b.z ?? b.y));
    if (!painter) {
      drawPlain(canvas, list, { width, height, unit: UNIT });
      return;
    }
    if (painter.lost()) return;
    mesh.vertices = 0;
    mesh.indices = 0;
    const strips = [];
    for (const unit of shadow ? list : []) {
      const { box } = unit.actor;
      const size = Math.min(box[2] - box[0], (box[3] - box[1]) * 0.8) * UNIT * unit.scale * 0.92;
      const first = mesh.indices;
      const count = mesh.quad(unit.x - size / 2, unit.y - size * 0.13, size, size * 0.26);
      strips.push({ texture: painter.shadow(), first, count, alpha: visible(unit, now) * (unit.actor.dead ? 0.6 : 1) });
    }
    for (const unit of list) {
      if (!unit.texture) continue;
      const alpha = visible(unit, now);
      if (alpha <= 0) continue;
      const size = UNIT * unit.scale;
      const first = mesh.indices;
      const place = { x: unit.x, y: unit.y, sx: unit.flip ? -size : size, sy: size };
      const count = unit.actor.pose.write(unit.actor.seconds, mesh, place);
      if (!count) continue;
      const strip = { texture: unit.texture, first, count, alpha, flash: glowOf(unit, now), tint: unit.dye };
      if (alpha < 1) {
        strip.ghost = mesh.indices;
        mesh.quad(0, 0, width, height, 0xffffffff, true);
      }
      strips.push(strip);
    }
    painter.draw(mesh, strips, width, height);
  }

  /** 刚加载好的淡进来，不突然蹦出来。 */
  const visible = (unit, now) => unit.alpha * (still ? 1 : Math.min(1, (now - unit.born) / FADE));

  function glowOf(unit, now) {
    const { glow } = unit;
    if (!glow) return undefined;
    const left = 1 - (now - glow.from) / glow.ms;
    if (left <= 0) {
      unit.glow = null;
      return undefined;
    }
    return [...glow.color, glow.strength * left];
  }

  function slide(unit, now) {
    const { path } = unit;
    if (!path) return false;
    const t = Math.min(1, (now - path.from) / path.ms);
    for (const [key, [a, b]] of Object.entries(path.keys)) unit[key] = a + (b - a) * ease(t);
    if (t === 1) {
      unit.path = null;
      path.done(true);
    }
    return true;
  }

  function tick(now) {
    frame = 0;
    // 掉帧或刚切回来时最多补 0.1 秒，动作不会跳过去一大截。
    const seconds = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    let moving = dirty;
    for (const unit of [...units]) {
      if (slide(unit, now)) moving = true;
      if (unit.actor.pass(seconds) || unit.glow || now - unit.born < FADE * 2) moving = true;
    }
    if (moving) paint();
    wake();
  }

  function wake() {
    if (frame || gone || paused || document.hidden || !units.size) return;
    frame = requestAnimationFrame(tick);
  }

  function rest() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function onVisible() {
    if (document.hidden) rest();
    else {
      last = performance.now();
      dirty = true;
      wake();
    }
  }

  /** 手机切后台久了显存会被收走：先记住，恢复时重新建着色器、重新传贴图。 */
  function onLost(event) {
    event.preventDefault();
    textures.clear();
    for (const unit of units) unit.texture = null;
  }
  async function onRestored() {
    painter.build();
    await Promise.all([...units].filter((unit) => unit.actor.model).map(async (unit) => {
      unit.texture = await textureOf(unit.actor.model);
    }));
    dirty = true;
    wake();
  }

  const watcher = new ResizeObserver(resize);
  watcher.observe(canvas);
  document.addEventListener('visibilitychange', onVisible);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);
  resize();

  const boxOf = (unit) => {
    const [left, bottom, right, top] = unit.actor.box;
    const size = UNIT * unit.scale;
    const x = unit.flip ? -right : left;
    return { x: unit.x + x * size, y: unit.y - top * size, width: (right - left) * size, height: (top - Math.min(0, bottom)) * size };
  };

  return {
    canvas,
    resize,
    async load(ids) {
      await Promise.all(ids.map(async (id) => textureOf(await modelOf(id))));
    },
    add(id, { x = 0, y = 0, scale = 1, flip = false, z, alpha = 1, enter = false } = {}) {
      const unit = { id, x, y, scale, flip, z, alpha, entering: enter, born: 0, texture: null, glow: null, dye: undefined, path: null };
      unit.actor = createActor(still);
      Object.defineProperty(unit, 'dead', { get: () => unit.actor.dead });
      units.add(unit);
      unit.ready = dress(unit);
      if (!frame) last = performance.now();
      wake();
      return unit;
    },
    play: (unit, name, options) => (units.has(unit) ? unit.actor.play(name, options) : Promise.resolve(false)),
    stance: (unit, number) => (units.has(unit) ? unit.actor.stance(number) : Promise.resolve(false)),
    set(unit, values) {
      Object.assign(unit, values);
      dirty = true;
    },
    glide(unit, to, ms = 200) {
      unit.path?.done(false);
      unit.path = null;
      if (!units.has(unit)) return Promise.resolve(false);
      if (still || ms <= 0) {
        this.set(unit, to);
        return Promise.resolve(true);
      }
      const keys = Object.fromEntries(Object.entries(to).map(([key, value]) => [key, [unit[key], value]]));
      return new Promise((done) => {
        unit.path = { keys, ms, from: performance.now(), done };
      });
    },
    flash(unit, { color = '#ffffff', ms = 160, strength = 0.8 } = {}) {
      unit.glow = { color: rgb(color), ms, strength, from: performance.now() };
    },
    tint(unit, color, amount = 0.6) {
      unit.dye = color ? [...rgb(color), amount] : undefined;
      dirty = true;
    },
    async remove(unit, { ms = 0 } = {}) {
      if (ms) await this.glide(unit, { alpha: 0 }, ms);
      unit.path?.done(false);
      unit.path = null;
      units.delete(unit);
      unit.actor.leave();
      dirty = true;
      if (!units.size && !gone) paint();
    },
    head(unit) {
      const { y } = boxOf(unit);
      return { x: unit.x, y };
    },
    feet: (unit) => ({ x: unit.x, y: unit.y }),
    box: boxOf,
    at(x, y) {
      const hit = [...units].filter((unit) => {
        const box = boxOf(unit);
        return x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height;
      });
      // 武器会伸到别人身上，外框常常重叠：取身子离得最近的那个。
      return hit.sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0] || null;
    },
    info: (unit, name) => unit.actor.info(name),
    pause() {
      paused = true;
      rest();
    },
    resume() {
      if (!paused) return;
      paused = false;
      last = performance.now();
      wake();
    },
    destroy() {
      if (gone) return;
      gone = true;
      rest();
      watcher.disconnect();
      document.removeEventListener('visibilitychange', onVisible);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      for (const unit of units) {
        unit.path?.done(false);
        unit.actor.leave();
      }
      units.clear();
      for (const one of textures.values()) one.then((texture) => texture && painter?.drop(texture));
      textures.clear();
      painter?.destroy();
      painter = null;
    },
  };
}
