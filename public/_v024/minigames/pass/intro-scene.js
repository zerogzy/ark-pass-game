// 入场画面的画布：一块铺满的 WebGL 平面，人物的位置和各种进度都朝目标值平滑过去。没有 WebGL2 时返回 null，由 intro.js 换成静止图。
import { INTRO_FRAGMENT, INTRO_VERTEX } from './intro-shader.js?v=20261230-88';

/** 上场的干员，每次随机一位。立绘用精一，剪影里的场景用精二；aside 是往旁边挪多少（占身高的比例），避开武器。 */
export const CAST = [
  { id: 'char_1028_texas2', name: '缄默德克萨斯', aside: 0 },
  { id: 'char_010_chen', name: '陈', aside: 0.02 },
  { id: 'char_172_svrash', name: '银灰', aside: 0.02 },
  { id: 'char_113_cqbw', name: 'W', aside: 0 },
  { id: 'char_263_skadi', name: '斯卡蒂', aside: 0 },
];
export const artOf = (id) => ({
  figure: `./media/card-art/${id}_1.webp`, relief: `./media/card-depth/${id}_1.webp`, scene: `./media/card-art/${id}_2.webp`,
});

const TONES = {
  light: { paper: [0.925, 0.933, 0.941], ink: [0.08, 0.09, 0.11], blank: [0.075, 0.086, 0.106], night: 0 },
  dark: { paper: [0.055, 0.063, 0.075], ink: [0.86, 0.88, 0.9], blank: [0.15, 0.172, 0.2], night: 1 },
};
const ACCENT = [1, 0.706, 0];
/** 各个量追上目标的快慢，越大越快。 */
const PACE = { x: 3.4, y: 3.4, tall: 3.4, filled: 9, shown: 1.5, formed: 2.6, slabX: 3.6, slabWide: 4.2 };

function compile(gl, kind, source) {
  const shader = gl.createShader(kind);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || '着色器编译失败');
  return shader;
}

export function createIntroScene(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, INTRO_VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, INTRO_FRAGMENT));
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const spot = gl.getAttribLocation(program, 'spot');
  gl.enableVertexAttribArray(spot);
  gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);

  const slots = new Map();
  const at = (name) => {
    if (!slots.has(name)) slots.set(name, gl.getUniformLocation(program, name));
    return slots.get(name);
  };
  const names = ['figure', 'relief', 'scene'];
  names.forEach((name, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.uniform1i(at(name), unit);
  });

  const now = { x: 0.5, y: 0, tall: 0.9, filled: 0, shown: 0, formed: 0, slabX: 0.5, slabWide: 0 };
  const goal = { ...now };
  const look = { x: 0, y: 0, toX: 0, toY: 0, led: false };
  let tone = TONES.light;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let still = false;

  /** 装一张图，返回时已经传到显卡。读不到就空着，画面照样能动。 */
  async function load(name, url) {
    const reply = await fetch(url);
    if (!reply.ok) return;
    const bitmap = await createImageBitmap(await reply.blob(), { imageOrientation: 'flipY', premultiplyAlpha: 'premultiply' });
    gl.activeTexture(gl.TEXTURE0 + names.indexOf(name));
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, name === 'scene' ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE);
    bitmap.close();
  }

  function paint() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) Object.assign(canvas, { width, height });
    gl.viewport(0, 0, width, height);
    gl.uniform2f(at('screen'), width, height);
    gl.uniform3f(at('seat'), now.x, now.y, now.tall);
    gl.uniform2f(at('slab'), now.slabX, now.slabWide);
    gl.uniform2f(at('look'), look.x, look.y);
    gl.uniform1f(at('time'), clock);
    for (const name of ['filled', 'shown', 'formed']) gl.uniform1f(at(name), now[name]);
    for (const name of ['paper', 'ink', 'blank']) gl.uniform3fv(at(name), tone[name]);
    gl.uniform3fv(at('accent'), ACCENT);
    gl.uniform1f(at('night'), tone.night);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function step(stamp) {
    frame = requestAnimationFrame(step);
    const pass = Math.min(0.05, (stamp - last) / 1000 || 0);
    last = stamp;
    clock += pass;
    for (const [key, pace] of Object.entries(PACE)) now[key] += (goal[key] - now[key]) * (1 - Math.exp(-pass * pace));
    // 没有鼠标牵着时镜头自己慢慢晃，停在标题画面也一直有立体感。
    if (!look.led) Object.assign(look, { toX: Math.sin(clock * 0.42) * 0.7, toY: Math.sin(clock * 0.31) * 0.5 });
    look.x += (look.toX - look.x) * (1 - Math.exp(-pass * 3));
    look.y += (look.toY - look.y) * (1 - Math.exp(-pass * 3));
    paint();
  }

  /** 减少动态效果时不循环，目标一变直接画成最后的样子。 */
  function settle() {
    Object.assign(now, goal);
    clock = 6;
    paint();
  }

  return {
    load,
    /** 朝这些目标过去；at 为真时直接到位。 */
    aim(next, jump = false) {
      Object.assign(goal, next);
      if (jump) Object.assign(now, next);
      if (still) settle();
    },
    setDark(dark) {
      tone = dark ? TONES.dark : TONES.light;
      if (still) settle();
    },
    lookAt(x, y) {
      Object.assign(look, { toX: x, toY: y, led: true });
    },
    start(quiet = false) {
      still = quiet;
      if (still) settle();
      else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
    get ratio() {
      return canvas.clientWidth / Math.max(1, canvas.clientHeight);
    },
    refresh: () => still && settle(),
  };
}
