/**
 * 收藏品。triggers 是战斗里的触发效果（写法同牌的效果），mods 是常驻修正，pickup 是拿到时立刻生效的，
 * outside 是战斗之外的（时机见 engine/outside.js），改规则的写在 engine/ops/relics.js，说明自己带在 text 里；其余说明由效果生成。
 *
 * needs：写干员代号（或几位的数组），有其中一位在队里才会出现。after：手里已经有其中一件才会出现，单拿没有用的写它。
 * tag 是它属于哪个流派，图录按它分类，也让已经成形的流派更容易遇到同伴。boss 的只从首领处三选一。
 */
import { BOSS } from './relics-boss.js';
import { FRONT_RELICS } from './relics-front.js';
import { MIDDLE_RELICS } from './relics-middle.js';
import { ROOM_RELICS } from './relics-room.js';

export const RELIC_TAGS = {
  many: '连打', discard: '弃牌', lean: '小牌组', exhaust: '消耗', block: '护盾', blood: '失血', heal: '回复',
  debuff: '减益', control: '控制', summon: '随从', bomb: '炸弹', sword: '剑势', any: '百搭', travel: '行路',
};

/** 每位干员吃哪几个流派，掉落时按队伍加权用；第一个是主流派，和 TA 的专属收藏品一致。 */
export const OP_TAGS = {
  texas: ['discard', 'many', 'lean'],
  exusiai: ['many', 'exhaust', 'discard'],
  w: ['bomb', 'discard', 'debuff'],
  chen: ['sword', 'many'],
  hoshiguma: ['block', 'heal'],
  surtr: ['blood', 'heal', 'many'],
  mlyss: ['summon', 'block'],
  heyak: ['control', 'discard', 'lean'],
  sbell: ['control', 'block'],
  crow: ['heal', 'many', 'blood'],
  necras: ['summon', 'exhaust', 'blood'],
  bluep: ['debuff', 'many'],
};

const status = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const draw = (n) => ({ op: 'draw', n });
const energy = (n) => ({ op: 'energy', n });
const block = (n) => ({ op: 'block', n });
const lose = (n, to = 'foes') => ({ op: 'lose', n, to });
const later = (...fx) => ({ op: 'later', fx });

const FIGHT = [
  // 连打
  { id: 'whetstone', name: '磨刀石', tag: 'many', triggers: [{ on: 'playAttack', every: 14, fx: [status('strength', 1)] }] },
  { id: 'windbell', name: '车窗风铃', tag: 'many', triggers: [{ on: 'play', every: 10, fx: [draw(1)] }] },
  { id: 'domino', name: '多米诺骨牌', tag: 'many', text: '打出的牌比上一张贵 1 点费用时，抽 1 张牌（每回合 1 次）。' },
  { id: 'fifth', name: '第六乐章', tag: 'many', text: '每回合的第 6 张牌打两遍。' },

  // 弃牌
  { id: 'dart', name: '回旋镖', tag: 'discard', triggers: [{ on: 'discard', fx: [lose(1)] }] },
  { id: 'watch', name: '走快的怀表', tag: 'discard', triggers: [{ on: 'turnEnd', when: 'emptyHand', fx: [later(draw(1))] }] },

  // 小牌组：牌少，洗得勤
  { id: 'magazine', name: '空弹匣', tag: 'lean', triggers: [{ on: 'shuffle', fx: [block(4)] }] },
  { id: 'sandglass', name: '倒放的沙漏', tag: 'lean', triggers: [{ on: 'shuffle', limit: 1, fx: [energy(1)] }] },
  { id: 'record', name: '跳针的唱片', tag: 'lean', triggers: [{ on: 'shuffle', every: 2, fx: [status('strength', 1)] }] },
  { id: 'feather', name: '一根羽毛', tag: 'lean', triggers: [{ on: 'turnStart', when: 'leanDeck', every: 2, fx: [draw(1)] }] },
  { id: 'daypack', name: '单日背包', tag: 'lean', triggers: [{ on: 'turnStart', when: 'leanDeck', every: 3, fx: [energy(1), draw(1)] }] },
  { id: 'scissors', name: '裁纸刀', tag: 'lean', outside: { on: 'card_removed', fx: [{ op: 'maxHp', n: 2 }] } },

  // 消耗
  { id: 'shredder', name: '碎纸机', tag: 'exhaust', triggers: [{ on: 'exhaust', fx: [draw(1)], limit: 1 }] },
  { id: 'stove', name: '酒精炉', tag: 'exhaust', triggers: [{ on: 'exhaust', fx: [status('burn', 1, 'foes')] }] },
  { id: 'compost', name: '堆肥桶', tag: 'exhaust', triggers: [{ on: 'exhaust', every: 5, limit: 1, fx: [energy(1)] }] },
  { id: 'ash', name: '烟灰缸', tag: 'exhaust', triggers: [{ on: 'turnStart', fx: [{ op: 'lose', n: 0, to: 'random', per: { what: 'exhausted', n: 1 } }] }] },
  { id: 'thermometer', name: '裂开的温度计', tag: 'exhaust', after: ['stove', 'core'], mods: { burnPlus: 1 } },

  // 护盾
  { id: 'shield', name: '折叠盾', tag: 'block', triggers: [{ on: 'blocked', when: 'wholeBlock', limit: 1, fx: [later(draw(1))] }] },
  { id: 'ration', name: '没拆封的口粮', tag: 'block', triggers: [{ on: 'roundEnd', when: 'unhurt', every: 2, fx: [status('strength', 1)] }] },
  { id: 'sandbag', name: '沙袋', tag: 'block', triggers: [{ on: 'turnEnd', when: 'block20', fx: [lose(4)] }] },

  // 失血
  { id: 'glove', name: '荆棘手套', tag: 'blood', triggers: [{ on: 'hurt', limit: 1, fx: [lose(1)] }] },
  { id: 'bandage', name: '半卷绷带', tag: 'blood', triggers: [{ on: 'hurt', limit: 1, fx: [block(2)] }] },
  { id: 'scarf', name: '旧围巾', tag: 'blood', triggers: [{ on: 'turnStart', when: 'lowHp', every: 2, fx: [energy(1)] }] },
  { id: 'ledger', name: '血写的账本', tag: 'blood', triggers: [{ on: 'hurt', every: 3, fx: [draw(1)] }] },

  // 回复
  { id: 'medkit', name: '野外药箱', tag: 'heal', triggers: [{ on: 'battleEnd', fx: [{ op: 'heal', n: 2 }] }] },
  { id: 'syrup', name: '枇杷膏', tag: 'heal', triggers: [{ on: 'heal', limit: 1, fx: [lose(3)] }] },
  { id: 'soda', name: '摇过的汽水', tag: 'heal', triggers: [{ on: 'heal', every: 4, fx: [status('strength', 1)] }] },

  // 减益和控制
  { id: 'flare', name: '信号枪', tag: 'debuff', triggers: [{ on: 'turnStart', every: 5, fx: [status('vulnerable', 1, 'foes')] }] },
  { id: 'gasmask', name: '旧防毒面具', tag: 'debuff', triggers: [{ on: 'turnStart', every: 5, fx: [status('weak', 1, 'foes')] }] },
  { id: 'lens', name: '观测镜片', tag: 'debuff', mods: { vulnerable: 0.25 } },
  { id: 'pin', name: '一盒图钉', tag: 'debuff', triggers: [{ on: 'debuff', every: 3, fx: [lose(4)] }] },
  { id: 'rope', name: '登山绳结', tag: 'control', mods: { bindPlus: 1 } },
  { id: 'icepick', name: '冰镐', tag: 'control', triggers: [{ on: 'roundEnd', when: 'foeHeld', fx: [later(draw(1))] }] },

  // 百搭
  { id: 'nameplate', name: '擦亮的铭牌', tag: 'any', triggers: [{ on: 'kill', every: 2, fx: [status('strength', 1)] }] },
  { id: 'casing', name: '弹壳项链', tag: 'any', triggers: [{ on: 'kill', fx: [draw(1)] }] },
  { id: 'anchor', name: '锚链', tag: 'any', text: '没用完的费用留到下回合，最多 1 点。' },
  { id: 'dice', name: '灌铅骰子', tag: 'any', triggers: [{ on: 'turnStart', every: 3, fx: [{ op: 'cut', n: 1 }] }] },
  { id: 'blackbox', name: '黑匣子', tag: 'any', triggers: [{ on: 'turnStart', when: 'strongFight', every: 3, fx: [status('strength', 1), block(2)] }] },
];

/** 战斗之外起作用的：路上、行商、休整。 */
const TRAVEL = [
  { id: 'map', name: '旧路线图', mods: { supply: 0.2 } },
  { id: 'card', name: '商会会员卡', mods: { price: -0.2 } },
  { id: 'sketchbook', name: '速写本', mods: { choices: 1 } },
  { id: 'lunchbox', name: '保温饭盒', mods: { restHeal: 0.15 } },
  { id: 'needle', name: '最后一支针剂', mods: { revive: 0.1 } },
  { id: 'coin', name: '压岁钱', outside: { on: 'shop_left', when: 'thrifty', fx: [{ op: 'supply', n: 40 }] } },
  { id: 'heart', name: '备用心率带', outside: { on: 'battle_won', when: 'strong', fx: [{ op: 'maxHp', n: 2 }] } },
  { id: 'toolbox', name: '工程部工具箱', pickup: [{ op: 'refineRandom', n: 1 }], outside: { on: 'act', fx: [{ op: 'refineRandom', n: 1 }] } },
  { id: 'stamp', name: '集章卡', outside: { on: 'node', when: 'unknown', every: 3, fx: [{ op: 'chip' }] } },
].map((relic) => ({ ...relic, tag: 'travel' }));

/** 收藏品写了 needs 的，要有其中一位在队里才有用。 */
export const suitsSquad = ({ needs = [] }, squad) => {
  const codes = [needs].flat();
  return !codes.length || squad.some((member) => codes.includes(member.code));
};

const NORMAL = [...FIGHT, ...TRAVEL, ...FRONT_RELICS, ...MIDDLE_RELICS];

export const RELICS = new Map([...NORMAL, ...BOSS, ...ROOM_RELICS].map((relic) => [relic.id, relic]));
export const NORMAL_RELICS = NORMAL.map((relic) => relic.id);
export const BOSS_RELICS = BOSS.map((relic) => relic.id);
