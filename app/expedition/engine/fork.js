/** 复制一场战斗，给预计伤害、预演敌人回合和模拟用的电脑玩家试着打。 */
const copyUnit = (unit) => ({ ...unit, status: { ...unit.status }, fresh: { ...unit.fresh } });

/** 只复制战斗会改到的部分，比整局复制快几十倍；牌在战斗里不会变，共用就行。副本里不用报意图。 */
export function forkBattle(run) {
  const { battle } = run;
  const copy = {
    ...battle,
    me: copyUnit(battle.me),
    enemies: battle.enemies.map((enemy) => ({ ...copyUnit(enemy), passive: { ...enemy.passive } })),
    draw: [...battle.draw],
    hand: [...battle.hand],
    discard: [...battle.discard],
    exhaust: [...battle.exhaust],
    auras: battle.auras.map((aura) => ({ ...aura })),
    intents: { ...battle.intents },
    copied: true,
  };
  return { ...run, battle: copy, relics: run.relics.map((relic) => ({ ...relic })), stats: { ...run.stats } };
}
