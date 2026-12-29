// 两个玩法共用的界面音效：落子、翻面、抽牌、命中这些短音，和开盒音效用同一个合成器。默认开着，开关两个玩法共用。
import { createFoley } from '../foley-synth.js?v=20261229-85';

const LENGTHS = { tap: 90, place: 260, flip: 230, draw: 190, hit: 240, guard: 260, coin: 420, win: 1500, lose: 1300 };

function score(name, { band, tap, rub, metal, glass }) {
  switch (name) {
    case 'tap':
      tap(0, 540, 0.05);
      break;
    // 厚卡片拍在台面上，跟着一声轻轻的弹起。
    case 'place':
      tap(0, 176, 0.17);
      band(0, 120, 92, 0.1, 0, 0, 2);
      rub(8, 70, 0.03, -0.12, 0.12, 0.8);
      tap(92, 330, 0.035, 0.1);
      break;
    case 'flip':
      band(0, 130, 620, 0.055, -0.35, 0.7, 40);
      band(36, 120, 1500, 0.036, 0.3, 0.95, 42);
      tap(112, 430, 0.075, 0.2);
      break;
    case 'draw':
      rub(0, 128, 0.055, -0.3, 0.32, 1.25);
      tap(104, 720, 0.04, 0.24);
      break;
    case 'hit':
      band(0, 190, 78, 0.19, 0, 0, 1.5);
      band(0, 84, 420, 0.13, -0.08, 0.7, 1);
      band(4, 60, 2100, 0.08, 0.12, 0.9, 1);
      break;
    case 'guard':
      tap(0, 262, 0.1);
      metal(4, 1240, 0.045, 0, 210);
      break;
    case 'coin':
      metal(0, 1960, 0.045, -0.12, 210);
      metal(74, 2637, 0.05, 0.12, 330);
      break;
    case 'win':
      band(0, 900, 146.83, 0.07, 0, 0, 10);
      glass(0, 293.66, 0.08, -0.2, 900);
      glass(110, 440, 0.07, 0.2, 920);
      glass(220, 587.33, 0.062, -0.15, 980);
      glass(350, 880, 0.046, 0.25, 1080);
      glass(480, 1174.66, 0.03, 0, 1000);
      break;
    case 'lose':
      band(0, 1000, 73.42, 0.08, 0, 0, 14);
      glass(0, 349.23, 0.07, 0.16, 760);
      glass(190, 293.66, 0.066, -0.16, 820);
      glass(400, 220, 0.07, 0, 880);
      break;
  }
}

export const sound = createFoley({
  lengths: LENGTHS,
  score,
  tuned: ['coin', 'win', 'lose'],
  mutedKey: 'ark-play-muted',
  confirm: 'tap',
});

// 手机上要等手指抬起才算用户操作；从后台回来声音会被系统停掉，所以每次点按都确认一下。
for (const type of ['pointerup', 'keydown']) {
  window.addEventListener(type, () => sound.unlock(), { capture: true, passive: true });
}
