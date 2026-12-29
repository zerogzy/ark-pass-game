import { withTransaction, query } from './db.js';
import { TIERS, getCard } from './catalog.js';
import { HttpError } from './errors.js';
import { ownerLabel, profileOf } from './profile.js';
import { parseState } from './state.js';

function ownedInstances(state) {
  return Array.isArray(state.instances)
    ? state.instances.filter((item) => item && typeof item === 'object' && item.key && Number.isFinite(Number(item.instance_id)))
    : [];
}

function bestInstance(state) {
  const items = ownedInstances(state);
  if (!items.length) return null;
  return [...items].sort((a, b) => {
    const wearA = Number(a.wear_float);
    const wearB = Number(b.wear_float);
    if (wearA !== wearB) return wearA - wearB;
    const cardA = getCard(a.key);
    const cardB = getCard(b.key);
    const rankA = TIERS.indexOf(cardA?.rarity);
    const rankB = TIERS.indexOf(cardB?.rarity);
    if (rankA !== rankB) return rankB - rankA;
    return Number(b.instance_id) - Number(a.instance_id);
  })[0];
}

function selectedInstance(state) {
  const items = ownedInstances(state);
  const wanted = Number(state.showcase?.instance_id);
  if (Number.isFinite(wanted)) {
    const chosen = items.find((item) => Number(item.instance_id) === wanted);
    if (chosen) return { item: chosen, custom: true };
  }
  return { item: bestInstance(state), custom: false };
}

export function showcasePayload(state) {
  const { nickname, avatar } = profileOf(state);
  const owner = { id: state.player || '', label: ownerLabel(state.player, nickname), avatar };
  const selected = selectedInstance(state);
  if (!selected.item) {
    return { owner, custom: false, empty: true, card: null, item: null };
  }
  const item = selected.item;
  const card = getCard(item.key);
  return {
    owner,
    custom: selected.custom,
    empty: false,
    item: {
      instance_id: Number(item.instance_id),
      key: item.key,
      rarity: item.rarity || card?.rarity || 'common',
      serial_number: Number(item.serial_number || 0),
      wear_float: Number(item.wear_float || 0),
      finish: item.finish,
    },
    card: card ? {
      key: card.key,
      id: card.id,
      name: card.name,
      title: card.title,
      number: card.number,
      stage: card.stage,
      stars: card.stars,
      prism: card.prism,
      rarity: card.rarity,
      issue: card.number,
      face: card.face,
      thumb: card.thumb,
      art: card.art,
      artKind: card.artKind,
      pair: card.pair,
    } : null,
  };
}

export async function setShowcase(session, body = {}) {
  return withTransaction(async (conn) => {
    const [rows] = await conn.execute(
      'SELECT state_json FROM players WHERE player_id = ? LIMIT 1 FOR UPDATE',
      [session.player_id],
    );
    if (!rows.length) throw new HttpError(404, '玩家存档不存在。');
    const state = parseState(rows[0].state_json);
    state.player = state.player || session.player_id;
    const raw = body?.instance_id;
    if (raw === null || raw === '' || raw === undefined) {
      delete state.showcase;
    } else {
      const instanceId = Number(raw);
      if (!Number.isFinite(instanceId)) throw new HttpError(400, '展示通行证参数错误。');
      const item = ownedInstances(state).find((entry) => Number(entry.instance_id) === instanceId);
      if (!item) throw new HttpError(404, '没有找到这张通行证，请刷新仓库后重试。');
      state.showcase = { instance_id: instanceId };
    }
    await conn.execute(
      'UPDATE players SET state_json = ?, version = version + 1 WHERE player_id = ?',
      [JSON.stringify(state), session.player_id],
    );
    return { showcase: showcasePayload(state) };
  });
}

export async function getPublicShowcase(playerId) {
  if (!/^[a-zA-Z0-9_-]{6,80}$/.test(String(playerId || ''))) {
    throw new HttpError(404, '没有找到这个展示。');
  }
  const rows = await query('SELECT state_json FROM players WHERE player_id = ? LIMIT 1', [playerId]);
  if (!rows.length) throw new HttpError(404, '没有找到这个展示。');
  const state = parseState(rows[0].state_json);
  state.player = state.player || playerId;
  return showcasePayload(state);
}
