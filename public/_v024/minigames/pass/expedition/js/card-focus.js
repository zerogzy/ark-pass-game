/**
 * 牌面图的焦点：横条、方块这些扁框只露出牌面的一部分，这里记着该露哪一段，免得把脸切掉。
 * 数字是框的中线落在牌面高度的百分之几；数组的第二项是再放大几倍（主体太小时用）。
 * 没写的用 USUAL。换了牌面图就要跟着改，design/cards/README.md 里有自查的办法。
 */
export const USUAL = 30;
/** 牌面图的宽高比，全部是竖 3:4。 */
const SHAPE = 3 / 4;

export const FOCUS = {
  mlyss_veil: 27, mlyss_shape: 36, mlyss_moist: 33, mlyss_couple: 20, mlyss_sip: 32, mlyss_press: 28,
  mlyss_splash: 35, mlyss_mirror: 24, mlyss_tide: 27, mlyss_aftertaste: 35, mlyss_spring: 34, mlyss_faces: 36,
  mlyss_thrift: 35, mlyss_endless: 36, mlyss_confluence: 33,
  heyak_dart: 37, heyak_shut: 27, heyak_seek: 27, heyak_index: 32, heyak_page: 27, heyak_note: 27, heyak_proof: 40,
  heyak_drop: 48, heyak_draft: 33, heyak_dust: 36, heyak_night: 32, heyak_stars: 32, heyak_heading: 41,
  heyak_legacy: 27, heyak_recall: 32, heyak_reread: 27, heyak_raving: 35, heyak_finale: 42,
  sbell_ring: 40, sbell_fall: 35, sbell_shove: 32, sbell_wait: 35, sbell_blind: 27, sbell_prayer: 38, sbell_tread: 25,
  sbell_icicle: 38, sbell_hearth: 27, sbell_bough: 35, sbell_offering: 27, sbell_endless: [32, 1.8], sbell_mount: 24,
  sbell_thaw: 33, sbell_bow: 33, sbell_avalanche: 40, sbell_winter: 35,
  crow_sweep: 25, crow_skim: 33, crow_cut: 32, crow_flick: 27, crow_reach: 62, crow_mark: 22, crow_lift: 24,
  crow_warmth: 32, crow_ink: 27, crow_weakest: 35, crow_flow: 27, crow_relish: 34, crow_focus: 42, crow_season: 35,
  crow_reap: 42, crow_pen: 27, crow_coda: 25,
  necras_shroud: 32, necras_call: 34, necras_send: 32, necras_vigil: 27, necras_grave: 27, necras_dig: 32,
  necras_whisper: 38, necras_debt: 27, necras_mare: 27, necras_decay: 25, necras_rekindle: 45, necras_restless: 33,
  necras_coronation: 36, necras_requiem: 34, necras_tara: 40,
  bluep_double: 28, bluep_touch: 32, bluep_coat: 45, bluep_sweets: 45, bluep_spray: 28, bluep_hop: 32, bluep_numb: 28,
  bluep_onset: 36, bluep_pierce: 32, bluep_antidote: 35, bluep_catalyze: 38, bluep_gland: 33, bluep_quiver: 40,
  bluep_string: 35, bluep_relay: 36, bluep_venom: 45, bluep_lethal: 42,
  texas_swap: 35, texas_dagger: 42, texas_cover: 36, texas_back: 28, texas_redeploy: 33, texas_mute: 35,
  texas_choco: 36, texas_uturn: 33, texas_feint: 35, texas_finish: 27, texas_wait: 32, texas_drizzle: 32,
  texas_express: 40, texas_drift: 33, texas_tradition: 17, texas_downpour: 28, texas_syracusa: 40, texas_solo: 36,
  texas_last: 27,
  exusiai_reload: 40, exusiai_burst: 39, exusiai_spray: 32, exusiai_mag: 42, exusiai_shell: 35, exusiai_tracer: 40,
  exusiai_guard: 27, exusiai_bless: 37, exusiai_pie: 32, exusiai_ricochet: 32, exusiai_ap: 40, exusiai_barrel: 45,
  exusiai_belt: 27, exusiai_notary: 27, exusiai_faith: 36, exusiai_overload: 26, exusiai_heaven: 62,
  exusiai_addict: 32,
  w_grenade: 38, w_ambush: 24, w_jack: 34, w_chain: 35, w_now: 52, w_pass: 48, w_defuse: 27, w_run: 34, w_heart: 34,
  w_look: 35, w_minid12: 32, w_sweep: 50, w_splash: 27, w_prank: 36, w_remote: 36, w_d12: 36, w_game: 36,
  chen_stance: 28, chen_draw: 38, chen_combo: 26, chen_test: 48, chen_reverse: 32, chen_return: 28, chen_borrow: 36,
  chen_wrist: 32, chen_focus: 55, chen_step: 35, chen_judge: 45, chen_unsheathe: 36, chen_naked: 47, chen_hum: 40,
  chen_cloud: 45, chen_longmen: 43, chen_clear: 33, chen_sever: 35,
  hoshiguma_guard: 35, hoshiguma_thorns: 35, hoshiguma_hannya: 37, hoshiguma_will: 34, hoshiguma_throw: 40,
  hoshiguma_shove: 27, hoshiguma_watch: 35, hoshiguma_mask: 34, hoshiguma_order: 60, hoshiguma_swell: 35,
  hoshiguma_face: 42, hoshiguma_riposte: 35, hoshiguma_blood: 45, hoshiguma_squad: 44, hoshiguma_hell: 37,
  hoshiguma_mountain: 25,
  surtr_guard: 27, surtr_ember: 45, surtr_core: 45, surtr_chop: 35, surtr_drink: 37, surtr_burn: 28, surtr_tough: 40,
  surtr_icecream: 45, surtr_cool: 50, surtr_forget: 32, surtr_blade: 33, surtr_mark: 27, surtr_steady: 35,
  surtr_sunset: [33, 1.3], surtr_memory: 37, surtr_laevatain: 37, surtr_twilight: 33, surtr_giant: 37,
  link_exusiai_texas: 32, link_w_exusiai: 34, link_w_chen: 33, link_hoshiguma_surtr: 43, link_hoshiguma_exusiai: 34,
  link_mlyss_heyak: 42, link_mlyss_chen: 34, link_heyak_chen: 36, link_heyak_texas: 36, link_heyak_necras: 36,
  link_sbell_hoshiguma: 32, link_crow_surtr: 32, link_crow_bluep: 33, link_necras_texas: 32, link_necras_surtr: 32,
  link_bluep_w: 33,
  any_regroup: 27, any_bandage: 27, any_trim: 27, any_swap: 27, any_mark: 27, any_hold: 27, any_first: 27,
  any_smoke: 27, any_backup: 27, any_cleanse: 35, any_gamble: 27, any_support: 27, any_overdrive: 27, any_allin: 40,
  noise: 60,
  foe_bite: 27, foe_shield: 25, foe_roar: 27, foe_crush: 20, foe_burst: 34, foe_order: 36,
};

/**
 * 给 <img> 的样式：图铺满宽 width、高 height 的框，露出焦点那一段。
 * 框自己要 overflow: hidden；框比牌面还瘦高时返回的就是整张居中。
 */
export function focusStyle(id, width, height) {
  const [middle, zoom = 1] = [FOCUS[id] ?? USUAL].flat();
  const part = Math.min(1, height * SHAPE / width);
  const spot = part < 1 ? (middle / 100 - part / 2) / (1 - part) : 0.5;
  const at = `50% ${(Math.min(1, Math.max(0, spot)) * 100).toFixed(1)}%`;
  const grow = zoom === 1 ? '' : `;transform:scale(${zoom})`;
  return `width:100%;height:100%;object-fit:cover;object-position:${at}${grow}`;
}
