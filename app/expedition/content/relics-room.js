/** 只从房间里拿到的收藏品，写法同 relics.js，不会随机出现。 */
export const ROOM_RELICS = [
  { id: 'shell', name: '蜕下的壳', tag: 'any', triggers: [{ on: 'battleStart', fx: [{ op: 'lose', n: 7, to: 'foes' }] }] },
  { id: 'oni_mask', name: '裂开的般若面', tag: 'block', triggers: [{ on: 'battleStart', fx: [{ op: 'status', id: 'thorns', n: 3, to: 'self' }] }] },
];
