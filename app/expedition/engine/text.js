/**
 * 说明文字：由效果数据生成，保证写的和做的一样。
 * 结果是一串片段，字符串原样显示，{ n, base } 是数字；n 和 base 不同说明被攻势、虚弱改过，前端可以变色。
 * 干员机制自己的效果写在 engine/ops/ 的 says 里，env 上带着几个常用的写法。
 */
import { HAND_MAX } from '../content/balance.js';
import { CARDS } from '../content/cards.js';
import { SUMMONS } from '../content/roster.js';
import { RECOVER } from './hand.js';
import './ops/load.js';
import { MECH_SAYS } from './mechs.js';
import { STATUSES } from './statuses.js';
import { face } from './traits.js';
import { conditionOf, countOf, finalHit, growth, scaled, val } from './values.js';

export const number = (n, base = n) => ({ n, base });

/** 目标怎么称呼。敌人的机制用敌人的视角：对手就是玩家。 */
function whom(env, to = 'foe') {
  if (to === 'self') return '自己';
  if (to === 'allies') return '所有敌人';
  if (env.enemy) return '我方';
  return { foe: '目标', foes: '所有敌人', random: '随机一名敌人' }[to];
}

/** 「每有一层反击，」「手里每有一颗子弹，」 */
const perLead = (env, per) => [`${countOf(per.what).text}，`];

function perText(env, per, unit) {
  if (!per) return [];
  const rule = countOf(per.what);
  const n = val(per.n, env.up);
  if (rule.percent) return [`，再加上${rule.text}的 `, number(n), '%'];
  return ['，', rule.text, unit, ' +', number(n)];
}

/** 数值全靠局面的写法：「造成等同于护盾 50% 的伤害」「每有一层反击，造成 2 点伤害」。 */
function byPer(env, fx, verb, unit) {
  const rule = countOf(fx.per.what);
  const n = number(val(fx.per.n, env.up));
  if (rule.percent) return [`${verb}等同于${rule.text} `, n, `% 的${unit}`];
  return [...perLead(env, fx.per), `${verb} `, n, ` 点${unit}`];
}

/** 牌面伤害。live 是当前这一局，给了就把攻势、虚弱、机制倍率和留手成长都算上。 */
function damage(env, n, plus = 0) {
  const base = scaled(n, env) + plus + growth({ card: env.card });
  return env.live ? finalHit(env.live, env.live.battle.me, null, base) : base;
}

const HIT_LEAD = { foe: '造成 ', foes: '对所有敌人造成 ', random: '随机对一名敌人造成 ' };

const WRITERS = {
  hit(env, fx) {
    const lead = env.enemy ? '造成 ' : HIT_LEAD[fx.to || 'foe'];
    const base = scaled(fx.n, env);
    const times = val(fx.times, env.up) ?? 1;
    const more = [
      ...(times > 1 ? ['，共 ', number(times), ' 次'] : []),
      ...(fx.timesPer ? [`，${countOf(fx.timesPer.what).text}，再来 `, number(val(fx.timesPer.n, env.up)), ' 次'] : []),
      ...(fx.pierce ? ['，无视护盾'] : []),
      ...(fx.onHit || []).flatMap((item) => ['，每次命中施加 ', number(val(item.n, env.up)), ` 层${STATUSES[item.id].name}`]),
    ];
    if (!base) return [...byPer(env, fx, lead.trim(), '伤害'), ...more];
    if (times === 0) {
      const each = val(fx.timesPer.n, env.up);
      return [`${countOf(fx.timesPer.what).text}，${lead}`, number(damage(env, fx.n), base), ' 点伤害', ...(each > 1 ? [' ', number(each), ' 次'] : [])];
    }
    return [fx.when && !env.enemy ? `再${lead}` : lead, number(damage(env, fx.n), base), ' 点伤害', ...more, ...perText(env, fx.per, '，伤害')];
  },
  block(env, fx) {
    const base = scaled(fx.n, env);
    return base ? [fx.when ? '再获得 ' : '获得 ', number(base + growth({ card: env.card }), base), ' 点护盾', ...perText(env, fx.per, '，护盾')] : byPer(env, fx, '获得', '护盾');
  },
  heal(env, fx) {
    const base = scaled(fx.n, env);
    return base ? [fx.when ? '再回复 ' : '回复 ', number(base), ' 点生命', ...perText(env, fx.per, '，回复')] : byPer(env, fx, '回复', '生命');
  },
  lose(env, fx) {
    const n = val(fx.n, env.up);
    return n ? [whom(env, fx.to), '失去 ', number(n), ' 点生命', ...perText(env, fx.per, '，')] : byPer(env, fx, `${whom(env, fx.to)}失去`, '生命');
  },
  status(env, fx) {
    const to = fx.to || 'foe';
    let lead = `对${whom(env, to)}施加 `;
    if (to === 'self') lead = '获得 ';
    else if (to === 'foe' && !env.enemy) lead = '施加 ';
    const n = val(fx.n, env.up);
    const { name } = STATUSES[fx.id];
    return n ? [lead, number(n), ` 层${name}`, ...perText(env, fx.per, `，${name}`)] : [...perLead(env, fx.per), lead, number(val(fx.per.n, env.up)), ` 层${name}`];
  },
  draw(env, fx) {
    const n = val(fx.n, env.up);
    return n ? ['抽 ', number(n), ' 张牌', ...(fx.per ? ['，', countOf(fx.per.what).text, '，多抽 ', number(val(fx.per.n, env.up)), ' 张'] : [])] : [...perLead(env, fx.per), '抽 ', number(val(fx.per.n, env.up)), ' 张牌'];
  },
  energy(env, fx) {
    const n = val(fx.n, env.up);
    if (!n) return [...perLead(env, fx.per), '获得 ', number(val(fx.per.n, env.up)), ' 点费用'];
    return [n > 0 ? '获得 ' : '减少 ', number(Math.abs(n)), ' 点费用'];
  },
  cleanse: () => ['清除自己的减益'],
  burst: (env, fx) => [`立刻结算${whom(env, fx.to)}的灼燃`, ...(val(fx.n, env.up) > 1 ? [' ', number(val(fx.n, env.up)), ' 次'] : [])],
  spread: (env, fx) => [`把目标身上的${STATUSES[fx.id].name}同样给其他敌人挂上`],
  amplify: (env, fx) => [`${whom(env, fx.to)}的${STATUSES[fx.id].name}变为 `, number(val(fx.n, env.up)), ' 倍'],
  shatter: (env, fx) => [`打掉${whom(env, fx.to)}的护盾和装甲`],
  slay: (env, fx) => [`${whom(env, fx.to)}生命不高于 `, number(val(fx.n, env.up)), '% 就直接倒下，首领除外'],
  stun: (env, fx) => [`${whom(env, fx.to)}跳过下一次行动，首领除外`],
  supply: (env, fx) => ['获得 ', number(val(fx.n, env.up)), ' 点补给'],
  call: () => ['叫来同伴'],

  pick(env, fx) {
    const n = val(fx.n, env.up);
    let count = [' ', number(n), ' 张手牌'];
    if (fx.upTo) count = n >= HAND_MAX ? ['任意张手牌'] : ['最多 ', number(n), ' 张手牌'];
    const text = {
      discard: ['弃掉', ...count],
      exhaust: ['消耗', ...count],
      keep: ['选', ...count, '，保留到下回合'],
      stage: ['选', ...count, '，保留到下回合，费用 −', number(val(fx.by, env.up))],
      cut: ['选', ...count, '，费用 −', number(val(fx.by, env.up))],
      hone: ['选', ...count, '，本场精修'],
      copy: ['选', ...count, '，复制一份（不带芯片）'],
      top: ['把', ...count, '放回抽牌堆顶'],
    };
    return text[fx.mode];
  },
  discard: (env, fx) => (fx.how === 'all' ? ['弃光手牌'] : ['随机弃掉 ', number(val(fx.n, env.up)), ' 张手牌']),
  burnHand: () => ['消耗全部手牌'],
  create: (env, fx) => ['获得 ', number(val(fx.n, env.up)), ` 张${CARDS.get(fx.card).name}`],
  add: (env, fx) => ['往弃牌堆塞入 ', number(fx.n), ` 张${CARDS.get(fx.card).name}`],
  recover: (env, fx) => ['从弃牌堆顶拿回 ', number(val(fx.n, env.up)), ` 张${fx.only ? RECOVER[fx.only].text : ''}牌`],
  cut: (env, fx) => [`${fx.how === 'all' ? '手里的牌' : '随机一张手牌'}这次费用 −`, number(val(fx.n, env.up))],
  discount: (env, fx) => [`本回合下一张${{ attack: '攻击', skill: '技巧' }[fx.kind] || ''}牌费用 −`, number(val(fx.n, env.up))],
  hone: (env, fx) => (fx.how === 'all' ? ['手牌全部精修，只管本场'] : ['随机精修 ', number(val(fx.n, env.up)), ' 张手牌，只管本场']),

  summon: (env, fx) => ['叫出 ', number(val(fx.n, env.up) ?? 1), ` 个${SUMMONS.get(fx.unit).name}`],
  empower: (env, fx) => ['所有随从强化 ', number(val(fx.n, env.up))],
  command: (env, fx) => ['所有随从立刻行动 ', number(val(fx.n, env.up)), ' 次'],

  aura: (env, fx) => [...({ turn: ['本回合内，'], next: ['到下回合开始前，'] }[fx.until] || []), ...triggerParts(env, fx)],
  later: (env, fx) => ['下回合开始时，', ...joined({ ...env, live: null }, fx.fx)],
  rule(env, fx) {
    const [before, after] = fx.text.split('{n}');
    const lead = fx.until ? '本回合内，' : '';
    return after === undefined ? [lead + before] : [lead + before, number(val(fx.n, env.up)), after];
  },
};

const TIMES = {
  battleStart: '战斗开始时',
  turnStart: '每回合开始时',
  turnEnd: '每回合结束时',
  roundEnd: '每回合行动后',
  battleEnd: '战斗胜利后',
  play: '每打出一张牌',
  playAttack: '每打出一张攻击牌',
  playSkill: '每打出一张技巧牌',
  playPower: '每打出一张持续牌',
  playToken: '每打出一张小牌',
  discard: '每因效果弃掉一张牌',
  nimble: '每当灵动牌自动打出',
  exhaust: '每消耗一张牌',
  create: '每次生成小牌',
  shuffle: '每次洗牌',
  kill: '每击倒一名敌人',
  struck: '每打中一段',
  debuff: '每次给敌人施加减益',
  hurt: '每次失去生命',
  taken: '每挨一段攻击',
  blocked: '护盾挡下攻击时',
  dodge: '每闪开一段攻击',
  guard: '每次获得护盾',
  heal: '每次回复生命',
  summon: '每叫出一个随从',
  summonAct: '随从每行动一次',
  allyDown: '每有一个随从离场',
  boom: '每有一颗炸弹爆炸',
  plant: '每埋一颗炸弹',
  sword: '每攒 1 点剑势',
  shots: '每打出一颗子弹',
};
const EVERY = {
  turnStart: ['每 ', ' 回合'],
  roundEnd: ['每 ', ' 回合'],
  play: ['每打出 ', ' 张牌'],
  playAttack: ['每打出 ', ' 张攻击牌'],
  playSkill: ['每打出 ', ' 张技巧牌'],
  discard: ['每因效果弃掉 ', ' 张牌'],
  exhaust: ['每消耗 ', ' 张牌'],
  sword: ['每攒 ', ' 点剑势'],
  shots: ['每打出 ', ' 颗子弹'],
  taken: ['每挨 ', ' 段攻击'],
  kill: ['每击倒 ', ' 名敌人'],
  shuffle: ['每洗 ', ' 次牌'],
  nimble: ['灵动牌每自动打出 ', ' 次'],
  struck: ['每打中 ', ' 段'],
  debuff: ['每给敌人施加 ', ' 次减益'],
  hurt: ['每失去 ', ' 次生命'],
  guard: ['每获得 ', ' 次护盾'],
  heal: ['每回复 ', ' 次生命'],
  summonAct: ['随从每行动 ', ' 次'],
  plant: ['每埋 ', ' 颗炸弹'],
};

/** 干员机制可以补自己的时机怎么写：{ 代号: 文字 }、{ 代号: [前, 后] }。 */
export function nameTimes(times = {}, every = {}) {
  Object.assign(TIMES, times);
  Object.assign(EVERY, every);
}

const whenOf = (fx) => (fx.op === 'aura' ? undefined : fx.when);
const STANDALONE = new Set(['aura', 'rule', 'later']);

/** 持续效果和带条件的效果各自成句，免得分不清管到哪里；条件相同的连着写，只说一遍。 */
function joined(env, list) {
  return list.flatMap((fx, index) => {
    const last = list[index - 1];
    // 持续效果的条件是触发时才看的，写在触发那句里。
    const when = whenOf(fx);
    const same = last && whenOf(last) === when;
    const apart = last && (!same || STANDALONE.has(last.op) || STANDALONE.has(fx.op));
    return [
      ...(last ? [apart ? '。' : '，'] : []),
      ...(when && !same ? [`${conditionOf(when).text}，`] : []),
      ...(WRITERS[fx.op] || MECH_SAYS[fx.op])(env, fx),
    ];
  });
}

/** 触发类：时机、条件、次数限制，然后是效果。 */
export function triggerParts(given, trigger) {
  const env = envOf({ ...given, live: null, card: null });
  const every = val(trigger.every, env.up);
  const [before, after] = EVERY[trigger.on] || [];
  return [
    ...(every ? [before, number(every), after] : [TIMES[trigger.on]]),
    ...(trigger.when ? [`，${conditionOf(trigger.when).text}`] : []),
    '，',
    ...joined(env, trigger.fx),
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

/** 写说明和要点时用的环境，带上常用的写法。 */
export function envOf(env) {
  const out = { up: false, power: 1, live: null, card: null, enemy: false, ...env, number };
  out.whom = (to) => whom(out, to);
  out.perLead = (per) => perLead(out, per);
  out.damage = (n, plus) => damage(out, n, plus);
  return out;
}

/** 写在最前面的词条。 */
const TRAITS = { nimble: '灵动', keep: '保留' };

/** 一张牌的说明。live 传进当前这一局时，伤害按攻势和虚弱算好。 */
export function cardParts(card, live = null) {
  const def = face(card);
  if (def.unplayable) return ['打不出去，只会占手牌。'];
  const env = envOf({ up: card.up, power: card.power, live, card });
  const cheaper = def.cheaper ? ['。', `${countOf(def.cheaper.what).text}，费用 −`, number(val(def.cheaper.n, card.up))] : [];
  const grow = def.grow ? ['。每在手里留一回合，数值 +', number(def.grow)] : [];
  return finish([
    ...Object.entries(TRAITS).filter(([id]) => def[id]).map(([, name]) => `${name}。`),
    ...joined(env, def.fx), ...cheaper, ...grow, ...(def.exhaust ? ['。消耗'] : []),
  ]);
}

export const triggerText = (trigger, env = {}) => plain(finish(triggerParts(env, trigger)));

