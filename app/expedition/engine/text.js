/**
 * 说明文字：由效果数据生成，保证写的和做的一样。
 * 结果是一串片段，字符串原样显示，{ n, base } 是数字；n 和 base 不同说明被攻势、虚弱改过，前端可以变色。
 */
import { CARDS } from '../content/cards.js';
import { STATUSES } from '../content/keywords.js';
import { CONDITIONS, COUNTS, finalHit, scaled, val } from './values.js';

const number = (n, base = n) => ({ n, base });

/** 目标怎么称呼。敌人的机制用敌人的视角：对手就是玩家。 */
function whom(env, to = 'foe') {
  if (to === 'self') return '自己';
  if (to === 'allies') return '所有敌人';
  if (env.enemy) return '我方';
  return { foe: '目标', foes: '所有敌人', random: '随机一名敌人' }[to];
}

function perText(env, per, unit) {
  if (!per) return [];
  const rule = COUNTS[per.what];
  const n = val(per.n, env.up);
  if (rule.percent) return ['，再加上当前', rule.text, '的 ', number(n), '%'];
  return ['，', rule.text, unit, ' +', number(n)];
}

const WRITERS = {
  hit(env, fx) {
    const base = scaled(fx.n, env);
    const n = env.live ? finalHit(env.live, env.live.battle.me, null, base) : base;
    const times = val(fx.times, env.up) || 1;
    const lead = { foe: '造成 ', foes: '对所有敌人造成 ', random: '随机对一名敌人造成 ' }[fx.to || 'foe'];
    return [
      fx.when ? `再${lead}` : lead, number(n, base), ' 点伤害',
      ...(times > 1 ? ['，共 ', number(times), ' 次'] : []),
      ...(fx.pierce ? ['，无视护盾'] : []),
      ...perText(env, fx.per, '，伤害'),
    ];
  },
  block: (env, fx) => ['获得 ', number(scaled(fx.n, env)), ' 点护盾', ...perText(env, fx.per, '，护盾')],
  heal: (env, fx) => ['回复 ', number(scaled(fx.n, env)), ' 点生命'],
  lose: (env, fx) => [whom(env, fx.to), '失去 ', number(val(fx.n, env.up)), ' 点生命'],
  status(env, fx) {
    const to = fx.to || 'foe';
    let lead = `对${whom(env, to)}施加 `;
    if (to === 'self') lead = '获得 ';
    else if (to === 'foe' && !env.enemy) lead = '施加 ';
    return [lead, number(val(fx.n, env.up)), ` 层${STATUSES[fx.id].name}`];
  },
  draw: (env, fx) => ['抽 ', number(val(fx.n, env.up)), ' 张牌'],
  energy: (env, fx) => ['获得 ', number(val(fx.n, env.up)), ' 点费用'],
  cleanse: () => ['清除自己的减益'],
  burst: (env, fx) => ['立刻结算一次', whom(env, fx.to), '的灼燃'],
  toss: (env) => [env.pick.mode === 'exhaust' ? '消耗 ' : '弃掉 ', number(env.pick.n), ' 张手牌'],
  add: (env, fx) => ['往弃牌堆塞入 ', number(fx.n), ` 张${CARDS.get(fx.card).name}`],
  aura: (env, fx) => triggerParts(env, fx),
};

const TIMES = {
  battleStart: '战斗开始时',
  turnStart: '每回合开始时',
  turnEnd: '每回合结束时',
  roundEnd: '每回合行动后',
  battleEnd: '战斗胜利后',
  play: '打出牌后',
  playAttack: '打出攻击牌后',
  playSkill: '打出技巧牌后',
  discard: '每因效果弃掉一张牌',
  exhaust: '每消耗一张牌',
  shuffle: '每次洗牌时',
  kill: '每击倒一名敌人',
  hurt: '失去生命时',
  heal: '回复生命时',
};
const EVERY = {
  turnStart: (n) => ['每 ', n, ' 回合'],
  roundEnd: (n) => ['每 ', n, ' 回合'],
  play: (n) => ['每打出 ', n, ' 张牌'],
  playAttack: (n) => ['每打出 ', n, ' 张攻击牌'],
  playSkill: (n) => ['每打出 ', n, ' 张技巧牌'],
};

/** 持续效果和带条件的效果各自成句，免得分不清管到哪里；条件相同的连着写，只说一遍。 */
function joined(env, list) {
  return list.flatMap((fx, index) => {
    const last = list[index - 1];
    const same = last && last.when === fx.when;
    const apart = last && (!same || last.op === 'aura' || fx.op === 'aura');
    return [
      ...(last ? [apart ? '。' : '，'] : []),
      ...(fx.when && !same ? [`${CONDITIONS[fx.when].text}，`] : []),
      ...WRITERS[fx.op](env, fx),
    ];
  });
}

/** 触发类：时机、条件、次数限制，然后是效果。 */
export function triggerParts(env, trigger) {
  const every = val(trigger.every, env.up);
  return [
    ...(every ? EVERY[trigger.on](number(every)) : [TIMES[trigger.on]]),
    ...(trigger.when ? [`，${CONDITIONS[trigger.when].text}`] : []),
    '，',
    ...joined({ ...env, live: null }, trigger.fx),
    ...(trigger.limit ? [`（每回合 ${trigger.limit} 次）`] : []),
  ];
}

/** 相邻的字符串并在一起，末尾补句号。 */
export function finish(parts) {
  const out = [];
  for (const part of [...parts, '。']) {
    if (typeof part === 'string' && typeof out.at(-1) === 'string') out[out.length - 1] += part;
    else out.push(part);
  }
  return out;
}

export const plain = (parts) => parts.map((part) => (typeof part === 'string' ? part : part.n)).join('');

/** 一张牌的说明。live 传进当前这一局时，伤害按攻势和虚弱算好。 */
export function cardParts(card, live = null) {
  const def = CARDS.get(card.id);
  if (def.unplayable) return ['打不出去，只会占手牌。'];
  const env = { up: card.up, power: card.power, pick: def.pick, live };
  return finish([...joined(env, def.fx), ...(def.exhaust ? ['。消耗'] : [])]);
}

export const triggerText = (trigger, env = {}) => plain(finish(triggerParts({ up: false, power: 1, ...env }, trigger)));
