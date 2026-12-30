/** W：炸弹。提前埋下，算准哪一回合一起炸。 */
import { all, attack, aura, block, draw, energy, hit, inflict, later, per, power, rule, skill } from './kit.js';

const plant = (n, left, more = {}) => ({ op: 'plant', n, left, ...more });

export const W = {
  code: 'w',
  id: 'char_113_cqbw',
  name: 'W',
  mech: { name: '炸弹', text: '炸弹挂在敌人身上，你的回合结束时倒数，到 0 就炸。敌人先倒下，炸弹会掉给别人。' },
  talent: { name: '落井下石', triggers: [{ on: 'boom', limit: 1, fx: [inflict('bind', 1), later(energy(1), draw(1))] }] },
  paths: [
    { name: '一起炸', text: '延时、转手，把炸弹攒到同一回合。' },
    { name: '随埋随炸', text: '用引爆和遥控器，不等倒数。' },
    { name: '炸个没完', text: '恶作剧和塑性炸药，一颗连着一颗。' },
  ],
  deck: ['w_grenade', 'w_ambush', 'w_jack', 'w_gift', 'w_look', 'w_grenade', 'w_ambush', 'w_jack', 'w_ambush', 'w_grenade'],

  cards: [
    attack('w_grenade', '榴弹', 1, 0, [hit([8, 11]), draw(1, { when: 'foeBombed' })]),
    skill('w_ambush', '设伏', 1, 0, [block([8, 10]), block([5, 6], { when: 'anyBomb' })]),
    skill('w_jack', '惊吓盒子', 1, 0, [plant([17, 22], 2)], { skill: true }),

    skill('w_chain', '连环雷', 1, 1, [plant([6, 8], 1, { times: 3, spread: true })]),
    attack('w_gift', '小礼物', 0, 1, [hit([4, 5]), plant([8, 10], 1)]),
    skill('w_now', '提前引爆', 0, 1, [{ op: 'detonate' }], { up: { fx: [{ op: 'detonate' }, draw(1)] } }),
    skill('w_pass', '转手', 0, 1, [{ op: 'handOver', n: [3, 5] }, draw(1)]),
    skill('w_delay', '再等一下', 1, 1, [{ op: 'delay', n: [6, 9] }, draw(1)]),
    skill('w_defuse', '剪线', 0, 1, [{ op: 'defuse' }, energy(0, { per: per('defused', 1) }), draw(0, { per: per('defused', [1, 2]) })]),
    skill('w_run', '先跑了', 1, 1, [block(6, { per: per('bombs', [3, 4]) })]),
    attack('w_heart', '红桃 K', 1, 1, [hit([5, 7]), inflict('bind', 1)], { skill: true, up: { fx: [hit(7), inflict('bind', 2)] } }),
    skill('w_look', '看这边', 1, 1, [draw(2), plant([7, 10], 1, { to: 'random' })]),

    skill('w_minid12', '人人有份', 1, 2, [plant([11, 14], 2, { to: 'foes' })]),
    attack('w_sweep', '大扫除', 1, 2, [all([6, 8], { per: per('bombs', [3, 4]) })]),
    power('w_splash', '塑性炸药', 1, 2, [rule('splash', '炸弹会波及其他敌人，造成一半伤害', { short: '爆炸波及一半' })], { up: { cost: 0 } }),
    power('w_prank', '恶作剧', 1, 2, [rule('prank', '炸弹爆炸后，原地再留一颗一半伤害的', { short: '炸完再留一颗' })], { up: { cost: 0 } }),
    power('w_timer', '倒计时爱好者', 1, 2, [aura('boom', [draw(1)], { limit: 3 })], { up: { cost: 0 } }),
    power('w_remote', '遥控器', 1, 2, [rule('remote', '每回合第一次打中有炸弹的敌人时，引爆最快要爆的那颗', { short: '首次命中引爆' })], { up: { cost: 0 } }),

    skill('w_d12', 'D12', 3, 3, [plant(8, 2, { to: 'random', times: [6, 8] })], { skill: true }),
    skill('w_dawn', '爆裂黎明', 2, 3, [{ op: 'detonate', to: 'foes', rate: 2 }], { skill: true, exhaust: true, up: { exhaust: false } }),
    skill('w_game', '游戏时间', 1, 3, [aura('play', [plant([5, 7], 2, { to: 'random' })], { until: 'turn' })], { exhaust: true }),
  ],
};
