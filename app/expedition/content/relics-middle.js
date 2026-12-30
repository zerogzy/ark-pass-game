/** 缪尔赛思、霍尔海雅、圣聆初雪、羽毛笔、死芒、蓝毒各自的收藏品，本人在队里才会出现。写法见 relics.js。 */
const status = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const draw = (n) => ({ op: 'draw', n });
const energy = (n) => ({ op: 'energy', n });
const block = (n) => ({ op: 'block', n });
const lose = (n, to = 'foes') => ({ op: 'lose', n, to });
const heal = (n) => ({ op: 'heal', n });
const later = (...fx) => ({ op: 'later', fx });
const plume = (n) => ({ op: 'plume', n });
const snow = (n) => ({ op: 'snow', n });
const own = (needs, tag, list) => list.map((relic) => ({ needs, tag, ...relic }));

export const MIDDLE_RELICS = [
  { id: 'doorbell', name: '没人应的门铃', needs: ['mlyss', 'necras'], tag: 'summon', triggers: [{ on: 'summon', limit: 1, fx: [draw(1)] }] },
  ...own('mlyss', 'summon', [
    { id: 'vial', name: '备用水样', triggers: [{ on: 'summon', fx: [block(3)] }] },
    { id: 'terrarium', name: '生态瓶', triggers: [{ on: 'allyDown', fx: [lose(3), later(draw(1))] }] },
    { id: 'lab_card', name: '主任的门禁卡', triggers: [{ on: 'turnEnd', when: 'hasFlow', fx: [{ op: 'mend', n: 2 }] }] },
    { id: 'ripple', name: '涟漪', triggers: [{ on: 'turnStart', every: 4, fx: [{ op: 'moreReplay', n: 1 }] }] },
  ]),
  ...own('heyak', 'control', [
    { id: 'bookmark', name: '羽毛书签', triggers: [{ on: 'turnStart', every: 3, fx: [plume(1)] }] },
    { id: 'marginalia', name: '密密麻麻的脚注', tag: 'discard', triggers: [{ on: 'discard', every: 4, limit: 1, fx: [plume(1), draw(1)] }] },
    { id: 'vane', name: '风向标', triggers: [{ on: 'playAttack', when: 'foeAfloat', every: 3, limit: 1, fx: [energy(1)] }] },
    { id: 'monocle', name: '单片镜', tag: 'discard', triggers: [{ on: 'shuffle', fx: [plume(2), lose(4)] }] },
  ]),
  ...own('sbell', 'control', [
    { id: 'snow_globe', name: '雪景球', triggers: [{ on: 'turnStart', every: 3, fx: [snow(1)] }] },
    { id: 'wool', name: '羊毛毯', triggers: [{ on: 'turnEnd', when: 'quiet', fx: [block(2)] }] },
    { id: 'clapper', name: '冻住的铃舌', triggers: [{ on: 'struck', when: 'foeFrozen', limit: 1, fx: [lose(4)] }] },
    { id: 'sled', name: '旧雪橇', triggers: [{ on: 'playSkill', every: 5, fx: [snow(1), draw(1)] }] },
  ]),
  ...own('crow', 'heal', [
    { id: 'inkwell', name: '见底的墨水瓶', triggers: [{ on: 'kill', limit: 1, fx: [{ op: 'ink' }, draw(1)] }] },
    { id: 'quill', name: '写秃的笔', triggers: [{ on: 'heal', limit: 2, fx: [block(1)] }] },
    { id: 'receipt', name: '签过字的收条', triggers: [{ on: 'playAttack', when: 'anyLow', every: 4, limit: 1, fx: [energy(1)] }] },
    { id: 'whetsteel', name: '镰刀磨石', triggers: [{ on: 'struck', every: 8, fx: [heal(1)] }] },
  ]),
  ...own('necras', 'summon', [
    { id: 'lantern', name: '引魂灯', tag: 'exhaust', triggers: [{ on: 'exhaust', every: 5, fx: [{ op: 'send' }] }] },
    { id: 'bone_dice', name: '骨头骰子', triggers: [{ on: 'summonAct', every: 6, fx: [later(energy(1))] }] },
    { id: 'ribbon', name: '黑丝带', triggers: [{ on: 'allyDown', fx: [block(3)] }] },
    { id: 'guestbook', name: '吊唁簿', triggers: [{ on: 'summon', fx: [lose(1)] }] },
  ]),
  ...own('bluep', 'debuff', [
    { id: 'rubber_glove', name: '厚橡胶手套', triggers: [{ on: 'debuff', every: 4, limit: 1, fx: [draw(1)] }] },
    { id: 'perfume', name: '太浓的香水', triggers: [{ on: 'turnStart', every: 3, fx: [{ op: 'venom', n: 1, to: 'foes' }] }] },
    { id: 'keep_off', name: '“请勿触碰”告示', triggers: [{ on: 'taken', limit: 2, fx: [{ op: 'venom', n: 2 }] }] },
    { id: 'arrowhead', name: '淬过的箭头', triggers: [{ on: 'struck', when: 'foePoisoned', every: 10, fx: [status('vulnerable', 1, 'foe'), { op: 'hop', n: 1 }] }] },
  ]),
];
