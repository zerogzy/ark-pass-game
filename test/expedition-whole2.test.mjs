/** 电脑玩家打完整局，种子 4, 5, 6。 */
import { test } from 'node:test';
import { playWhole } from './expedition-whole-kit.mjs';

test('电脑玩家打完整局：不出错、不卡住、能存取，同样的种子结果相同，看不到不该看的（4, 5, 6）', () => playWhole([4, 5, 6]));
