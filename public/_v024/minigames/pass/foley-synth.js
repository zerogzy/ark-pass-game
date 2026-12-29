// 音效合成器：用 WebAudio 现场合成短音，没有音频文件。开盒音效（foley.js）和两个玩法的音效（play/sound.js）共用。
const RATE = 44100;
const frames = (ms) => Math.round((ms * RATE) / 1000);
export const jitter = (amount) => (Math.random() * 2 - 1) * amount;

/** 合成一个 ms 毫秒长的音效，score(发声单元) 负责往里写音。 */
function render(context, ms, score) {
  const size = frames(ms);
  const buffer = context.createBuffer(2, size, RATE);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);

  // 基本发声单元：q 为 0 时是衰减正弦，大于 0 时是带通噪声。
  function band(at, length, hz, level, pan, q = 0, attack = 0.7) {
    const start = frames(at);
    const count = Math.min(frames(length), size - start);
    if (count <= 0) return;
    const rise = frames(attack) || 1;
    const angle = (2 * Math.PI * hz) / RATE;
    const alpha = q ? Math.sin(angle) / (2 * q) : 0;
    const b = alpha / (1 + alpha);
    const a1 = (2 * Math.cos(angle)) / (1 + alpha);
    const a2 = (alpha - 1) / (1 + alpha);
    const fall = Math.exp((q ? -3.8 : -5.5) / Math.max(1, count - rise));
    const gain = Math.sqrt(3 * b);
    const toLeft = level * Math.sqrt(0.5 - pan * 0.5);
    const toRight = level * Math.sqrt(0.5 + pan * 0.5);
    let env = 1;
    let y = 0;
    let previous = q ? 0 : -Math.sin(angle);
    let x1 = 0;
    let x2 = 0;
    for (let i = 0; i < count; i++) {
      const x = q ? Math.random() * 2 - 1 : 0;
      const next = a1 * y + a2 * previous + gain * (x - x2);
      x2 = x1;
      x1 = x;
      previous = y;
      y = next;
      if (i >= rise) env *= fall;
      const sample = y * env * Math.min(1, i / rise, (count - 1 - i) / 50);
      left[start + i] += sample * toLeft;
      right[start + i] += sample * toRight;
    }
  }
  function tap(at, pitch, level, pan = 0) {
    band(at, 78, pitch, level, pan);
    band(at, 37, pitch * 1.82, level * 0.62, pan + 0.05);
    band(at, 28, 1350, level * 0.49, pan, 0.85);
    band(at, 13, 4610, level * 0.28, pan, 1.25);
  }
  function rub(at, ms, level, from, to, pitch = 1) {
    band(at, ms, 720 * pitch, level * 0.72, from, 0.68, ms * 0.31);
    band(at + ms * 0.17, ms * 0.83, 2450 * pitch, level * 0.62, to, 0.85, ms * 0.32);
    for (let i = 0; i < ms / 13; i++) {
      const t = (i + Math.random()) / (Math.ceil(ms / 13) + 1);
      band(at + t * ms, 18 + jitter(10), (3720 + jitter(1900)) * pitch, level * (0.59 + jitter(0.33)) * Math.sin(t * Math.PI), from + (to - from) * t, 1.35);
    }
  }
  function metal(at, pitch, level, pan, ms) {
    band(at, 22, pitch * 1.8, level * 0.71, pan, 1.9);
    band(at, ms, pitch, level, pan);
    band(at, ms * 0.81, pitch * 1.51, level * 0.68, pan - 0.1);
    band(at, ms * 0.54, pitch * 2.44, level * 0.39, pan + 0.1);
  }
  function glass(at, pitch, level, pan, ms) {
    band(at, 41, 1190, level * 0.19, pan, 1.1, 3);
    band(at, ms, pitch, level, pan, 0, 6);
    band(at + 9, ms * 0.88, pitch * 1.004, level * 0.33, -pan, 0, 18);
    band(at, ms * 0.62, pitch * 2.012, level * 0.38, pan, 0, 4);
    band(at, ms * 0.29, pitch * 3.91, level * 0.17, -pan, 0, 2);
  }

  score({ band, tap, rub, metal, glass });

  // 左右声道互相补一点短回声，再压限并收尾，避免爆音。
  const echoLeft = frames(7.3);
  const echoRight = frames(11.8);
  for (let i = 0; i < size; i++) {
    const fade = Math.min(1, (size - i - 1) / 150);
    left[i] = 0.234 * Math.tanh((left[i] + (i >= echoLeft ? right[i - echoLeft] * 0.113 : 0)) / 0.234) * fade;
    right[i] = 0.234 * Math.tanh((right[i] + (i >= echoRight ? left[i - echoRight] * 0.097 : 0)) / 0.234) * fade;
  }
  return buffer;
}

/**
 * 一组音效和它们的开关。lengths 是每个音的毫秒数，score(名字, 发声单元, 位置) 写音；
 * tuned 是有音高的，不随机变调；varied 每次都重新合成；mutedKey 是开关存在 localStorage 里的名字，confirm 是打开声音时试响的那一声。
 */
export function createFoley({ lengths, score, tuned = [], varied = [], mutedKey, confirm }) {
  const cache = new Map();
  const sources = new Set();
  let context;
  let muted = false;
  try {
    muted = localStorage.getItem(mutedKey) === '1';
  } catch { /* 隐私模式下读不到，按默认开声音 */ }

  function stop(source) {
    sources.delete(source);
    try {
      source.stop();
    } catch { /* 已经停了 */ }
  }

  function bufferFor(name, position) {
    const make = () => render(context, lengths[name], (units) => score(name, units, position));
    if (varied.includes(name)) return make();
    if (!cache.has(name)) cache.set(name, make());
    return cache.get(name);
  }

  return {
    get muted() {
      return muted;
    },
    /** 能出声时返回时钟的秒数，静音或还没解锁时是 null。 */
    get clock() {
      return muted || !context ? null : context.currentTime;
    },
    /** 浏览器要求在用户操作之后才能出声，先在点按时调一次。 */
    unlock() {
      if (muted) return;
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      context ||= new Audio({ latencyHint: 'interactive' });
      if (context.state !== 'running') context.resume().catch(() => {});
    },
    /** 暂时用不到时歇着，下次 unlock() 再接着响。 */
    rest() {
      context?.suspend().catch(() => {});
    },
    toggle() {
      muted = !muted;
      try {
        localStorage.setItem(mutedKey, muted ? '1' : '0');
      } catch { /* 存不了就只在本次生效 */ }
      if (muted) for (const source of [...sources]) stop(source);
      else {
        this.unlock();
        this.play(confirm);
      }
      return muted;
    },
    play(name, position = 0.5) {
      if (muted || !context || !lengths[name]) return;
      const source = context.createBufferSource();
      source.buffer = bufferFor(name, position);
      source.playbackRate.value = tuned.includes(name) ? 1 : 1 + jitter(varied.includes(name) ? 0.15 : 0.048);
      if (sources.size >= 10) stop(sources.values().next().value);
      source.onended = () => sources.delete(source);
      source.connect(context.destination);
      source.start();
      sources.add(source);
    },
  };
}
