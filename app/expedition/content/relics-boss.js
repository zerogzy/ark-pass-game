/** 首领的收藏品，三选一。每一件都让后面的打法变一个样，不少还带着代价。写法见 relics.js。 */
const status = (id, n) => ({ op: 'status', id, n, to: 'self' });

export const BOSS = [
  { id: 'reactor', name: '过载反应炉', tag: 'any', mods: { energy: 1 }, triggers: [{ on: 'battleStart', fx: [{ op: 'lose', n: 4, to: 'self' }] }] },
  { id: 'backpack', name: '沉重行囊', tag: 'any', mods: { energy: 1, restHeal: -0.3 } },
  { id: 'contract', name: '空白契约', tag: 'exhaust', mods: { energy: 1 }, pickup: [{ op: 'noise', n: 4 }] },
  { id: 'recorder', name: '循环磁带', tag: 'discard', mods: { draw: 1, restHeal: -0.2 } },
  { id: 'blade', name: '无鞘之刃', tag: 'many', triggers: [{ on: 'turnStart', every: 2, fx: [status('strength', 1)] }] },
  { id: 'core', name: '不熄的炉芯', tag: 'debuff', triggers: [{ on: 'turnStart', every: 2, fx: [{ op: 'status', id: 'burn', n: 3, to: 'foes' }] }] },
  { id: 'bulwark', name: '舰桥隔板', tag: 'block', mods: { keepBlock: 0.25 } },
  { id: 'banner', name: '褪色的旗', tag: 'block', triggers: [{ on: 'turnStart', every: 2, fx: [status('thorns', 1), { op: 'block', n: 2 }] }] },
  { id: 'spring', name: '双头发条', tag: 'any', mods: { restHeal: -0.15 }, text: '第 1、3、5……回合的第一张牌打两遍。' },
  { id: 'crown', name: '纸做的王冠', tag: 'any', text: '每回合打出的第一张王牌费用 −1。' },
  { id: 'suitcase', name: '合不上的手提箱', tag: 'any', mods: { draw: 1, restHeal: -0.15 }, text: '回合结束时，手牌都留下。' },
  { id: 'vaultkey', name: '总仓钥匙', tag: 'travel', outside: { on: 'act', fx: [{ op: 'relic' }] } },
].map((relic) => ({ ...relic, boss: true }));
