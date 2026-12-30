/**
 * 小牌面的要点。代价、条件、持续都要写出来，免得只看小牌选错。每条 { id 图标, label, scope, n, base, times, lead, plus, cost }：
 * lead 是写在前面的「若」「每回合」，scope 是「全体」「随机」「穿透」，plus 表示还会随局面增加，percent 表示 n 是百分比，cost 表示这是代价。
 * short 表示 label 是整句短说明（效果上写的 short，8 字以内），手牌再小也不能省。
 * 手牌小，label 会省掉，其余的任何时候都写。n 和 base 不同说明被攻势、虚弱改过；没有数字的（净化、引爆）n 是 null。
 */
import { CARDS } from '../content/cards.js';
import { SUMMONS } from '../content/roster.js';
import { MECH_BRIEFS } from './mechs.js';
import { STATUSES } from './statuses.js';
import { envOf } from './text.js';
import { face } from './traits.js';
import { countOf, scaled, val } from './values.js';

const SCOPE = { foes: '全体', random: '随机' };
const scopeOf = (fx) => SCOPE[fx.to] || (fx.pierce ? '穿透' : '');
/** 写了对谁就不再写「伤害」，图标和颜色已经说明是伤害。 */
const hitLabel = (fx) => (scopeOf(fx) ? '' : '伤害');
/** 数值全靠局面的，写随局面增加的那个数。 */
const amount = (env, fx) => val(fx.n, env.up) || val(fx.per?.n, env.up) || 0;

const PICK_LABEL = { discard: '弃牌', exhaust: '耗牌', keep: '留牌', stage: '留牌', cut: '减费', hone: '精修', copy: '复制', top: '放回' };

const BRIEFS = {
  hit(env, fx) {
    const base = scaled(fx.n, env);
    const times = val(fx.times, env.up) ?? 1;
    if (!base) return { id: 'hit', label: hitLabel(fx), scope: scopeOf(fx), n: amount(env, fx) };
    return { id: 'hit', label: hitLabel(fx), scope: scopeOf(fx), n: env.damage(fx.n), base, times: Math.max(1, times), plus: Boolean(fx.per || fx.timesPer) };
  },
  block: (env, fx) => ({ id: 'block', label: '护盾', n: scaled(fx.n, env) || amount(env, fx) }),
  heal: (env, fx) => ({ id: 'heal', label: '回复', n: scaled(fx.n, env) || amount(env, fx) }),
  lose: (env, fx) => (fx.to === 'self'
    ? { id: 'heart', label: '失血', n: amount(env, fx), cost: true }
    : { id: 'hit', label: hitLabel(fx), scope: scopeOf(fx), n: amount(env, fx) }),
  status: (env, fx) => ({ id: fx.id, label: STATUSES[fx.id].name, scope: scopeOf(fx), n: amount(env, fx) }),
  draw: (env, fx) => ({ id: 'draw', label: '抽牌', n: amount(env, fx) }),
  energy: (env, fx) => ({ id: 'energy', label: '费用', n: amount(env, fx) }),
  cleanse: () => ({ id: 'cleanse', label: '净化', n: null }),
  burst: () => ({ id: 'burn', label: '引爆', n: null }),
  spread: (env, fx) => ({ id: fx.id, label: '扩散', n: null }),
  amplify: (env, fx) => ({ id: fx.id, label: '翻倍', n: val(fx.n, env.up) }),
  shatter: () => ({ id: 'block', label: '破盾', n: null }),
  slay: (env, fx) => ({ id: 'hit', label: '处决', n: val(fx.n, env.up) }),
  stun: () => ({ id: 'bind', label: '跳过行动', n: null }),
  supply: (env, fx) => ({ id: 'supply', label: '补给', n: val(fx.n, env.up) }),
  pick: (env, fx) => ({ id: fx.mode, label: PICK_LABEL[fx.mode], n: fx.upTo ? null : val(fx.n, env.up), cost: ['discard', 'exhaust'].includes(fx.mode) }),
  discard: (env, fx) => ({ id: 'discard', label: fx.how === 'all' ? '弃光' : '随机弃', n: fx.how === 'all' ? null : val(fx.n, env.up), cost: true }),
  burnHand: () => ({ id: 'exhaust', label: '耗光', n: null, cost: true }),
  create: (env, fx) => ({ id: 'card', label: CARDS.get(fx.card).name, n: amount(env, fx) }),
  recover: (env, fx) => ({ id: 'recover', label: '拿回', n: val(fx.n, env.up) }),
  cut: (env, fx) => ({ id: 'energy', label: '减费', n: val(fx.n, env.up) }),
  discount: (env, fx) => ({ id: 'energy', label: '下张减费', n: val(fx.n, env.up) }),
  hone: (env, fx) => ({ id: 'refine', label: '精修', n: fx.how === 'all' ? null : val(fx.n, env.up) }),
  summon: (env, fx) => ({ id: 'summon', label: SUMMONS.get(fx.unit).name, n: val(fx.n, env.up) ?? 1 }),
  empower: (env, fx) => ({ id: 'summon', label: '强化', n: val(fx.n, env.up) }),
  command: (env, fx) => ({ id: 'summon', label: '指令', n: val(fx.n, env.up) }),
  rule: (env, fx) => ({ id: 'rule', label: '改规则', n: null }),
};

/** 持续效果的时机，写在要点前面。every 是每几次。 */
const LEADS = {
  turnStart: '每回合', turnEnd: '每回合', battleStart: '开场', play: '出牌', playAttack: '攻击', playSkill: '技巧', heal: '回复时', hurt: '失血时',
  discard: '弃牌', exhaust: '消耗', kill: '击倒', blocked: '挡下时', guard: '得盾时', taken: '挨打时', dodge: '闪开时', boom: '爆炸时',
  sword: '剑势', shots: '子弹', nimble: '灵动时', create: '生成时', struck: '命中时', debuff: '减益时',
};

export const nameLeads = (more) => Object.assign(LEADS, more);

const leadOf = (env, fx) => {
  const every = val(fx.every, env.up);
  const name = LEADS[fx.on] || '持续';
  return every ? `每${every}${name.replace('时', '')}` : name;
};

function item(env, fx, more = {}) {
  const percent = Boolean(fx.per && countOf(fx.per.what).percent && !val(fx.n, env.up));
  const found = (BRIEFS[fx.op] || MECH_BRIEFS[fx.op])(env, fx);
  const words = val(fx.short, env.up);
  const said = words ? { label: words, n: null, base: null, times: 1, plus: false, short: true } : {};
  return { times: 1, lead: '', scope: '', plus: Boolean(fx.per), percent, cost: false, base: found.n, ...found, ...said, ...more };
}

/** 一条效果写成几条要点：持续和延后的把里面的拆开，前面加上时机。 */
function itemsOf(env, fx) {
  if (fx.op !== 'aura' && fx.op !== 'later') return [item(env, fx, fx.when ? { lead: '若' } : {})];
  const lead = fx.op === 'later' ? '下回合' : leadOf(env, fx);
  return fx.fx.flatMap((inner) => itemsOf({ ...env, live: null }, inner).map((one) => ({ ...one, lead })));
}

/** 一张牌的要点，代价排在最前。live 传进当前这一局时，伤害按攻势和虚弱算好。 */
export function briefOf(card, live = null) {
  const def = face(card);
  const env = envOf({ up: card.up, power: card.power, live, card });
  const out = [];
  let main = null;
  for (const fx of def.fx) {
    if (fx.when && main?.fx.op === fx.op && main.fx.to === fx.to && main.fx.id === fx.id) {
      main.item.plus = true; // 「再造成」「再获得」：并进前面那个数，后面带加号
      continue;
    }
    const items = itemsOf(env, fx);
    out.push(...items);
    main = { fx, item: items[0] };
  }
  return [...out.filter((one) => one.cost), ...out.filter((one) => !one.cost)];
}
