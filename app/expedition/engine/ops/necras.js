/** 死芒：悲叹的仆役。敌人倒下、牌被消耗都会化成一名，最多三名，满了就升级；可以献祭，也可以只养一个大的。 */
import { askChoice } from '../ask.js';
import { emit, exhaustCard, loseHp, runEffects, targetsOf } from '../effects.js';
import { drawCards, exhaustCards, replaceInHand } from '../hand.js';
import { allyAct, alliesOf, removeAlly, summon } from '../summons.js';
import { face } from '../traits.js';
import { alive, perBonus, val } from '../values.js';

export const SERVANT = 'servant';
const MAX = 3;
/** 每级打多少。 */
const BITE = 3;
/** 生成出来的小牌被消耗，每回合前几张才化成仆役。 */
const TOKEN_FEED = 3;
/** 回光黯淡：生命不足这个比例的敌人，死芒和仆役打得更疼。 */
const DIM = 0.6;
const DIM_BOOST = 1.25;

const stateOf = (battle) => battle.ops.necras;
export const servantsOf = (battle) => alliesOf(battle, SERVANT);
const crowned = (battle) => servantsOf(battle).find((ally) => ally.crown) || null;
const levels = (battle) => servantsOf(battle).reduce((sum, ally) => sum + ally.level, 0);
const highest = (list) => list.reduce((best, ally) => (!best || ally.level > best.level ? ally : best), null);
const lowest = (list) => list.reduce((best, ally) => (!best || ally.level < best.level ? ally : best), null);

function setLevel(ctx, ally, level) {
  ally.level = level;
  emit(ctx, { type: 'ally_level', who: ally.uid, level });
}

/** 噩愿：仆役出现或升级时全场掉血，精修后刚出现的那名马上行动。 */
function mourn(ctx, ally, fresh) {
  const { malice = 0 } = ctx.battle.rules;
  if (!malice) return;
  for (const foe of alive(ctx.battle)) loseHp(ctx, foe, malice > 1 ? 3 : 2, 'effect');
  if (malice > 1 && fresh) allyAct(ctx, ally);
}

/** 多一名仆役；满了就让等级最低的升一级，有加冕的就升它。 */
export function raise(ctx, level = 1) {
  const { battle } = ctx;
  if (battle.over) return;
  const all = servantsOf(battle);
  if (all.length < MAX) {
    const ally = summon(ctx, SERVANT, { level });
    if (ally) mourn(ctx, ally, true);
    return;
  }
  const ally = crowned(battle) || lowest(all);
  setLevel(ctx, ally, ally.level + level);
  mourn(ctx, ally, false);
}

/** 献祭等级最高的一名，返回它的等级；没有可献祭的返回 0。不得安息时它降到 1 级留下。 */
function sacrifice(ctx) {
  const { battle } = ctx;
  const state = stateOf(battle);
  const ally = highest(servantsOf(battle).filter((item) => !item.crown));
  if (!ally) return 0;
  const { level } = ally;
  emit(ctx, { type: 'sacrifice', who: ally.uid, level });
  if (state.stayed < (battle.rules.restless || 0)) {
    state.stayed += 1;
    setLevel(ctx, ally, 1);
  } else removeAlly(ctx, ally);
  return level;
}

function burnFrom(ctx, pile, cards) {
  const { battle } = ctx;
  battle[pile] = battle[pile].filter((card) => !cards.includes(card));
  cards.forEach((card) => exhaustCard(ctx, card));
}

export const NECRAS_MECH = {
  code: 'necras',
  aimed: ['doom'],

  ops: {
    raise(ctx, fx) {
      const n = val(fx.n, ctx.up) ?? 1;
      for (let i = 0; i < n; i += 1) raise(ctx, (val(fx.level, ctx.up) ?? 1) + perBonus(ctx, fx.per));
    },
    /** 仆役行动一次：加冕的打全体。 */
    gnaw(ctx) {
      const n = BITE * ctx.src.level;
      runEffects(ctx, [{ op: 'hit', n, to: ctx.src.crown ? 'foes' : 'foe' }]);
    },
    /** 献祭一名，等级记在 offered 里；empty 为真时没有仆役就先唤来一名。 */
    offer(ctx, fx) {
      if (val(fx.empty, ctx.up) && !servantsOf(ctx.battle).some((ally) => !ally.crown)) raise(ctx);
      ctx.offeredLevel = sacrifice(ctx);
    },
    /** 献祭全部：每名对全体造成伤害，献祭了几名记在 offeredCount 里。 */
    offerAll(ctx, fx) {
      let count = 0;
      for (let left = servantsOf(ctx.battle).filter((ally) => !ally.crown).length; left > 0 && !ctx.battle.over; left -= 1) {
        const level = sacrifice(ctx);
        count += 1;
        for (const foe of alive(ctx.battle)) loseHp(ctx, foe, level * val(fx.n, ctx.up), 'effect');
      }
      ctx.offeredCount = count;
    },
    /** 差遣：全部立刻行动，打同一名。 */
    send(ctx) {
      for (const ally of servantsOf(ctx.battle)) allyAct({ ...ctx, focus: ctx.target }, ally);
    },
    /** 消耗弃牌堆最上面几张，精修后自己挑。 */
    dig(ctx, fx, rest) {
      const { battle } = ctx;
      const n = val(fx.n, ctx.up);
      if (!ctx.up || battle.discard.length <= n) {
        burnFrom(ctx, 'discard', battle.discard.slice(-n));
        return null;
      }
      return askChoice(ctx, { zone: 'look', mode: 'dig', text: '选要消耗的牌', cards: [...battle.discard], min: 0, max: n }, rest);
    },
    /** 从消耗堆拿回一张，再打出后又会消耗。悼词不能拿悼词，不然两张会互相拿个没完。 */
    elegy(ctx, fx, rest) {
      const { battle } = ctx;
      const cards = battle.exhaust.filter((card) => !card.token && card.id !== 'necras_elegy');
      if (!cards.length) return null;
      return askChoice(ctx, { zone: 'look', mode: 'elegy', text: '选一张拿回手里', cards, min: 1, max: 1, data: { cut: val(fx.cut, ctx.up) } }, rest);
    },
    /** 折朽、噩梦：目标在几回合内倒下，多唤来几名。 */
    doom(ctx, fx) {
      const mark = { until: ctx.battle.turn + fx.turns - 1, n: val(fx.n, ctx.up) ?? 1, level: val(fx.level, ctx.up) ?? 1 };
      for (const foe of targetsOf(ctx, fx.to)) foe.doom = [...(foe.doom || []), mark];
    },
    crown(ctx, fx) {
      const { battle } = ctx;
      if (!servantsOf(battle).length) raise(ctx);
      const ally = crowned(battle) || highest(servantsOf(battle));
      if (!ally) return;
      ally.crown = true;
      setLevel(ctx, ally, ally.level + (val(fx.n, ctx.up) || 0));
      emit(ctx, { type: 'crown', who: ally.uid });
    },
    /** 冠死以冕：其余仆役并入等级最高的一名。 */
    merge(ctx) {
      const all = servantsOf(ctx.battle);
      const heir = crowned(ctx.battle) || highest(all);
      if (!heir) return;
      let level = heir.level;
      for (const ally of all) {
        if (ally === heir) continue;
        level += ally.level;
        removeAlly(ctx, ally);
      }
      setLevel(ctx, heir, level);
      mourn(ctx, heir, false);
    },
    /** 消耗全部手牌，再抽同样多张；抽到的这回合便宜。 */
    longNight(ctx, fx) {
      const { battle } = ctx;
      const cards = [...battle.hand];
      exhaustCards(ctx, cards);
      const drawn = drawCards(ctx, cards.length);
      const cut = val(fx.cut, ctx.up);
      if (cut) replaceInHand(battle, drawn, (card) => ({ cut: (card.cut || 0) + cut }));
    },
  },

  picks: {
    dig: (ctx, chosen) => burnFrom(ctx, 'discard', ctx.battle.discard.filter((card) => chosen.some((item) => item.uid === card.uid))),
    elegy(ctx, [chosen], ask) {
      if (!chosen) return;
      const { battle } = ctx;
      battle.exhaust = battle.exhaust.filter((card) => card.uid !== chosen.uid);
      battle.hand.push({ ...chosen, cut: ask.data.cut, fading: true });
      ctx.events.push({ type: 'recover', uid: chosen.uid });
    },
  },

  says: {
    raise: (env, fx) => {
      const [n, level] = [val(fx.n, env.up) ?? 1, val(fx.level, env.up) ?? 1];
      const grow = fx.per ? ['，', ...env.perLead(fx.per), '等级 +', env.number(val(fx.per.n, env.up))] : [];
      return ['唤来 ', env.number(n), ' 名仆役', ...(level > 1 ? ['，等级 ', env.number(level)] : []), ...grow];
    },
    gnaw: () => [`造成 ${BITE} × 等级的伤害`],
    offer: (env, fx) => [val(fx.empty, env.up) ? '献祭一名仆役，没有就先唤来一名' : '献祭一名仆役'],
    offerAll: (env, fx) => ['献祭所有仆役，每名让所有敌人失去每级 ', env.number(val(fx.n, env.up)), ' 点生命'],
    send: () => ['所有仆役立刻行动一次，打同一个目标'],
    dig(env, fx) {
      const n = env.number(val(fx.n, env.up));
      return env.up ? ['从弃牌堆选最多 ', n, ' 张牌消耗'] : ['消耗弃牌堆最上面 ', n, ' 张牌'];
    },
    elegy: (env, fx) => ['从消耗堆拿回一张别的牌', ...(env.up ? ['，这次免费'] : ['，费用 −', env.number(val(fx.cut, env.up))]), '，再打出后又会消耗'],
    doom: (env, fx) => {
      const [n, level] = [val(fx.n, env.up) ?? 1, val(fx.level, env.up) ?? 1];
      const when = fx.turns > 1 ? `${fx.turns} 回合内` : '这回合';
      return [`目标${fx.turns > 1 ? ' ' : ''}${when}倒下，多唤来 `, env.number(n), ' 名仆役', ...(level > 1 ? ['，等级 ', env.number(level)] : [])];
    },
    crown: (env, fx) => [
      '等级最高的仆役加冕：别人的升级都归它，它打所有敌人，不会被献祭', ...(val(fx.n, env.up) ? ['。先升 ', env.number(val(fx.n, env.up)), ' 级'] : []),
    ],
    merge: () => ['其余仆役并入等级最高的一名，等级相加'],
    longNight: (env, fx) => ['消耗全部手牌，再抽同样多张', ...(val(fx.cut, env.up) ? ['，费用 −', env.number(val(fx.cut, env.up))] : [])],
  },
  briefs: {
    raise: (env, fx) => ({ id: 'servant', label: '仆役', n: val(fx.n, env.up) ?? 1, plus: Boolean(fx.per) }),
    gnaw: () => ({ id: 'hit', label: '伤害', n: BITE, plus: true }),
    offer: () => ({ id: 'servant', label: '献祭', n: 1, cost: true }),
    offerAll: (env, fx) => ({ id: 'servant', label: '全献祭', n: val(fx.n, env.up), scope: '全体', plus: true }),
    send: () => ({ id: 'servant', label: '全出手', n: null }),
    dig: (env, fx) => ({ id: 'exhaust', label: '耗弃牌', n: val(fx.n, env.up) }),
    elegy: () => ({ id: 'recover', label: '拿回', n: 1 }),
    doom: (env, fx) => ({ id: 'servant', label: '仆役', n: val(fx.n, env.up) ?? 1, lead: '倒下' }),
    crown: () => ({ id: 'servant', label: '加冕', n: null }),
    merge: () => ({ id: 'servant', label: '合一', n: null }),
    longNight: () => ({ id: 'exhaust', label: '换一手', n: null }),
  },

  counts: {
    servants: { text: '每有一名仆役', count: ({ battle }) => servantsOf(battle).length },
    levels: { text: '仆役每有 1 级', count: ({ battle }) => levels(battle) },
    tribute: { text: '它的等级每有 1 级', count: (ctx) => ctx.offeredLevel || 0 },
    offeredCount: { text: '每献祭一名', count: (ctx) => ctx.offeredCount || 0 },
    deepGrave: { text: '消耗堆不少于 8 张时', count: ({ battle }) => (battle.exhaust.length >= 8 ? 1 : 0) },
  },
  conditions: {
    burnt: { text: '若消耗了牌', test: (ctx) => (ctx.tossed || 0) > 0 },
    hasServant: { text: '若场上有仆役', test: ({ battle }) => servantsOf(battle).length > 0 },
  },

  hooks: {
    start: ({ battle }) => { battle.ops.necras = { fed: 0, stayed: 0 }; },
    /** 开场自带一名，对手只有一个首领时也有得用。 */
    battleStart: (ctx) => raise(ctx),
    wake: ({ battle }) => { Object.assign(stateOf(battle), { fed: 0, stayed: 0 }); },
    exhaust(ctx) {
      const state = stateOf(ctx.battle);
      if (ctx.gone?.token) {
        if (state.fed >= TOKEN_FEED) return;
        state.fed += 1;
      }
      raise(ctx);
    },
    /** 悼词拿回来的牌，打完又回到消耗堆。 */
    play(ctx) {
      const { battle } = ctx;
      const card = battle.discard.find((item) => item.uid === ctx.played?.uid && item.fading);
      if (card) burnFrom(ctx, 'discard', [card]);
    },
    kill(ctx) {
      const { battle, target } = ctx;
      raise(ctx);
      for (const { until, n, level } of target.doom || []) {
        if (until >= battle.turn) for (let i = 0; i < n; i += 1) raise(ctx, level);
      }
    },
    damage(ctx, src, target) {
      const mine = src.id === SERVANT || (ctx.actor === ctx.key && src === ctx.battle.me);
      return mine && target && target !== ctx.battle.me && target.hp < target.maxHp * DIM ? { mul: DIM_BOOST } : null;
    },
  },

  view: ({ battle }) => [{
    id: 'servants', name: '仆役', n: servantsOf(battle).length, max: MAX, levels: servantsOf(battle).map((ally) => ally.level),
    text: '我方回合结束时各打一次，伤害是等级的 3 倍。',
  }],
  /** 通用估分已经按随从个数加过分，这里按等级算，个数往回扣。 */
  rate: ({ battle }) => servantsOf(battle).reduce((sum, ally) => sum - 6 + ally.level * (ally.crown ? 8 : 5), 0),
  /** 电脑玩家：掘墓挑起始牌烧，悼词拿最好的回来。 */
  answer(run, ask) {
    const worth = (card) => face(card).tier * 2 + (card.up ? 1 : 0);
    const ranked = [...ask.cards].sort((a, b) => worth(b) - worth(a));
    if (ask.mode === 'dig') return { uids: ranked.filter((card) => worth(card) < 2).slice(0, ask.max).map((card) => card.uid) };
    return { uids: ranked.slice(0, 1).map((card) => card.uid) };
  },
};
