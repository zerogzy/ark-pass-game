/** 首领的收藏品，三选一。每一件都让后面的打法变一个样，不少还带着代价。写法见 relics.js。 */
const status = (id, n) => ({ op: 'status', id, n, to: 'self' });

export const BOSS = [
  { id: 'reactor', name: '过载反应炉', tag: 'any', mods: { energy: 1 }, triggers: [{ on: 'battleStart', fx: [{ op: 'lose', n: 2, to: 'self' }, { op: 'draw', n: 2 }] }] },
  { id: 'backpack', name: '沉重行囊', tag: 'any', mods: { energy: 1, supply: 0.2, restHeal: -0.1 } },
  { id: 'contract', name: '空白契约', tag: 'exhaust', mods: { energy: 1 }, pickup: [{ op: 'noise', n: 1 }] },
  { id: 'recorder', name: '循环磁带', tag: 'discard', mods: { draw: 1 }, triggers: [{ on: 'battleStart', fx: [{ op: 'draw', n: 1 }] }] },
  { id: 'blade', name: '无鞘之刃', tag: 'many', triggers: [{ on: 'battleStart', fx: [status('strength', 1)] }, { on: 'turnStart', fx: [status('strength', 1)] }] },
  { id: 'core', name: '不熄的炉芯', tag: 'debuff', triggers: [{ on: 'turnStart', fx: [{ op: 'status', id: 'burn', n: 3, to: 'foes' }] }] },
  { id: 'bulwark', name: '舰桥隔板', tag: 'block', mods: { keepBlock: 0.5 }, triggers: [{ on: 'battleStart', fx: [{ op: 'block', n: 10 }] }] },
  { id: 'banner', name: '褪色的旗', tag: 'block', triggers: [{ on: 'turnStart', fx: [status('thorns', 1), { op: 'block', n: 3 }] }] },
  { id: 'spring', name: '双头发条', tag: 'any', mods: { restHeal: -0.15 }, text: '每回合的第一张牌打两遍。' },
  { id: 'crown', name: '纸做的王冠', tag: 'any', text: '每回合打出的第一张王牌不花费用。' },
  { id: 'suitcase', name: '合不上的手提箱', tag: 'any', mods: { draw: 1 }, text: '回合结束时，手牌都留下。' },
  { id: 'vaultkey', name: '总仓钥匙', tag: 'travel', outside: { on: 'act', fx: [{ op: 'relic' }] }, mods: { supply: 0.5 } },
].map((relic) => ({ ...relic, boss: true }));
