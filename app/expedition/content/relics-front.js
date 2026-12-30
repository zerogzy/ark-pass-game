/** 德克萨斯、能天使、W、陈、星熊、史尔特尔各自的收藏品，本人在队里才会出现。写法见 relics.js。 */
const status = (id, n, to = 'self') => ({ op: 'status', id, n, to });
const draw = (n) => ({ op: 'draw', n });
const energy = (n) => ({ op: 'energy', n });
const block = (n) => ({ op: 'block', n });
const lose = (n, to = 'foes') => ({ op: 'lose', n, to });
const heal = (n) => ({ op: 'heal', n });
const later = (...fx) => ({ op: 'later', fx });
const sword = (n) => ({ op: 'sword', n });
const plant = (n, left, to = 'random') => ({ op: 'plant', n, left, to });
const own = (needs, tag, list) => list.map((relic) => ({ needs, tag, ...relic }));

export const FRONT_RELICS = [
  ...own('texas', 'discard', [
    { id: 'spare_key', name: '备用车钥匙', triggers: [{ on: 'nimble', every: 4, limit: 1, fx: [energy(1)] }] },
    { id: 'raincoat', name: '雨夜的外套', triggers: [{ on: 'nimble', limit: 2, fx: [block(3)] }] },
    { id: 'rain_shard', name: '剑雨残片', text: '每场战斗前 3 次自动打出的灵动牌打两遍。' },
    { id: 'wolf_tag', name: '磨花的狼牌', text: '回合结束时，灵动牌留在手里。' },
  ]),
  ...own('exusiai', 'many', [
    { id: 'halo', name: '备用光环', triggers: [{ on: 'shots', every: 7, limit: 1, fx: [energy(1)] }] },
    { id: 'pie_box', name: '苹果派纸盒', triggers: [{ on: 'turnStart', fx: [{ op: 'load', n: 1 }] }] },
    { id: 'tracer_belt', name: '曳光弹带', triggers: [{ on: 'shots', every: 4, fx: [lose(3)] }] },
    { id: 'shell_bag', name: '捡弹壳的布袋', tag: 'discard', triggers: [{ on: 'shuffle', fx: [{ op: 'load', n: 2 }] }] },
  ]),
  ...own('w', 'bomb', [
    { id: 'cap', name: '玩具雷管', triggers: [{ on: 'boom', limit: 1, fx: [energy(1)] }] },
    { id: 'nails', name: '一把钉子', triggers: [{ on: 'boom', fx: [status('vulnerable', 1, 'foes')], limit: 1 }] },
    { id: 'music_box', name: '定时音乐盒', triggers: [{ on: 'turnStart', every: 2, fx: [plant(6, 1)] }] },
    { id: 'red_wire', name: '剪剩的红线', triggers: [{ on: 'plant', every: 3, limit: 1, fx: [draw(1)] }] },
    { id: 'clown_nose', name: '小丑鼻子', triggers: [{ on: 'taken', limit: 1, fx: [plant(4, 1, 'foe')] }] },
    { id: 'joker', name: '划烂的鬼牌', tag: 'bomb', triggers: [{ on: 'discard', limit: 1, fx: [plant(6, 1)] }] },
  ]),
  ...own('chen', 'sword', [
    { id: 'tassel', name: '褪色剑穗', text: '拔刀后剑势留下 2 点。' },
    { id: 'herbal_tea', name: '廿四味凉茶', triggers: [{ on: 'sword', every: 8, fx: [block(4)] }] },
    { id: 'badge', name: '督察证', triggers: [{ on: 'playSkill', every: 3, fx: [sword(2)] }] },
    { id: 'oilcloth', name: '擦刀布', triggers: [{ on: 'turnEnd', when: 'sword5', fx: [later(draw(1))] }] },
    { id: 'umbrella', name: '红伞', triggers: [{ on: 'struck', every: 10, limit: 1, fx: [energy(1)] }] },
    { id: 'photo', name: '警校合照', triggers: [{ on: 'kill', fx: [sword(2)] }] },
  ]),
  ...own('hoshiguma', 'block', [
    { id: 'sake', name: '半瓶清酒', triggers: [{ on: 'guard', every: 4, fx: [status('thorns', 1)] }] },
    { id: 'geta', name: '断齿木屐', triggers: [{ on: 'blocked', when: 'wholeBlock', limit: 1, fx: [later(energy(1))] }] },
    { id: 'shimenawa', name: '注连绳', triggers: [{ on: 'taken', limit: 2, fx: [block(2)] }] },
    { id: 'helmet', name: '摩托头盔', triggers: [{ on: 'turnStart', when: 'block8', fx: [{ op: 'lose', n: 0, to: 'foes', per: { what: 'block', n: 20 } }] }] },
  ]),
  ...own('surtr', 'blood', [
    { id: 'popsicle', name: '啃剩的冰棍棍', triggers: [{ on: 'hurt', every: 3, fx: [heal(2)] }] },
    { id: 'burnt_page', name: '烧焦的日记', triggers: [{ on: 'turnStart', when: 'inDusk', every: 2, fx: [draw(1)] }] },
    { id: 'stopped_watch', name: '停在黄昏的表', triggers: [{ on: 'kill', when: 'inDusk', fx: [status('strength', 1), energy(1)] }] },
    { id: 'ember_jar', name: '余烬罐', triggers: [{ on: 'turnStart', when: 'lowHp', fx: [status('strength', 1)] }] },
  ]),
];
