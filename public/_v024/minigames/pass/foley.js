// 开盒音效：每个音怎么写在这里，合成和播放在 foley-synth.js。开关状态记在 localStorage。
import { createFoley, jitter } from './foley-synth.js?v=20261230-86';

const LENGTHS = {
  lift: 400, grip: 145, fiber: 66, rip: 165, pop: 190, slide: 585, flip: 290, on: 290,
  common: 760, rare: 1040, epic: 1350, legendary: 1720, ultimate: 1980,
};

/** position 是 0–1 的左右位置，只有撕封条用得到。 */
function score(name, { band, tap, rub, metal, glass }, position) {
  switch (name) {
    case 'lift':
      rub(0, 304, 0.057, -0.38, 0.17, 0.77);
      rub(84, 241, 0.039, 0.18, 0.39, 1.16);
      tap(238, 342, 0.052, 0.26);
      band(259, 91, 608, 0.023, 0.23, 1.8);
      break;
    case 'grip':
      rub(0, 110, 0.043, -0.46, -0.24);
      tap(28, 563, 0.082, -0.38);
      band(71, 35, 4190, 0.05, -0.34, 1.5);
      break;
    case 'fiber': {
      const pan = (position - 0.5) * 1.05;
      band(0, 55, 1160 + jitter(330), 0.036, pan, 1.15);
      band(4, 29, 2750 + jitter(820), 0.057, pan, 1.35);
      band(10 + jitter(6), 19, 5410 + jitter(1020), 0.035, pan, 2.1);
      break;
    }
    case 'rip':
      rub(0, 99, 0.065, 0.32, 0.58, 1.36);
      tap(22, 604, 0.119, 0.48);
      band(29, 69, 3890, 0.086, 0.49, 1.12);
      break;
    case 'pop':
      tap(0, 238, 0.144);
      band(5, 81, 807, 0.09, -0.11, 2.6);
      rub(16, 127, 0.036, -0.09, 0.31, 0.91);
      tap(61, 511, 0.046, 0.29);
      break;
    case 'slide':
      rub(0, 415, 0.056, 0.29, -0.41, 0.74);
      rub(73, 337, 0.045, -0.16, 0.25, 1.18);
      metal(301, 1803, 0.047, -0.26, 180);
      metal(346, 2172, 0.032, -0.13, 180);
      break;
    case 'flip':
      band(0, 189, 548, 0.047, -0.47, 0.68, 56);
      band(53, 167, 1350, 0.031, 0.43, 0.97, 60);
      tap(143, 463, 0.068, 0.4);
      metal(149, 1540, 0.023, 0.43, 128);
      break;
    case 'on':
      glass(0, 659.26, 0.056, 0, 265);
      break;
    // 五档品质共用一组 D / A 和声，档次越高声部越多、铺得越开。
    case 'common':
      rub(0, 148, 0.025, -0.19, 0.18);
      glass(4, 293.66, 0.095, -0.18, 628);
      glass(82, 440, 0.069, 0.22, 632);
      break;
    case 'rare':
      rub(0, 233, 0.024, -0.46, 0.4);
      band(13, 470, 1950, 0.019, -0.36, 0.73, 113);
      glass(5, 293.66, 0.086, -0.24, 816);
      glass(63, 440, 0.071, 0.28, 830);
      glass(139, 659.26, 0.052, -0.28, 787);
      glass(207, 880, 0.036, 0.4, 743);
      break;
    case 'epic':
      rub(0, 280, 0.027, -0.48, 0.3);
      band(12, 574, 1430, 0.014, -0.52, 0.94, 137);
      band(47, 537, 2780, 0.014, 0.48, 1.12, 180);
      band(0, 783, 146.83, 0.081, 0, 0, 8);
      glass(4, 293.66, 0.073, -0.16, 982);
      glass(54, 369.99, 0.053, 0.3, 933);
      glass(116, 440, 0.061, -0.29, 912);
      glass(165, 587.33, 0.05, 0.12, 965);
      glass(256, 739.99, 0.041, 0.44, 910);
      glass(347, 987.77, 0.03, -0.34, 953);
      break;
    // 6 星在 5 星的和声上再垫一记低音，尾巴上多三个高音。
    case 'ultimate':
      band(0, 1500, 55, 0.09, 0, 0, 5);
      band(30, 1300, 110, 0.05, 0.1, 0, 26);
      glass(742, 2349.32, 0.017, -0.4, 980);
      glass(838, 2959.96, 0.012, 0.46, 940);
      glass(936, 3520, 0.009, 0, 900);
    // 不 break，接着响 5 星的。
    case 'legendary':
      band(0, 461, 73.42, 0.079, 0, 0, 3.5);
      band(2, 1070, 146.83, 0.071, 0, 0, 13);
      band(67, 860, 220, 0.045, -0.14, 0, 48);
      rub(0, 343, 0.023, -0.56, 0.32);
      band(44, 735, 1100, 0.016, -0.55, 1.28, 196);
      band(112, 690, 3200, 0.014, 0.57, 1.65, 203);
      glass(6, 293.66, 0.075, -0.25, 1180);
      glass(68, 440, 0.061, 0.25, 1125);
      glass(126, 587.33, 0.054, -0.46, 1190);
      glass(213, 739.99, 0.041, 0.43, 1205);
      glass(272, 880, 0.038, -0.2, 1208);
      glass(373, 1174.66, 0.031, 0.14, 1250);
      glass(521, 1479.98, 0.019, -0.57, 947);
      glass(622, 1760, 0.015, 0.59, 980);
      break;
  }
}

const board = createFoley({
  lengths: LENGTHS,
  score,
  tuned: ['on', 'common', 'rare', 'epic', 'legendary', 'ultimate'],
  varied: ['fiber'],
  mutedKey: 'ark-reveal-muted',
  confirm: 'on',
});
let tooth = -1;
let lastFiber = 0;

/** 撕封条：进度每走过一格出一声纤维断裂。 */
board.tear = (progress) => {
  const now = board.clock;
  if (now === null) return;
  const step = Math.floor(Math.min(1, Math.max(0, progress)) * 32);
  if (step < tooth) tooth = -1;
  if (step <= tooth || now - lastFiber < 0.031) return;
  tooth = step;
  lastFiber = now;
  board.play('fiber', progress);
};

export const foley = board;
