/** 特殊作战的附加规则会不会挡住这张牌，挡住了返回原因。规则做的事在 engine/fates.js。 */
export const ruleBlocked = (battle, def) => (battle.rules.hush && def.kind === 'attack' ? '静默区里不能攻击。' : '');
