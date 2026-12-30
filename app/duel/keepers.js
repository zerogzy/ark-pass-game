/** 对手：12 位守擂人、每天一套的今日对局，以及擂台每个赛季的规约和陪练。 */
import { getCard } from '../catalog.js';
import { buildDeck } from './builder.js';
import { allDuelCards, duelCard } from './points.js';
import { RULE_CODES } from './rules.js';
import { pick, seededRandom } from './seed.js';
import { SPARRING_TIERS, TODAY_TIERS, tierOf } from './values.js';

export const CHAPTERS = [
  { id: 1, name: '训练场' },
  { id: 2, name: '龙门夜巷' },
  { id: 3, name: '不速之客' },
  { id: 4, name: '终局之前' },
];

/** 地形写成 { 格子: 职业 }，读的时候铺成九格。 */
const field = (marks = {}) => Array.from({ length: 9 }, (_, cell) => marks[cell] || '');

/** lead 是守擂人自己，也是牌组第一张。 */
const keeper = (id, chapter, level, lead, rest, lines, rules = [], marks = {}) => ({
  id,
  chapter,
  level,
  key: lead,
  name: getCard(lead).name,
  deck: [lead, ...rest],
  lines: { start: lines[0], win: lines[1], lose: lines[2] },
  rules,
  terrain: field(marks),
});

export const KEEPERS = [
  keeper('melantha', 1, 1, 'char_208_melan:1', ['char_209_ardign:1', 'char_212_ansel:1', 'char_501_durin:1', 'char_285_medic2:1'],
    ['请多指教……我会认真下的。', '赢了……是您让着我吧？', '输了。下次，我会更稳一些。']),
  keeper('kroos', 1, 1, 'char_124_kroos:1', ['char_123_fang:1', 'char_122_beagle:1', 'char_120_hibisc:1', 'char_503_rang:1'],
    ['嗯……开始了吗？我醒着呢。', '看吧，慢慢瞄也能中。', '啊呀，偏了一点点。']),
  keeper('dobermann', 1, 1, 'char_130_doberm:1', ['char_283_midn:1', 'char_284_spot:1', 'char_281_popka:1', 'char_193_frostl:1'],
    ['站好。今天考的是占位。', '记住这一局，回去复盘。', '不错，可以出训练场了。'],
    ['terrain'], { 0: 'warrior', 8: 'tank' }),

  keeper('texas', 2, 2, 'char_102_texas:1', ['char_201_moeshd:1', 'char_192_falco:1', 'char_240_wyvern:1', 'char_282_catap:1'],
    ['送货路上，只能陪你下一局。', '走了，下一单要迟到了。', '……这局算你的。'],
    ['echo']),
  keeper('swire', 2, 2, 'char_308_swire:1', ['char_226_hmau:1', 'char_243_waaifu:1', 'char_272_strong:1', 'char_235_jesica:1'],
    ['账要算清楚，棋也一样。', '本小姐早就算好了。', '哼，这笔先记在账上。'],
    ['plus']),
  keeper('aak', 2, 2, 'char_225_haak:1', ['char_236_rope:1', 'char_277_sqrrel:1', 'char_272_strong:1', 'char_237_gravel:1'],
    ['别紧张，盖着的牌又不咬人。', '你猜错的样子真有意思。', '哟，被你看穿了。'],
    ['hidden']),

  keeper('silverash', 3, 3, 'char_172_svrash:2', ['char_174_slbell:1', 'char_173_slchan:1', 'char_199_yak:1', 'char_198_blackd:1'],
    ['请落子，我的盟友。', '局势，仍在掌握之中。', '精彩。你值得这一胜。'],
    ['terrain', 'same'], { 1: 'warrior', 3: 'support', 5: 'special' }),
  keeper('w', 3, 3, 'char_113_cqbw:2', ['char_4087_ines:1', 'char_4088_hodrer:1', 'char_503_rang:1', 'char_281_popka:1'],
    ['小心脚下，也小心那张 1。', '砰。结束了。', '有意思，下次换个玩法。'],
    ['ace']),
  keeper('closure', 3, 3, 'char_4228_closur:2', ['char_242_otter:1', 'char_248_mgllan:1', 'char_286_cast3:1', 'char_376_therex:1'],
    ['今天点数小的说了算！', '小家伙们，干得漂亮！', '等等，我回去改改程序。'],
    ['reverse']),

  keeper('gladiia', 4, 4, 'char_474_glady:2', ['char_263_skadi:1', 'char_143_ghost:1', 'char_500_noirc:1', 'char_502_nblade:1'],
    ['潮水要来了，别站错地方。', '你的步子，还是太重。', '很好。再来一曲吧。'],
    ['plus', 'hidden']),
  keeper('kaltsit', 4, 4, 'char_003_kalts:2', ['char_4179_monstr:1', 'char_350_surtr:1', 'char_501_durin:1', 'char_120_hibisc:1'],
    ['每一步都有代价，想好再落。', '结论和我预想的一致。', '你的判断比上次更准了。'],
    ['hidden', 'terrain'], { 0: 'medic', 4: 'medic' }),
  keeper('logos', 4, 4, 'char_4133_logos:2', ['char_017_huang:1', 'char_391_rosmon:1', 'char_285_medic2:1', 'char_286_cast3:1'],
    ['最后一局，请写下你的答案。', '落笔无悔，承让了。', '好文章，该由你收尾。'],
    ['echo', 'hidden']),
];

export const keeperById = (id) => KEEPERS.find((one) => one.id === id) || null;

/** 这一对放在一起没什么意思，抽规约时避开。 */
const CLASH = [['reverse', 'ace']];
const PROFESSIONS = ['pioneer', 'warrior', 'tank', 'sniper', 'caster', 'medic', 'support', 'special'];

function drawRules(rand, count) {
  const rules = [];
  while (rules.length < count) {
    const code = pick(RULE_CODES, rand);
    if (rules.includes(code)) continue;
    if (CLASH.some((pair) => pair.includes(code) && rules.some((one) => pair.includes(one)))) continue;
    rules.push(code);
  }
  const marks = {};
  if (rules.includes('terrain')) {
    const total = 1 + Math.floor(rand() * 3);
    while (Object.keys(marks).length < total) marks[Math.floor(rand() * 9)] = pick(PROFESSIONS, rand);
  }
  return { rules, terrain: field(marks) };
}

/** 能当主角的干员：5 星以上的精二。 */
const LEADS = allDuelCards().filter((card) => card.stage === 2 && card.stars >= 5).map((card) => card.key);
const deckAround = (rand, lead, budget) => {
  const { team } = duelCard(lead);
  // 罗德岛人太多，优先选同阵营就没有特色了。
  return buildDeck(rand, { lead, budget, like: (card) => team !== 'rhodes' && card.team === team && rand() < 0.5 });
};

const TODAY_LINES = [
  ['今天轮到我坐庄。', '今天就到这里吧。', '今天归你了。'],
  ['听说你棋下得不错？', '看来传闻有点夸张。', '传闻是真的。'],
  ['茶刚泡好，边喝边下。', '茶还热着呢。', '茶凉了，棋也输了。'],
  ['规约看清楚了吗？', '规约可不会帮你。', '你比我更懂今天的规约。'],
  ['就一局，别留手。', '多谢指教。', '痛快，明天再来。'],
];

/** 今日对局：对手、台词和规约由日期算出来，全服一样；beaten 是赢过几位守擂人，只影响对手的水平和牌组。 */
export function todayMatch(day, beaten) {
  const rand = seededRandom(`duel-today:${day}`);
  const lead = pick(LEADS, rand);
  const [start, win, lose] = pick(TODAY_LINES, rand);
  const { level, budget } = tierOf(TODAY_TIERS, beaten);
  return {
    id: day,
    level,
    key: lead,
    name: getCard(lead).name,
    deck: deckAround(seededRandom(`duel-today-deck:${day}:${budget}`), lead, budget),
    lines: { start, win, lose },
    ...drawRules(rand, 1 + Math.floor(rand() * 2)),
  };
}

/** 擂台一个赛季用同一套规约，玩家好按它组牌和守阵。 */
export function seasonRules(week) {
  const rand = seededRandom(`duel-season:${week}`);
  return drawRules(rand, 1 + Math.floor(rand() * 2));
}

const SPARRING = [
  'char_130_doberm:1', 'char_379_sesa:1', 'char_308_swire:1', 'char_107_liskam:1', 'char_106_franka:1', 'char_279_excu:1',
  'char_401_elysm:1', 'char_204_platnm:1', 'char_131_flameb:1', 'char_108_silent:1', 'char_242_otter:1', 'char_128_plosis:1',
  'char_201_moeshd:1', 'char_325_bison:1', 'char_220_grani:1', 'char_219_meteo:1', 'char_166_skfire:1', 'char_140_whitew:1',
  'char_306_leizi:1', 'char_343_tknogi:1', 'char_455_nothin:1', 'char_171_bldsk:1', 'char_144_red:1', 'char_241_panda:1',
];
export const SPARRING_IDS = SPARRING.map((key) => duelCard(key).id);

/** 陪练：电脑扮的擂台对手，水平和牌组费用按积分分档，同一赛季同一档里牌组不变。 */
export function sparringPartner(id, week, points) {
  const lead = SPARRING[SPARRING_IDS.indexOf(id)];
  const { level, budget } = tierOf(SPARRING_TIERS, points);
  return { id, key: lead, name: getCard(lead).name, level, deck: deckAround(seededRandom(`duel-bot:${week}:${id}:${budget}`), lead, budget) };
}
