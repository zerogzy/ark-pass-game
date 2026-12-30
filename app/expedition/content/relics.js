/**
 * 收藏品。triggers 是战斗里的触发效果（写法同牌的效果），mods 是常驻修正，pickup 是拿到时立刻生效的。
 * boss 的只从首领处三选一，其余来自强敌、行商和际遇。说明文字由效果生成。
 */
import { ROOM_RELICS } from './relics-room.js';

const status = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const atStart = (...fx) => [{ on: 'battleStart', fx }];

const NORMAL = [
  { id: 'watch', name: '走快的怀表', triggers: atStart({ op: 'draw', n: 2 }) },
  { id: 'nameplate', name: '擦亮的铭牌', triggers: atStart(status('strength', 1)) },
  { id: 'shield', name: '折叠盾', triggers: atStart({ op: 'block', n: 9 }) },
  { id: 'medkit', name: '野外药箱', triggers: [{ on: 'battleEnd', fx: [{ op: 'heal', n: 4 }] }] },
  { id: 'flare', name: '信号枪', triggers: atStart(status('vulnerable', 2, 'foes')) },
  { id: 'gasmask', name: '旧防毒面具', triggers: atStart(status('weak', 1, 'foes')) },
  { id: 'stove', name: '酒精炉', triggers: atStart(status('burn', 4, 'foes')) },
  { id: 'glove', name: '荆棘手套', triggers: [{ on: 'hurt', limit: 1, fx: [{ op: 'lose', n: 1, to: 'foes' }] }] },
  { id: 'metronome', name: '节拍器', triggers: [{ on: 'playAttack', every: 3, fx: [{ op: 'block', n: 4 }] }] },
  { id: 'whetstone', name: '磨刀石', triggers: [{ on: 'playAttack', every: 9, fx: [status('strength', 1)] }] },
  { id: 'manual', name: '批注手册', triggers: [{ on: 'playSkill', every: 4, fx: [{ op: 'lose', n: 6, to: 'foes' }] }] },
  { id: 'windbell', name: '车窗风铃', triggers: [{ on: 'play', every: 6, fx: [{ op: 'draw', n: 1 }] }] },
  { id: 'casing', name: '弹壳项链', triggers: [{ on: 'kill', fx: [{ op: 'energy', n: 1 }, { op: 'draw', n: 1 }] }] },
  { id: 'battery', name: '备用电池', triggers: [{ on: 'turnStart', every: 3, fx: [{ op: 'energy', n: 1 }] }] },
  { id: 'bandage', name: '半卷绷带', triggers: [{ on: 'hurt', limit: 1, fx: [{ op: 'block', n: 4 }] }] },
  { id: 'magazine', name: '空弹匣', triggers: [{ on: 'shuffle', fx: [{ op: 'block', n: 7 }] }] },
  { id: 'shredder', name: '碎纸机', triggers: [{ on: 'exhaust', fx: [{ op: 'block', n: 3 }, { op: 'draw', n: 1 }] }] },
  { id: 'dart', name: '回旋镖', triggers: [{ on: 'discard', fx: [{ op: 'lose', n: 3, to: 'foes' }] }] },
  { id: 'handwarmer', name: '暖手炉', triggers: [{ on: 'turnEnd', when: 'noBlock', fx: [{ op: 'block', n: 6 }] }] },
  { id: 'blackbox', name: '黑匣子', triggers: [{ on: 'battleStart', when: 'strongFight', fx: [status('strength', 2), { op: 'block', n: 8 }] }] },
  { id: 'syrup', name: '枇杷膏', triggers: [{ on: 'heal', limit: 1, fx: [{ op: 'lose', n: 3, to: 'foes' }] }] },
  { id: 'thermometer', name: '裂开的温度计', mods: { burnPlus: 1 } },
  { id: 'rope', name: '登山绳结', mods: { bindPlus: 1 } },
  { id: 'lens', name: '观测镜片', mods: { vulnerable: 0.25 } },
  { id: 'map', name: '旧路线图', mods: { supply: 0.3 } },
  { id: 'card', name: '商会会员卡', mods: { price: -0.2 } },
  { id: 'sketchbook', name: '速写本', mods: { choices: 1 } },
  { id: 'lunchbox', name: '保温饭盒', mods: { restHeal: 0.15 } },
  { id: 'needle', name: '最后一支针剂', mods: { revive: 0.15 } },
  { id: 'coin', name: '压岁钱', pickup: [{ op: 'supply', n: 120 }] },
  { id: 'heart', name: '备用心率带', pickup: [{ op: 'maxHp', n: 10 }] },
  { id: 'toolbox', name: '工程部工具箱', pickup: [{ op: 'refineRandom', n: 4 }] },
];

const BOSS = [
  { id: 'reactor', name: '过载反应炉', mods: { energy: 1, draw: -1 } },
  { id: 'backpack', name: '沉重行囊', mods: { energy: 1, restHeal: -0.1 } },
  { id: 'recorder', name: '循环磁带', mods: { draw: 1 }, triggers: atStart({ op: 'draw', n: 1 }) },
  { id: 'blade', name: '无鞘之刃', triggers: atStart(status('strength', 4)) },
  { id: 'core', name: '不熄的炉芯', triggers: [{ on: 'turnStart', fx: [status('burn', 2, 'foes')] }] },
  { id: 'bulwark', name: '舰桥隔板', mods: { keepBlock: 0.5 }, triggers: atStart({ op: 'block', n: 10 }) },
  { id: 'banner', name: '褪色的旗', triggers: [...atStart(status('thorns', 2), status('regen', 2))] },
];

export const RELICS = new Map([...NORMAL, ...BOSS.map((relic) => ({ ...relic, boss: true })), ...ROOM_RELICS].map((relic) => [relic.id, relic]));
export const NORMAL_RELICS = NORMAL.map((relic) => relic.id);
export const BOSS_RELICS = BOSS.map((relic) => relic.id);
