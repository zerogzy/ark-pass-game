/** 复制一场战斗，给预计伤害、预演敌人回合和模拟用的电脑玩家试着打。 */
const copyUnit = (unit) => ({ ...unit, status: { ...unit.status }, fresh: { ...unit.fresh } });

/**
 * 只复制战斗会改到的部分，比整局复制快几十倍。牌、计数、规则、炸弹这些改动时都换新的一份，共用就行；battle.ops 是干员机制自己的数据，整份深拷贝。
 * copied 表示这是副本，不用报意图。
 */
export function forkBattle(run) {
  const { battle } = run;
  const copy = {
    ...battle,
    me: copyUnit(battle.me),
    enemies: battle.enemies.map((enemy) => ({ ...copyUnit(enemy), passive: { ...enemy.passive } })),
    allies: battle.allies.map(copyUnit),
    draw: [...battle.draw],
    hand: [...battle.hand],
    discard: [...battle.discard],
    exhaust: [...battle.exhaust],
    auras: battle.auras.map((aura) => ({ ...aura })),
    talents: battle.talents.map((holder) => ({ ...holder })),
    band: { ...battle.band },
    ops: structuredClone(battle.ops),
    intents: { ...battle.intents },
    copied: true,
  };
  return { ...run, battle: copy, relics: run.relics.map((relic) => ({ ...relic })), stats: { ...run.stats } };
}
