// 按先后播放服务器给的事件。数值以事件里写的为准，播完由 battle.js 用最新局面校准。
import { sound, toast } from '../../play/shell.js?v=20261230-87';
import { artImage, bossArt, bust, cardArt, faceOf, figure } from './art.js?v=20261230-87';
import { bandReward, bandStep } from './band.js?v=20261230-87';
import { banner, move, pop, powerBeat, span, spotOf } from './fx.js?v=20261230-87';
import { icon } from './icons.js?v=20261230-87';
import { idOf, idTone } from './ops.js?v=20261230-87';
import { statusName } from './foe.js?v=20261230-87';

const GOOD = ['strength', 'regen', 'thorns'];

/**
 * board 由 battle.js 给：me 我方数值、foes 敌人、hand 手牌、piles 三叠牌的位置，paintMe、paintPiles 重画我方。
 * 每个事件返回要停多久（毫秒），0 就是和下一个一起放。
 */
export function createPlayer(board) {
  const { me, foes, hand, cast } = board;
  /** 这一场已经放过特写的能力牌。 */
  const shown = new Set();
  let hurried = false;
  let stopped = false;
  let wake = null;
  let running = null;
  let soundAt = 0;
  let next = null;
  /** 这张牌打出去以后、下一张牌之前的事件，用来看它打不打人。 */
  let rest = [];

  /** 连着响的音隔开一点，快进时不出声。 */
  function play(name) {
    if (hurried || performance.now() - soundAt < 70) return;
    soundAt = performance.now();
    sound.play(name);
  }

  const wait = (ms) => new Promise((resolve) => {
    if (hurried || ms <= 0) {
      resolve();
      return;
    }
    const timer = setTimeout(resolve, span(ms));
    wake = () => {
      clearTimeout(timer);
      resolve();
    };
  });

  const unit = (who) => foes.get(who) || null;
  /** 召唤物也会挨打、回血，数值画在自己脚下。 */
  const isAlly = (who) => who !== 'me' && !foes.has(who);
  const spot = (who) => unit(who)?.at() || (isAlly(who) && cast.has(who) ? cast.chest(who) : board.meSpot());

  /** 把新数值记到挨着的那一位身上，再重画。 */
  function note(who, change) {
    if (isAlly(who)) {
      board.gauges.ally(who, change);
      return;
    }
    Object.assign(unit(who)?.state || me, change);
    repaint(who);
  }

  function setStatus(who, id, value) {
    const { status } = unit(who)?.state || me;
    if (value) status.set(id, value);
    else status.delete(id);
  }
  const repaint = (who) => (unit(who) ? unit(who).paint() : board.paintMe());

  /** 接下来到换人行动之前，有没有打出去的攻击。 */
  function strikesNext() {
    const end = rest.findIndex((event) => ['play', 'enemy_act', 'turn', 'turn_end', 'battle_end'].includes(event.type));
    return (end < 0 ? rest : rest.slice(0, end)).some((event) => event.type === 'hit');
  }

  const HANDLERS = {
    battle_start({ kind }) {
      if (kind === 'battle') return 160;
      const line = [...foes.values()];
      const { data } = line.find((foe) => foe.data.kind === kind) || line[0];
      return banner({
        stamp: kind === 'boss' ? '首领' : '强敌', title: data.name, art: kind === 'boss' ? bossArt(data) : faceOf(data), cls: `is-${kind}`,
      }, kind === 'boss' ? 1900 : 1000) * 0.8;
    },
    turn({ n }) {
      board.turn(n);
      return n > 1 ? 120 : 0;
    },
    turn_end() {
      board.foeTurn(true);
      return 120;
    },
    energy({ value, n }) {
      me.energy = value;
      board.paintEnergy();
      return n > 0 ? 60 : 0;
    },

    draw({ uid }) {
      const card = board.find(uid);
      me.draw = Math.max(0, me.draw - 1);
      board.paintPiles();
      if (card) hand.add(card, spotOf(board.piles.draw));
      play('draw');
      return 75;
    },
    draw_stop() {
      toast('打得太多了，这回合不再抽牌');
      return 0;
    },
    shuffle({ count }) {
      me.discard = 0;
      me.draw += count;
      board.paintPiles();
      move(board.piles.draw, [{ transform: 'rotate(-12deg)' }, { transform: 'rotate(10deg)' }, { transform: 'none' }], 260);
      play('flip');
      return 180;
    },

    play(event) {
      me.energy = event.energy;
      board.paintEnergy();
      const card = board.find(event.uid);
      board.launch(event.uid, event.target, event.auto);
      if (card?.kind !== 'power' && !event.auto) me.discard += 1;
      const strikes = strikesNext();
      const moves = { skill: event.act === 'skill' || !strikes, still: !strikes };
      const contact = cast.strike(idOf(event.by), moves);
      // 联动牌两个人一起上。
      if (event.with) cast.strike(idOf(event.with), { ...moves, skill: true });
      if (event.auto) board.word(event.by, '自动打出');
      if (card?.kind === 'power' && !event.auto && !event.again && !hurried) {
        play('draw');
        const { owner } = card;
        // 同一场里第二次打同一张，只闪一下名字。
        if (shown.has(card.id) && owner) {
          board.word(event.by, card.name);
          return Math.max(contact, 180);
        }
        shown.add(card.id);
        return powerBeat({
          name: card.name, line: card.text, owner: owner && figure(owner.key), art: cardArt(card), tone: owner ? idTone(idOf(owner.key)) : '#5b4a6c',
          onSkip: () => wake?.(),
        }) * 0.72;
      }
      if (card?.owner && !event.again && (card.tier === 3 || event.with)) {
        banner({ stamp: event.with ? '联动' : card.owner.name, title: card.name, art: bust(card.owner.key), cls: 'is-signature' }, 760);
        return Math.max(contact, 240);
      }
      return strikes ? contact : 90;
    },
    hit({ from, to, n, lost, hp, block, index, count }) {
      const foe = unit(to);
      pop(spot(to), lost ? String(lost) : '挡住', lost ? 'hit' : 'block');
      if (foe) foe.hurt(lost ? 'hit' : 'block');
      else if (isAlly(to)) cast.hurt(to);
      else board.hurt(lost, n);
      note(to, { hp, block });
      play(lost ? 'hit' : 'guard');
      // 群攻是同一下打到好几个，一起受击。
      if (next?.type === 'hit' && next.from === from && next.to !== to && next.index === index) return 0;
      return from === 'me' && count > 3 ? 80 : 110;
    },

    lose({ who, n, hp, why }) {
      const foe = unit(who);
      pop(spot(who), n, why === 'burn' ? 'burn' : 'hit');
      if (foe) foe.hurt(why === 'burn' ? 'burn' : 'hit');
      else if (!isAlly(who)) board.hurt(n);
      note(who, { hp });
      play('hit');
      return 150;
    },

    block({ who, n, value }) {
      note(who, { block: value });
      if (n <= 0) return 0;
      pop(spot(who), `+${n}`, 'block');
      play('guard');
      return 130;
    },
    heal({ who, n, hp }) {
      note(who, { hp });
      if (!n) return 0;
      pop(spot(who), `+${n}`, 'heal');
      play('coin');
      return 140;
    },

    status({ who, id, n, value }) {
      if (!isAlly(who)) {
        setStatus(who, id, value);
        repaint(who);
      }
      if (n <= 0) return 0;
      pop(spot(who), `${statusName(id)} ${n}`, GOOD.includes(id) ? 'gain' : 'curse');
      return 110;
    },

    discard({ uid, why }) {
      hand.remove(uid, spotOf(board.piles.discard), { ms: 220, scale: 0.25 });
      me.discard += 1;
      board.paintPiles();
      return why === 'turn' ? 30 : 90;
    },
    exhaust({ uid }) {
      if (hand.has(uid)) hand.remove(uid, { ...spotOf(board.piles.discard), y: 0 }, { ms: 360, scale: 0.7, spin: 0 });
      else me.discard = Math.max(0, me.discard - 1);
      board.paintPiles();
      return 60;
    },

    create({ uid, to }) {
      const card = board.find(uid);
      if (to === 'hand' && card) {
        hand.add(card, board.meSpot());
        return 90;
      }
      if (to === 'discard') me.discard += 1;
      else me.draw += 1;
      board.paintPiles();
      const pile = board.piles[to] || board.piles.discard;
      pop(spotOf(pile), card?.name || '杂音', card?.kind === 'junk' ? 'curse' : 'gain');
      return 120;
    },

    gauge({ id, value }) {
      board.gauges.set(id, value);
      return 0;
    },
    bombs({ who, bombs }) {
      const foe = unit(who);
      if (!foe) return 0;
      foe.state.bombs = bombs;
      foe.paint();
      return 60;
    },
    summon(event) {
      board.summoned(event);
      play('place');
      return 220;
    },
    /** 流形换了照着的人：近战的样子还是远程的样子。 */
    flow_form({ form }) {
      board.reshape(form);
      return 60;
    },
    ally_level({ who, level }) {
      board.gauges.ally(who, { level });
      cast.stance(who, Math.min(3, level));
      return 80;
    },
    summon_act: ({ who }) => cast.strike(who, { still: !strikesNext() }),
    talent({ key }) {
      board.word(key, '天赋');
      return 80;
    },
    band() {
      const own = document.querySelector('.ex-hud [data-band]');
      if (own) move(own, [{ transform: 'none' }, { transform: 'scale(1.3)' }, { transform: 'none' }], 420);
      return 80;
    },
    band_task(event) {
      bandStep(event);
      return 0;
    },
    band_reward(event) {
      bandReward(event);
      return 500;
    },
    stun({ who }) {
      unit(who)?.word('动弹不得');
      return 180;
    },

    aura({ uid }) {
      board.aura(uid);
      return 60;
    },
    aura_fire({ uid }) {
      board.auraFire(uid);
      return 60;
    },
    relic({ id }) {
      board.badge(artImage('relics', id), id);
      return 90;
    },

    passive({ who, name }) {
      unit(who)?.word(name);
      return 160;
    },

    enemy_act({ who }) {
      const strikes = strikesNext();
      const contact = cast.strike(who, { skill: !strikes, still: !strikes });
      return strikes ? contact : 200;
    },
    bound({ who, name }) {
      if (who === 'me') pop(board.meSpot(), '束缚 费用 −1', 'curse');
      else unit(who)?.word(name || '动弹不得');
      return 260;
    },
    phase: (event) => unit(event.who).phase(event) * 0.85,
    rage() {
      for (const foe of foes.values()) if (foe.state.hp > 0) foe.word('攻势上涨');
      return 200;
    },
    intent({ who, intent }) {
      unit(who)?.intent(intent);
      return 0;
    },

    death({ who }) {
      if (who === 'me') {
        cast.fall();
        return 700;
      }
      if (unit(who)) unit(who).die();
      else cast.die(who);
      play('place');
      return 200;
    },
    battle_end: ({ win }) => (win ? 420 : 500),
  };

  async function start(events) {
    for (let index = 0; index < events.length && !stopped; index += 1) {
      const event = events[index];
      next = events[index + 1];
      rest = events.slice(index + 1, index + 24);
      await wait(HANDLERS[event.type]?.(event) || 0);
    }
  }

  return {
    /** 播一串事件，播完返回。 */
    async run(events) {
      hurried = false;
      running = start(events);
      await running;
      running = null;
    },
    /** 剩下的马上播完：玩家已经在做下一步了。 */
    async finish() {
      hurried = true;
      wake?.();
      await running;
    },
    /** 画面要拆了：剩下的不播了。 */
    stop() {
      stopped = true;
      hurried = true;
      wake?.();
    },
    get busy() {
      return Boolean(running);
    },
  };
}
