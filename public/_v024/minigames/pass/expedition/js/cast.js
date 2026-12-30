// 台上的小人：谁站在哪、谁出手、谁挨打。小人怎么画在 units/，站位在 stage-plan.js，这里只做调度。
import { isStill } from '../../play/shell.js?v=20261230-87';
import { modelOf } from './art.js?v=20261230-87';
import { boxOf, field, onField } from './field.js?v=20261230-87';
import { byFront, planStage } from './stage-plan.js?v=20261230-87';
import { pace } from './store.js?v=20261230-87';
import { createUnits } from './units/index.js?v=20261230-87';

/** 从出手到命中最多等这么久，起手长的动作加快播。 */
const CONTACT = 230;
const FASTEST = 3;
/** 冲上去打的职业；其余的站在原地出手。 */
const MELEE = ['warrior', 'tank', 'pioneer', 'special'];


/** view 是舞台（去掉留边的那一块），canvas 铺满它。squad 是四位队员，foes 是敌人数据。 */
export function createCast({ view, canvas, squad, foes }) {
  const units = createUnits(canvas);
  const actors = new Map();
  let plan = null;
  let frame = null;
  let summonIds = [];
  /** 只有一点生命的跟班，画小一号。 */
  const small = new Set();
  let line = foes.map((data) => data.uid);
  const chief = foes.find(({ kind }) => kind === 'boss')?.uid;

  function measure() {
    frame = boxOf(view);
    plan = planStage({ width: frame.width, height: frame.height, rem: field.unit * 100, ops: squad.length, summons: summonIds.map((id) => small.has(id)), foes: line.length, boss: line.indexOf(chief) });
  }

  /** 个头特别大的压到台子放得下的高度；谁都不伸过中线。首领反过来，一律撑到最高。 */
  function fit(actor) {
    const box = units.box(actor.unit);
    const now = actor.unit.scale;
    const { boss = false, wide = 0 } = actor.spot;
    const foe = actor.side === 'foe';
    const tall = box.height / now;
    const inward = (foe ? actor.unit.x - box.x : box.x + box.width - actor.unit.x) / now;
    const most = foe ? plan.tall * 1.06 * actor.size : plan.tall;
    let scale = Math.min(plan.scale * actor.size, most / tall);
    if (boss) scale = Math.min(plan.grand / tall, (wide * 1.3 * now) / box.width);
    else if (foe && line.length > 2) scale = Math.min(scale, (wide * 1.25 * now) / box.width);
    // 武器、尾巴伸出去一点没关系，整个人盖住对面才要缩。
    const space = Math.abs(plan.middle - actor.spot.x) + 0.2 * field.unit * 100;
    actor.scale = Math.max(scale * 0.62, Math.min(scale, space / inward));
    units.set(actor.unit, { ...place(actor.spot), scale: actor.scale });
  }
  const place = ({ x, y }) => ({ x, y });

  function add(id, model, side, spot, { melee = false, size = 1, enter = false } = {}) {
    const unit = units.add(model, { x: spot.x, y: spot.y, scale: plan.scale * size, flip: side === 'foe', enter });
    const actor = { id, unit, side, spot, melee, size, scale: plan.scale * size, gone: false };
    actors.set(id, actor);
    unit.ready.then(() => !actor.gone && fit(actor));
    return actor;
  }

  measure();
  byFront(squad).forEach((member, index) => add(member.id, member.model || member.id, 'op', plan.ops[index], { melee: MELEE.includes(member.profession) }));
  foes.forEach((data, index) => {
    if (data.hp > 0) add(data.uid, modelOf(data), 'foe', plan.foes[index], { size: plan.foes[index].size, melee: data.melee !== false, enter: true });
  });

  /** 被卷上天的敌人离地这么高。 */
  const raised = (spot, aloft) => (aloft ? { ...spot, y: spot.y - 0.34 * field.unit * 100 } : spot);

  function relayout() {
    measure();
    units.resize();
    byFront(squad).forEach((member, index) => {
      actors.get(member.id).spot = plan.ops[index];
    });
    line.forEach((uid, index) => {
      if (!actors.has(uid)) return;
      const actor = actors.get(uid);
      Object.assign(actor, { spot: raised(plan.foes[index], actor.aloft), size: plan.foes[index].size });
    });
    summonIds.forEach((id, index) => {
      actors.get(id).spot = plan.summons[index];
    });
    for (const actor of actors.values()) if (!actor.gone) fit(actor);
    cast.onLayout?.(plan);
  }

  const live = (id) => {
    const actor = actors.get(id);
    return actor && !actor.gone ? actor : null;
  };
  const fast = (ms) => (pace.fast ? ms * 0.55 : ms);

  /** 冲出去一段再回来。 */
  async function dash(actor, reach, out, home) {
    actor.trip = (actor.trip || 0) + 1;
    const { trip } = actor;
    const way = actor.side === 'foe' ? -1 : 1;
    await units.glide(actor.unit, { x: actor.spot.x + way * reach }, out);
    if (actor.gone || actor.trip !== trip) return;
    await units.glide(actor.unit, { x: actor.spot.x, y: actor.spot.y }, home);
  }

  const cast = {
    units,
    onLayout: null,
    get plan() {
      return plan;
    },

    /** 出手。返回从现在到命中要等多少毫秒，播放器按这个时间结算。 */
    strike(id, { skill = false, still = false } = {}) {
      const actor = live(id);
      if (!actor) return 60;
      const name = skill ? 'skill' : 'attack';
      const info = units.info(actor.unit, name) || units.info(actor.unit, 'attack');
      const lead = info?.hits?.[0] ?? 160;
      const speed = Math.min(FASTEST, Math.max(1, lead / fast(CONTACT)));
      const contact = Math.min(lead / speed, fast(skill ? 420 : 320));
      units.play(actor.unit, name, { speed });
      if (actor.melee && !still && !isStill()) {
        const reach = actor.side === 'foe' ? 0.5 : 0.62;
        dash(actor, reach * field.unit * 100, contact * 0.8, fast(260));
      }
      return isStill() ? 80 : contact;
    },

    /** 挨了一下：闪白、后退半步。 */
    hurt(id, kind = 'hit') {
      const actor = live(id);
      if (!actor) return;
      units.flash(actor.unit, { color: { block: '#9fd0ff', burn: '#ffb067' }[kind] || '#ffffff', ms: 150 });
      if (kind !== 'block' && !isStill()) dash(actor, -0.09 * field.unit * 100, 50, 150);
    },
    /** 我方挨打：全队闪一下，站最前的后退。 */
    hurtTeam(kind) {
      byFront(squad).forEach((member, index) => {
        const actor = live(member.id);
        if (!actor) return;
        if (index) units.flash(actor.unit, { color: kind === 'block' ? '#9fd0ff' : '#ffffff', ms: 130 });
        else cast.hurt(member.id, kind);
      });
    },
    async die(id) {
      const actor = live(id);
      if (!actor) return;
      actor.gone = true;
      units.tint(actor.unit, null);
      await units.play(actor.unit, 'die', { speed: pace.fast ? 2 : 1.35 });
      units.remove(actor.unit, { ms: 260 });
      actors.delete(id);
    },
    /** 全队倒下。 */
    fall: () => Promise.all([...squad.map((member) => member.id), ...summonIds].map((id) => cast.die(id))),

    /** 换阶段以后身上带色。 */
    rage(id, on) {
      const actor = live(id);
      if (actor) units.tint(actor.unit, on ? '#ff5a3c' : null, 0.22);
    },
    /** 浮空：真的离开地面，落地时再放下来。 */
    float(id, on) {
      const actor = live(id);
      if (!actor || Boolean(actor.aloft) === on) return;
      actor.aloft = on;
      actor.spot = raised(plan.foes[Math.max(0, line.indexOf(id))], on);
      units.glide(actor.unit, { y: actor.spot.y }, isStill() ? 0 : 260);
    },
    /** 冻住：染成冰蓝，动作停在那儿。 */
    freeze(id, on) {
      const actor = live(id);
      if (!actor || Boolean(actor.iced) === on) return;
      actor.iced = on;
      units.tint(actor.unit, on ? '#8fd4ff' : null, 0.55);
    },

    /** 瞄准时把目标提亮。 */
    mark(id, on) {
      const actor = live(id);
      if (actor) units.set(actor.unit, { scale: actor.scale * (on ? 1.06 : 1) });
    },

    /** 场上的召唤物对齐成这几个：多的退场，新的入场。list 是 [{ uid, model, melee }]。 */
    summons(list) {
      const ids = list.map((item) => item.uid);
      if (ids.join() === summonIds.join()) return;
      for (const id of summonIds) if (!ids.includes(id)) cast.die(id);
      summonIds = ids;
      for (const item of list) if (item.max_hp <= 1) small.add(item.uid);
      measure();
      list.forEach((item, index) => {
        const actor = live(item.uid);
        if (actor) {
          actor.spot = plan.summons[index];
          units.glide(actor.unit, place(actor.spot), 200);
        } else {
          const { size } = plan.summons[index];
          add(item.uid, modelOf(item), 'op', plan.summons[index], { size, melee: item.melee !== false, enter: true });
        }
      });
      relayout();
    },
    /** 换个样子：流形照着谁、仆役站到第几级。 */
    stance: (id, number) => live(id) && units.stance(live(id).unit, number),

    /** 打到一半新来的敌人：倒下的让出位置，其余的挪一挪。 */
    enter(data) {
      line = [...line.filter(live), data.uid];
      measure();
      add(data.uid, modelOf(data), 'foe', plan.foes.at(-1), { size: plan.foes.at(-1).size, melee: data.melee !== false, enter: true });
      relayout();
    },

    all: () => [...actors.values()],
    /** 血条贴着地面那一点，人飘起来它也不动。 */
    spotOf: (id) => plan.foes[line.indexOf(id)] || plan.foes[0],
    /** 头顶和脚底，用舞台里的坐标，贴计数和血条。 */
    head: (id) => (live(id) ? { x: live(id).spot.x, y: live(id).spot.y - units.box(live(id).unit).height } : null),
    feet: (id) => (live(id) ? live(id).spot : null),
    /** 这一点上是我方哪一位。 */
    mineAt(x, y) {
      const at = { x: x - frame.left, y: y - frame.top };
      const hit = squad.map((member) => actors.get(member.id)).find((actor) => actor && Math.abs(actor.spot.x - at.x) < 0.45 * field.unit * 100);
      return hit && at.y < plan.floor + 0.3 * field.unit * 100 ? hit.id : null;
    },
    has: (id) => Boolean(live(id)),
    /** 身上落特效的地方（胸口），用场地坐标。 */
    chest(id) {
      const actor = actors.get(id);
      const { x, y } = actor?.spot || { x: plan.ops[0].x, y: plan.floor };
      const height = actor ? units.box(actor.unit).height : plan.tall * 0.6;
      return { x: frame.left + x, y: frame.top + y - height * 0.5, width: height * 0.6, height };
    },
    /** 我方中间，回复、护盾的数字从这里跳。 */
    team() {
      const { x } = plan.mine;
      return { x: frame.left + x, y: frame.top + plan.floor - plan.tall * 0.4, width: plan.mine.width, height: plan.tall * 0.7 };
    },
    /** 场地里的这一点离哪名敌人最近：不用点准身子，按最近的一列算。 */
    foeAt(x, y, alive) {
      const at = { x: x - frame.left, y: y - frame.top };
      if (y < 0 || at.y > plan.floor + field.unit * 52) return null;
      const unit = field.unit * 100;
      const near = alive.filter(live).map((id) => ({ id, gap: Math.abs(actors.get(id).spot.x - at.x), reach: Math.max(actors.get(id).spot.tag / 2 + 0.2 * unit, 0.6 * unit) }))
        .sort((a, b) => a.gap - b.gap)[0];
      return near && near.gap < near.reach ? near.id : null;
    },
    destroy() {
      release();
      for (const actor of actors.values()) actor.gone = true;
      units.destroy();
    },
  };
  const release = onField(relayout);
  return cast;
}
