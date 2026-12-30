/** 敌人登场：开战时摆好的，和战斗中途被叫来的。 */
import { ACT_ATTACK, ACT_HP, BIND_CAP, BOSS_HP, SIZE_HP } from '../content/balance.js';
import { depthMods } from '../content/depths.js';
import { ENEMIES } from '../content/enemies.js';
import { pickOne, randomInt } from './rng.js';
import { alive } from './values.js';

export const FOE_MAX = 5;

export const unitOf = (uid, hp, maxHp) => ({ uid, hp, maxHp, block: 0, status: {}, fresh: {} });

export function spawn(run, id, index) {
  const def = ENEMIES.get(id);
  const mods = depthMods(run.depth);
  const scale = ACT_HP[run.act - 1] * SIZE_HP[run.squad.length] * (def.kind === 'boss' ? BOSS_HP : 1);
  const hp = Math.round(randomInt(run, def.hp[0], def.hp[1]) * scale * (1 + mods.hp + (def.kind === 'elite' ? mods.eliteHp : 0)));
  const enemy = {
    ...unitOf(`e${index + 1}`, hp, hp),
    id,
    attack: ACT_ATTACK[run.act - 1] * (1 + mods.attack),
    phase: 0,
    step: pickOne(run, def.starts),
    cap: BIND_CAP[def.kind],
    held: false,
    passive: { n: 0 },
    status: { ...def.status },
    boss: def.kind === 'boss',
    last: def.last || null,
  };
  if (def.kind !== 'normal' && mods.strongStrength) enemy.status.strength = (enemy.status.strength || 0) + mods.strongStrength;
  return enemy;
}

export function callFoe(ctx, id) {
  const { run, battle, events } = ctx;
  if (alive(battle).length >= FOE_MAX) return;
  const enemy = spawn(run, id, battle.enemies.length);
  battle.enemies = [...battle.enemies, enemy];
  events.push({ type: 'enemy_join', who: enemy.uid, id });
}
