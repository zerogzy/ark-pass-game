// 一个小人的动作安排：播什么、播到哪、什么时候算命中、播完回到哪里。不管画。
import { createPose } from './pose.js?v=20261230-89';

/** 没有动作的替身也要走完流程：假装打一下，这么久，这时命中。 */
const EMPTY = { seconds: 0.5, hits: [0.2] };
/** 减少动态效果时，命中前后各留这么久。 */
const BRIEF = [0.1, 0.15];
const LOOPS = new Set(['idle', 'move']);

export function createActor(still) {
  let model = null;
  let pose = null;
  let stance = 1;
  let act = null;
  let waiting = null;

  /** 换了架势就先找那一套的动作，没有再用平常的。 */
  function find(name) {
    const { clips } = model;
    const own = (one) => (stance > 1 && clips[`${one}${stance}`]) || clips[one] || null;
    if (name === 'skill') return own('skill3') || own('skill2') || own('skill1') || own('attack');
    return own(name) || (/^skill/.test(name) ? find('skill') : null);
  }

  function settle(done) {
    const old = act;
    act = null;
    old?.finish?.(done);
  }

  function rest() {
    act = { name: 'idle', clip: find('idle'), at: 0, speed: 1, loop: true };
    pose.use(act.clip, true);
  }

  /** 命中点按时间先后逐个报出去，掉帧时一次补齐，不会漏。 */
  function strike(one) {
    while (one.next < one.hits.length && one.at >= one.hits[one.next]) {
      one.next += 1;
      one.onHit?.(one.next, one.hits.length);
    }
  }

  function begin({ name, onHit, speed, finish }) {
    const clip = find(name);
    const real = clip || EMPTY;
    const loop = LOOPS.has(name) && Boolean(clip);
    const fights = /^(attack|skill)/.test(name);
    const one = { name, clip, speed, onHit, finish, loop, next: 0, at: 0, until: real.seconds, hits: fights ? [...real.hits] : [] };
    if (still && !loop) {
      const middle = real.hits[0] ?? real.seconds;
      one.at = name === 'die' ? real.seconds : Math.max(0, middle - BRIEF[0]);
      one.until = name === 'die' ? real.seconds : Math.min(real.seconds, middle + BRIEF[1]);
      one.hits = one.hits.map(() => middle);
    }
    act = one;
    if (clip) pose.use(clip, true);
    if (loop) {
      one.finish(true);
      one.finish = null;
    }
  }

  return {
    get model() { return model; },
    get pose() { return pose; },
    get box() { return model?.boxes[stance - 1] || [-120, 0, 120, 400]; },
    get busy() { return Boolean(act && !act.loop); },
    get dead() { return act?.name === 'die'; },
    get seconds() { return act.loop && still ? 0 : act.at; },

    ready(next, entering) {
      model = next;
      pose = createPose(model);
      rest();
      if (waiting) {
        const one = waiting;
        waiting = null;
        settle(false);
        begin(one);
      } else if (entering && find('enter')) begin({ name: 'enter', speed: 1 });
    },

    play(name, { onHit, speed = 1 } = {}) {
      return new Promise((finish) => {
        const one = { name, onHit, speed, finish };
        if (!model) {
          waiting?.finish(false);
          waiting = one;
          return;
        }
        settle(false);
        begin(one);
      });
    },

    /** 换架势（开大、二阶段）。有过渡动作就播。 */
    stance(next) {
      stance = next;
      if (!model) return Promise.resolve(false);
      const turn = next > 1 && (next === 2 ? model.clips.turn : model.clips[`turn${next}`]);
      if (turn && !still) return this.play(next === 2 ? 'turn' : `turn${next}`);
      if (!this.busy) rest();
      return Promise.resolve(true);
    },

    info(name) {
      const clip = model && find(name);
      return clip ? { ms: clip.seconds * 1000, hits: clip.hits.map((at) => Math.round(at * 1000)) } : null;
    },

    /** 往前走一段时间，返回画面有没有变。 */
    pass(seconds) {
      if (!act) return false;
      const moving = !still || act.name !== 'idle' || pose.blending();
      pose.pass(seconds);
      const one = act;
      one.at += seconds * one.speed;
      if (one.loop) {
        if (one.clip.seconds) one.at %= one.clip.seconds;
        else one.at = 0;
        return moving;
      }
      strike(one);
      // 命中的回调里可能已经叫了别的动作，那就不归这里收尾了。
      if (act !== one || one.at < one.until) return true;
      one.at = one.until;
      if (one.name === 'die') {
        const { finish } = one;
        one.finish = null;
        finish?.(true);
        return Boolean(finish);
      }
      rest();
      one.finish?.(true);
      return true;
    },

    leave() {
      waiting?.finish(false);
      waiting = null;
      settle(false);
    },
  };
}
