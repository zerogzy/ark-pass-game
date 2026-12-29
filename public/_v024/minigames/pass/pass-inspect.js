// 检视用的舞台：拖动旋转、点一下翻面、双指或滚轮放大。背景光在 pass-glow.js。
import { Stage, clamp, ease, makePass } from './pass-model.js?v=20261230-87';
import { LOW, ROOM } from './pass-traits.js?v=20261230-87';
import { makeGlow } from './pass-glow.js?v=20261230-87';
import { borrow } from './pass-pool.js?v=20261230-87';
import { sharpenFace } from './pass-print.js?v=20261230-87';
import { quality } from './quality.js?v=20261230-87';
import { foley } from './foley.js?v=20261230-87';

const ZOOM_MAX = 3.4;
/** 两帧隔得比这久算卡，连着卡就把画面降一档清晰度，每个 CSS 像素最低降到 PICTURE_MIN 个点。字不降。 */
const SLOW = 45;
const PICTURE_MIN = 0.75;
/** 连着这么多帧不卡就升回一档。 */
const CALM = 120;
const still = window.matchMedia('(prefers-reduced-motion: reduce)');

class Inspect extends Stage {
  constructor(stage, art, { color, onZoom, onReady, lost, fine }) {
    super(stage, lost, borrow());
    this.level = quality();
    this.held = true;
    this.art = art;
    this.onZoom = onZoom;
    this.pointers = new Map();
    this.angle = 0;
    this.goal = 0;
    this.pitch = this.tilt = 0;
    this.zoom = this.zoomGoal = 1;
    this.x = this.y = this.goalX = this.goalY = 0;
    this.swing = 0;
    this.lastDraw = 0;
    this.slow = this.calm = 0;
    this.best = this.scene.userData.detail;
    this.pass = makePass(art);
    this.scene.add(this.pass);
    this.glow = this.level.glow ? makeGlow(art, color) : null;
    if (this.glow) this.scene.add(this.glow.group);
    stage.onwheel = (event) => {
      event.preventDefault();
      this.setZoom(this.zoomGoal * Math.exp(-event.deltaY * 0.0016));
    };
    this.draw(performance.now(), 1);
    this.enter(onReady, fine);
  }

  /**
   * 准备好了才露面：先正对着不动，和垫在下面的卡面图重合，等 onReady 把垫图撤干净了再左右晃，不然垫图会从后面露出来，像拖着残影。
   * 卡背和 AI 放大过的立绘 fine 晃完再备，不耽误露面。
   */
  async enter(onReady, fine) {
    const { back } = this.pass.userData;
    back.visible = false;
    if (!await this.prime()) return;
    this.request();
    await onReady?.();
    this.held = false;
    if (this.disposed) return;
    foley.play('slide');
    await this.animate(1300, (t) => {
      this.angle = 0.62 * Math.sin(t * 2 * Math.PI) * (1 - t) * ease(t * 5);
    });
    // 等不及已经翻过去的，draw() 里就让它露面了。
    if (!this.disposed && !back.visible && await this.upload([back])) back.visible = true;
    const sharp = await fine;
    if (this.disposed || !sharp) return;
    sharpenFace(this.renderer, this.pass.userData.faces[0], sharp);
    this.request();
  }

  // ---------- 动作 ----------

  flip() {
    foley.play('flip');
    this.goal = Math.round(this.goal / Math.PI) * Math.PI + Math.PI;
    this.request();
  }

  /** 左右摆动看反光，返回现在是否开着。 */
  light() {
    this.lit = !this.lit;
    this.since = performance.now();
    this.request();
    return this.lit;
  }

  /** 凑近看磨损，先对准右上角；再按一次退回来。 */
  closeUp() {
    const near = this.zoomGoal < 1.2;
    this.setZoom(near ? 2.5 : 1);
    if (near) [this.goalX, this.goalY] = [-0.5, -1.15];
    return near;
  }

  setZoom(value) {
    const before = this.zoomGoal > 1.2;
    this.zoomGoal = clamp(value, 1, ZOOM_MAX);
    if (this.zoomGoal < 1.05) this.zoomGoal = 1;
    this.pan(0, 0);
    if (before !== this.zoomGoal > 1.2) this.onZoom(!before);
    this.request();
  }

  pan(dx, dy) {
    const room = 1 - 1 / this.zoomGoal;
    this.goalX = clamp(this.goalX + dx, -1.1 * room, 1.1 * room);
    this.goalY = clamp(this.goalY + dy, -2.1 * room, 2.1 * room);
  }

  // ---------- 指针 ----------

  down(event) {
    if (event.button !== 0 || this.pointers.size > 1 || this.held) return;
    foley.unlock();
    this.stage.setPointerCapture(event.pointerId);
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    this.moved = this.pointers.size > 1;
    this.spread = 0;
    this.speed = 0;
  }

  move(event) {
    const pointer = this.pointers.get(event.pointerId);
    if (!pointer) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (!this.moved && Math.hypot(dx, dy) < 6) return;
    this.moved = true;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (this.pointers.size > 1) {
      const [a, b] = this.pointers.values();
      const spread = Math.hypot(a.x - b.x, a.y - b.y);
      if (this.spread) this.setZoom((this.zoomGoal * spread) / this.spread);
      this.spread = spread;
    } else if (this.zoomGoal > 1.2) {
      const unit = (2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z) / this.stage.clientHeight;
      this.pan(dx * unit, -dy * unit);
    } else {
      this.speed = (dx * Math.PI) / clamp(this.stage.clientWidth * 0.62, 1, 280);
      this.goal += this.speed;
      this.angle = this.goal;
      this.tilt = clamp(this.tilt + dy * 0.005, -0.6, 0.6);
    }
    this.request();
  }

  up(event) {
    if (!this.pointers.delete(event.pointerId)) return;
    this.spread = 0;
    if (this.pointers.size) return;
    if (event.type === 'pointerup' && !this.moved) this.flip();
    else if (this.zoomGoal <= 1.2) {
      // 顺着甩的方向停到最近的一面。
      this.goal = Math.round((this.goal + clamp(this.speed * 9, -1.4, 1.4)) / Math.PI) * Math.PI;
      this.tilt = 0;
    }
    this.request();
  }

  // ---------- 绘制 ----------

  /** 一直有轻微摆动，没人碰的时候按画质档位限制帧数省电；拖动和入场时全速。 */
  render(now) {
    if (!this.motion && !this.pointers.size && now - this.lastDraw < this.level.frame - 4) {
      this.frame = 0;
      this.request();
      return;
    }
    if (this.level.adapt && !this.motion && this.lastDraw) this.pace(now - this.lastDraw);
    this.lastDraw = now;
    super.render(now);
  }

  /**
   * 显卡跟不上时只降画面的清晰度换流畅，不然拖动时特效像停住一样；字、星级和边框始终按屏幕的原生分辨率画。
   * 缓过来再升回去；升上去又卡，说明这台设备就到这里，以后不再升。只有画质选「自动」时才这样。
   */
  pace(gap) {
    const { userData } = this.scene;
    const slow = gap > SLOW;
    this.slow = slow ? this.slow + 1 : Math.max(0, this.slow - 1);
    this.calm = slow ? 0 : this.calm + 1;
    const least = PICTURE_MIN / this.ratio;
    if (this.slow >= 6 && userData.detail > least) {
      this.slow = 0;
      userData.detail = Math.max(least, userData.detail * 0.7);
      if (this.raised) this.best = userData.detail;
      this.raised = false;
    } else if (this.calm >= CALM && userData.detail < this.best) {
      this.calm = 0;
      userData.detail = Math.min(this.best, userData.detail / 0.7);
      this.raised = true;
    }
  }

  draw(now, damping) {
    const glide = (key, goal) => {
      this[key] += (goal - this[key]) * damping;
      if (Math.abs(goal - this[key]) < 0.0005) this[key] = goal;
    };
    if (!this.motion) glide('angle', this.goal);
    glide('pitch', this.tilt);
    glide('zoom', this.zoomGoal);
    glide('x', this.goalX);
    glide('y', this.goalY);
    // 系统关了动画效果时卡不自己摆动，但卡面特效照常流动。
    glide('swing', this.held || this.pointers.size || still.matches ? 0 : this.lit ? 0.5 : this.zoomGoal > 1.2 ? 0.05 : 0.15);
    const { pass } = this;
    const beat = this.lit ? Math.sin((now - this.since) / 620) : Math.sin(now / 1700);
    // 放大平移时跟着偏一点角度，划痕才会随位置闪动。
    pass.rotation.set(this.pitch + this.y * 0.07 + 0.03 * Math.sin(now / 2300) * Math.min(1, this.swing / 0.05), this.angle + this.swing * beat - this.x * 0.16, 0, 'YXZ');
    pass.position.set(this.x, this.y + LOW, 0);
    if (Math.cos(pass.rotation.y) < 0.2) pass.userData.back.visible = true;
    const time = now / 1000;
    this.glow?.tick(time);
    for (const face of pass.userData.faces) face.uniforms.time.value = time;
    this.camera.position.z = this.fit(...ROOM) / this.zoom;
    return true;
  }

  dispose() {
    if (this.disposed) return;
    this.stage.onwheel = null;
    this.glow?.dispose();
    super.dispose();
  }

  /** 拍一张正面照给分享用：摆正、不带手势，返回透明底的画布。 */
  snapshot(width, height) {
    const { pass, renderer, camera } = this;
    const { clientWidth, clientHeight } = this.stage;
    const { userData } = this.scene;
    const { detail } = userData;
    userData.detail = 1;
    pass.rotation.set(0.02, -0.2, 0, 'YXZ');
    pass.position.set(0, LOW, 0);
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    camera.position.z = this.fit(2.1, 4.35);
    renderer.render(this.scene, camera);
    const canvas = Object.assign(document.createElement('canvas'), { width, height });
    canvas.getContext('2d').drawImage(renderer.domElement, 0, 0);
    userData.detail = detail;
    renderer.setPixelRatio(this.ratio);
    renderer.setSize(clientWidth, clientHeight, false);
    this.resize();
    return canvas;
  }
}

/** 摆出一张通行证。art 来自 pass-press.js 的 passArt()；准备好了调用 onReady()，onZoom(on) 在放大和还原时调用，画面丢失时调用 lost()。fine 是 AI 放大过的立绘（可以还在取），不用就不给。 */
export const createInspect = (stage, art, on) => new Inspect(stage, art, on);
