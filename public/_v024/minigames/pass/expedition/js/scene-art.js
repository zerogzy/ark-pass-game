/**
 * 场景底图对照：房间或地点用哪张铺满整屏的背景。图在 media/expedition/scenes/，进到那里才下载。
 * 每处写一到两张，第二张是替补：和刚看过的那张撞了就换它。原表在 design/scenes/scenes.json。
 */
const SCENES = '/_v024/minigames/pass/media/expedition/scenes/';

/** 问号房间，键是房间 id。 */
export const ROOM_SCENES = {
  pairs: ['office', 'archive'], crates: ['archive', 'engineer'], wheel: ['market', 'bar'],
  auction: ['castle', 'mansion'], cups: ['bar', 'pawnshop'], rps: ['bar', 'kitchen'],
  seven: ['mansion', 'teahouse'], vault: ['treasury', 'archive'], barter: ['market', 'ruins'],
  furnace: ['forge', 'office'], bench: ['engineer', 'lounge'], lake: ['icelake', 'kjerag'],
  draft: ['rhinelab', 'teahouse'], scrap: ['engineer', 'ruins'], freefire: ['ruins', 'training'],
  doubling: ['castle', 'laterano'], hush: ['training', 'concert'], swap: ['lounge', 'corridor'],
  mimic: ['castle', 'corridor'], wreck: ['warship', 'deck'], lift: ['corridor', 'treasury'],
  snow: ['snowpath', 'kjerag'], chest: ['ruins', 'archive'], loan: ['alley', 'pawnshop'],
  collector: ['alley', 'syracusa'], pup: ['kjerag', 'ruins'], pup_grown: ['tent', 'farm'],
  planter: ['lounge', 'farm'], harvest: ['farm', 'tent'], bounty: ['alley', 'bar'],
  bounty_done: ['bar', 'pawnshop'], letter: ['syracusa', 'kjerag'], reply: ['mansion', 'kjerag'],
  advance: ['treasury', 'cloister'], dues: ['treasury', 'cloister'], st_texas: ['syracusa'],
  st_exusiai: ['laterano'], st_w: ['safehouse'], st_chen: ['lungmen'], st_hoshiguma: ['lungmen_street'],
  st_surtr: ['beach'], st_muelsyse: ['ecolab'], st_holhaiya: ['archive'], st_sbell2: ['snowpath'],
  st_crow: ['farm'], st_necras: ['cloister'], st_bluep: ['lounge'],
};

/** 房间以外的地方：行商、休整、宝箱、拿牌、打赢和倒下的结算。 */
export const PLACE_SCENES = {
  shop: ['market', 'pawnshop'], rest: ['tent', 'lounge'], chest: ['ruins', 'archive'], pick: ['office', 'training'],
  win: ['deck', 'lungmen'], lose: ['ruins', 'cloister'],
};

/** 该用哪张场景，last 是上一张的名字。没登记的地方用办公室。 */
export function sceneOf(id, last = '') {
  const list = ROOM_SCENES[id] || PLACE_SCENES[id] || PLACE_SCENES.pick;
  return list.find((name) => name !== last) || list[0];
}

export const sceneUrl = (name) => `${SCENES}${name}.webp`;
