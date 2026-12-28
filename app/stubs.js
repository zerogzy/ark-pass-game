/**
 * Read-only endpoints that the untouched client calls while it boots or that
 * belong to features not implemented yet. They return well-formed empty data
 * instead of missing fields so the UI can render its empty states.
 */

import { getPoolKeys } from './catalog.js';

export function emptyOverview() {
  return {
    pass_stats: {
      total_minted: 0,
      styles_minted: 0,
      total_styles: getPoolKeys(0).length,
      active_total: 0,
      retired_total: 0,
      active_firsts: 0,
      cooling_firsts: 0,
      pool_ready_firsts: 0,
      active_top10: 0,
      active_flawless: 0,
      active_eroded: 0,
    },
    apple_stats: {
      total: 0,
      by_kind: {},
      blue_gems: 0,
      gold_gems: 0,
    },
    top_collectors: [],
  };
}

export function serialLookupResponse(body) {
  const family = body?.family === 'apple' ? 'apple' : 'pass';
  const serial = Number.isInteger(body?.serial) ? body.serial : null;
  const common = {
    family,
    serial,
    total_matched: 0,
    active_matched: 0,
    truncated: false,
    items: [],
    cleanest: [],
    profiles: {},
    overview: emptyOverview(),
  };
  if (family === 'apple') {
    return {
      ...common,
      search_by: body?.card === 'seed' ? 'seed' : 'id',
    };
  }
  return {
    ...common,
    mode: 'serial',
    card: body?.card || '',
    default_legendary_only: false,
  };
}

export function broadcastsResponse() {
  return { broadcasts: [], profiles: {} };
}

export function systemStockResponse() {
  return { items: [], total: 0 };
}

export function portfolioPulseResponse() {
  return {};
}
