// 检视用的舞台：拖动旋转、点一下翻面、双指或滚轮放大。背景光在 pass-glow.js。
import { Stage, clamp, ease, makePass } from './pass-model.js?v=20261229-67';
import { makeGlow } from './pass-glow.js?v=20261229-67';
import { foley } from './foley.js?v=20261229-67';


const ZOOM_MAX = 3.4;
const FRAME = 1000 / 31;
const still = window.matchMedia('(prefers-reduced-motion: reduce)');

class Inspect extends Stage {
  constructor(stage, art, { color, onZoom, lost }) {
    super(stage, lost);
    this.art = art;
    this.onZoom = onZoom;
    this.pointers = new Map();
    this.angle = -2.2;
    this.goal = 0;
    this.pitch = this.tilt = 0;
    this.zoom = this.zoomGoal = 1;
    this.x = this.y = this.goalX = this.goalY = 0;
    this.swing = 0;
    this.lastDraw = 0;
    this.pass = makePass(art);
    this.scene.add(this.pass);
    this.glow = makeGlow(art, color);
    if (this.glow) this.scene.add(this.glow.group);
    stage.onwheel = (event) => {
      event.preventDefault();
      this.setZoom(this.zoomGoal * Math.exp(-event.deltaY * 0.0016));
    };
    foley.play('slide');
    this.animate(900, (t) => {
      this.rise = 1 - ease(t);
      this.angle = -2.2 * (1 - ease(t));
    });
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
    if (event.button !== 0 || this.pointers.size > 1) return;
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

  /** 一直有轻微摆动，限制在约 30 帧省电；拖动和入场时全速。 */
  render(now) {
    if (!this.motion && !this.pointers.size && now - this.lastDraw < FRAME - 4) {
      this.frame = 0;
      this.request();
      return;
    }
    this.lastDraw = now;
    super.render(now);
  }

  draw(now, damping) {
    const glide = (key, goal) => {
      this[key] += (goal - this[key]) * damping;
      if (Math.abs(goal - this[key]) < 0.0005) this[key] = goal;
      return this[key] !== goal;
    };
    const moving = [
      !this.motion && glide('angle', this.goal), glide('pitch', this.tilt), glide('zoom', this.zoomGoal), glide('x', this.goalX), glide('y', this.goalY),
      glide('swing', this.pointers.size || still.matches ? 0 : this.lit ? 0.5 : this.zoomGoal > 1.2 ? 0.05 : 0.15),
    ].some(Boolean);
    const { pass } = this;
    const beat = this.lit ? Math.sin((now - this.since) / 620) : Math.sin(now / 1700);
    // 放大平移时跟着偏一点角度，划痕才会随位置闪动。
    pass.rotation.set(this.pitch + this.y * 0.07 + 0.03 * Math.sin(now / 2300) * Boolean(this.swing), this.angle + this.swing * beat - this.x * 0.16, 0, 'YXZ');
    pass.position.set(this.x, this.y - 0.2 - 5.5 * (this.rise || 0), 0);
    const time = now / 1000;
    this.glow?.tick(time);
    for (const face of pass.userData.faces) face.uniforms.time.value = time;
    this.camera.position.z = this.fit(2.3, 4.35) / this.zoom;
    return moving || !still.matches;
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
    pass.rotation.set(0.02, -0.2, 0, 'YXZ');
    pass.position.set(0, -0.2, 0);
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    camera.position.z = this.fit(2.1, 4.35);
    renderer.render(this.scene, camera);
    const canvas = Object.assign(document.createElement('canvas'), { width, height });
    canvas.getContext('2d').drawImage(renderer.domElement, 0, 0);
    renderer.setPixelRatio(clamp(devicePixelRatio, 1.5, 2));
    renderer.setSize(clientWidth, clientHeight, false);
    this.resize();
    return canvas;
  }
}

/** 摆出一张通行证。art 来自 passArt()；onZoom(on) 在放大和还原时调用，画面丢失时调用 lost()。 */
export const createInspect = (stage, art, on) => new Inspect(stage, art, on);
