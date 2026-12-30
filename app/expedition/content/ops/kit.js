/**
 * 写牌用的小工具。数值写成 [原版, 精修后]，只写一个数表示精修不变；精修要换费用、词条或整套效果的写在 up 里。
 *
 * 一张牌：{ id, name, kind: attack|skill|power, cost, tier, fx, nimble 灵动, keep 保留, exhaust 消耗, skill 原作技能动作, grow 留手成长, cheaper 随局面减费, up }。
 * tier：0 起始，1 常见，2 少见，3 王牌。to：foe 目标（不写就是它）、foes 全体、random 随机、self 自己。
 * 一位干员：{ code, id, name, mech 机制说明, talent 天赋, paths 路线, deck 起始牌的发放顺序, cards, tokens, summons }。
 */
export const hit = (n, more = {}) => ({ op: 'hit', n, ...more });
export const all = (n, more = {}) => ({ op: 'hit', n, to: 'foes', ...more });
export const block = (n, more = {}) => ({ op: 'block', n, ...more });
export const heal = (n, more = {}) => ({ op: 'heal', n, ...more });
export const draw = (n, more = {}) => ({ op: 'draw', n, ...more });
export const energy = (n, more = {}) => ({ op: 'energy', n, ...more });
export const inflict = (id, n, more = {}) => ({ op: 'status', id, n, ...more });
export const gain = (id, n, more = {}) => ({ op: 'status', id, n, to: 'self', ...more });
export const lose = (n, to = 'self', more = {}) => ({ op: 'lose', n, to, ...more });
export const pick = (mode, n, more = {}) => ({ op: 'pick', mode, n, ...more });
export const per = (what, n) => ({ what, n });
export const aura = (on, fx, more = {}) => ({ op: 'aura', on, fx, ...more });
export const rule = (id, text, more = {}) => ({ op: 'rule', id, text, ...more });
export const later = (...fx) => ({ op: 'later', fx });

const card = (kind) => (id, name, cost, tier, fx, more = {}) => ({ id, name, kind, cost, tier, fx, ...more });
export const attack = card('attack');
export const skill = card('skill');
export const power = card('power');
