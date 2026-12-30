/** 霍尔海雅：求索和浮空。安排牌堆顶，攒羽翼，在敌人要出重手的那一回合把它卷上天。 */
import { attack, block, draw, hit, per, power, rule, skill } from './kit.js';

const seek = (n, more = {}) => ({ op: 'seek', n, ...more });
const RANDOM = { to: 'random' };
const AIR = { when: 'foeAfloat' };

export const HEYAK = {
  code: 'heyak',
  id: 'char_4027_heyak',
  name: '霍尔海雅',
  mech: { name: '求索', text: '求索让你翻看牌堆顶，不要的弃掉；看过的牌变成羽翼，花羽翼把敌人卷上天，它就动不了。' },
  talent: { name: '曾有羽翼', text: '她的攻击打中生命高于八成的敌人，羽翼 +1，每张牌一次。' },
  paths: [
    { name: '掐点起风', text: '攒着羽翼，等重击那一回合再吹。' },
    { name: '翻书杀敌', text: '风之所向让求索弃牌本身就是输出。' },
    { name: '掀开就用', text: '安排好牌堆顶，禁书和终焉之书免费连打。' },
  ],
  deck: ['heyak_dart', 'heyak_shut', 'heyak_gust', 'heyak_shut', 'heyak_dart', 'heyak_dust', 'heyak_shut', 'heyak_dart', 'heyak_shut', 'heyak_dart'],

  cards: [
    attack('heyak_dart', '风矢', 1, 0, [hit([6, 7]), seek(1)], { up: { fx: [hit(7), hit(7, AIR), seek(1)] } }),
    skill('heyak_shut', '合卷', 1, 0, [block([5, 6]), seek([2, 3])]),
    skill('heyak_gust', '旋风', 1, 0, [{ op: 'gust', n: 3, less: [0, 1] }]),

    skill('heyak_seek', '但为求索', 0, 1, [seek([3, 5]), draw(1)], { skill: true }),
    skill('heyak_index', '索引', 1, 1, [{ op: 'index', n: 4, take: [1, 2] }]),
    skill('heyak_page', '禁书一页', 1, 1, [{ op: 'page', n: [2, 4] }]),
    skill('heyak_note', '旁注', 0, 1, [{ op: 'plume', n: 1 }, { op: 'note' }], { up: { fx: [{ op: 'plume', n: 1 }, draw(1), { op: 'note' }] } }),
    attack('heyak_proof', '论证', 1, 1, [{ op: 'proof', n: 5, more: 4, cards: [1, 2] }]),
    attack('heyak_drop', '坠落', 1, 1, [hit(8), hit(8, { times: 2, ...AIR }), { op: 'ground', ...AIR }], { up: { fx: [hit(8), hit(8, { times: 2, ...AIR })] } }),
    skill('heyak_draft', '气流', 1, 1, [block([4, 5], { per: per('seen', 2) })], { up: { keep: true } }),
    attack('heyak_dust', '星屑', 1, 1, [hit([2, 3], { ...RANDOM, times: 4, timesPer: per('airborne', 2) })]),
    skill('heyak_night', '长夜读书', 2, 1, [draw(3), { op: 'cutTop', n: [2, 9] }]),

    attack('heyak_stars', '群星逶迤', 2, 2, [hit(4, { ...RANDOM, times: 5, timesPer: per('sifted', 1) })], {
      skill: true, up: { fx: [hit(4, { ...RANDOM, times: 5, timesPer: per('sifted', 1) }), { op: 'plume', n: 3 }] },
    }),
    power('heyak_heading', '风之所向', 1, 2, [rule('heading', '求索每弃掉一张，随机敌人失去 4 点生命', { n: 1 })], {
      up: { fx: [rule('heading', '求索每弃掉一张，随机敌人失去 4 点生命；弃的是攻击牌就改为所有敌人', { n: 2 })] },
    }),
    power('heyak_legacy', '传承终焉', 1, 2, [rule('legacy', '有敌人浮空时，牌的费用 −1，每回合 3 张')], { up: { cost: 0 } }),
    power('heyak_recall', '过目不忘', 1, 2, [rule('recall', '每回合前 {n} 次求索，可以把看到的一张拿到手里', { n: [1, 2] })]),
    power('heyak_reread', '重读', 1, 2, [rule('reread', '每次洗牌，羽翼 +4，下一张牌免费')], { up: { cost: 0 } }),

    attack('heyak_raving', '博览者的狂语', 3, 3, [{ op: 'rave', n: 12 }], {
      skill: true, up: { fx: [{ op: 'rave', n: 12 }, { op: 'liftTop' }] },
    }),
    skill('heyak_finale', '终焉之书', 2, 3, [{ op: 'finale', n: [3, 4] }], { exhaust: true }),
    skill('heyak_ascend', '飞升', 1, 3, [{ op: 'ascend' }], { exhaust: true }),
  ],
};
