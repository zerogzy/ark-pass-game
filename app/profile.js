/**
 * 玩家资料：昵称和头像。
 *
 * 昵称和头像编号存在玩家存档的 profile 字段，跟着存档一起下发；头像图片单独放在 avatars 表。
 * 图片地址用随机编号，不带玩家编号，换一次头像编号就换，所以可以长期缓存。
 */
import { query, withTransaction } from './db.js';
import { HttpError } from './errors.js';
import { randomToken } from './util.js';

const NICKNAME_MAX = 12;
const AVATAR_BYTES = 200 * 1024;
const AVATAR_SIDE = [64, 512];
/** 内存里最多记多少人的昵称和头像。 */
const CACHE_MAX = 5000;

/** 对外显示的名字：没取昵称时用编号后 4 位。 */
export function ownerLabel(playerId, nickname = '') {
  if (nickname) return nickname;
  const tail = String(playerId || '').replace(/[^a-zA-Z0-9]/g, '').slice(-4).toUpperCase();
  return tail ? `PASS-${tail}` : 'PASS-OWNER';
}

export const profileOf = (state) => ({ nickname: state?.profile?.nickname || '', avatar: state?.profile?.avatar || '' });

/** 取玩家昵称和头像编号的 SQL 片段，alias 是 players 表的别名。 */
export const profileColumns = (alias) => `json_extract(${alias}.state_json, '$.profile.nickname') AS nickname, json_extract(${alias}.state_json, '$.profile.avatar') AS avatar`;

const cache = new Map();
let cacheVersion = null;

/**
 * 按编号取一批人的昵称和头像编号，返回 Map（编号 → { nickname, avatar }），人不在了的不含在内。要在 withTransaction 里调用。
 *
 * 存档随卡数变大，每次都从里面解析很慢，所以记在内存里。改资料只有 saveProfile 一处，它在事务里就把旧的删掉；
 * 别处整份写回存档时 profile 原样带着，不影响。运维命令是另一个进程，改完会让 data_version 变化，这时整个清掉重取。
 * 注销不用管：编号随机、不会再用，各玩法的表跟着存档一起删，不会再拿它来查。
 */
export async function profilesOf(conn, playerIds) {
  const [[{ data_version: version }]] = await conn.execute('PRAGMA data_version');
  if (version !== cacheVersion) cache.clear();
  cacheVersion = version;

  const ids = [...new Set(playerIds)];
  const found = new Map(ids.filter((id) => cache.has(id)).map((id) => [id, cache.get(id)]));
  const missing = ids.filter((id) => !found.has(id));
  if (!missing.length) return found;

  const [rows] = await conn.execute(
    `SELECT p.player_id, ${profileColumns('p')} FROM players p WHERE p.player_id IN (${missing.map(() => '?').join(', ')})`,
    missing
  );
  for (const { player_id: id, nickname, avatar } of rows) {
    const profile = { nickname: nickname || '', avatar: avatar || '' };
    found.set(id, profile);
    cache.set(id, profile);
    if (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value);
  }
  return found;
}

/** 去掉控制符、零宽和改变文字方向的字符，连续空白并成一个。 */
function cleanNickname(raw) {
  if (typeof raw !== 'string') throw new HttpError(400, '昵称格式不对。');
  const name = raw.normalize('NFC').replace(/[\s\u2800]/gu, ' ').replace(/[\p{C}\u115f\u1160\u3164\uffa0]/gu, '').replace(/ +/g, ' ').trim();
  if ([...name].length > NICKNAME_MAX) throw new HttpError(400, `昵称最多 ${NICKNAME_MAX} 个字。`);
  if (name && !/[\p{L}\p{N}\p{S}\p{P}]/u.test(name)) throw new HttpError(400, '昵称不能只有空白。');
  if ((name.match(/\p{M}/gu) || []).length > NICKNAME_MAX) throw new HttpError(400, '昵称里的符号太多了。');
  return name;
}

/** 读 JPEG 的宽高，不是完整的 JPEG 返回 null。 */
function jpegSize(data) {
  if (data[0] !== 0xff || data[1] !== 0xd8 || data[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 < data.length && data[at] === 0xff) {
    const marker = data[at + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { height: data.readUInt16BE(at + 5), width: data.readUInt16BE(at + 7) };
    at += 2 + data.readUInt16BE(at + 2);
  }
  return null;
}

/** 网页会先裁成正方形再传，这里只收小尺寸的正方形 JPEG。 */
function readAvatar(raw) {
  if (typeof raw !== 'string' || raw.length > AVATAR_BYTES * 1.4) throw new HttpError(400, '头像图片太大了。');
  const data = Buffer.from(raw, 'base64');
  const size = jpegSize(data);
  if (!size || size.width !== size.height || size.width < AVATAR_SIDE[0] || size.width > AVATAR_SIDE[1]) throw new HttpError(400, '头像图片格式不对，请换一张。');
  return data;
}

/** 改昵称（nickname）和头像（avatar 是 Base64 的 JPEG，null 表示恢复默认），没传的那项不动。 */
export async function saveProfile(session, body) {
  const nickname = body.nickname === undefined ? undefined : cleanNickname(body.nickname);
  const image = body.avatar ? readAvatar(body.avatar) : null;
  return withTransaction(async (conn) => {
    const [[row]] = await conn.execute('SELECT state_json FROM players WHERE player_id = ?', [session.player_id]);
    if (!row) throw new HttpError(404, '玩家不存在。');
    const profile = profileOf(JSON.parse(row.state_json));
    if (nickname !== undefined) profile.nickname = nickname;
    if (body.avatar !== undefined) {
      await conn.execute('DELETE FROM avatars WHERE player_id = ?', [session.player_id]);
      profile.avatar = image ? randomToken(12) : '';
      if (image) await conn.execute('INSERT INTO avatars (player_id, token, data) VALUES (?, ?, ?)', [session.player_id, profile.avatar, image]);
    }
    await conn.execute(
      "UPDATE players SET state_json = json_set(state_json, '$.profile', json(?)), version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE player_id = ?",
      [JSON.stringify(profile), session.player_id]
    );
    // 在事务里删：别的请求要等事务结束才读得到，回滚了也只是多取一次。
    cache.delete(session.player_id);
    return { profile, label: ownerLabel(session.player_id, profile.nickname) };
  });
}

/** 运维用：清空一位玩家的昵称和头像。 */
export const clearProfile = (playerId) => saveProfile({ player_id: playerId }, { nickname: '', avatar: null });

export async function sendAvatar(token, reply) {
  const [row] = await query('SELECT data FROM avatars WHERE token = ?', [String(token)]);
  if (!row) throw new HttpError(404, '头像不存在。');
  return reply.header('Cache-Control', 'public, max-age=31536000, immutable').type('image/jpeg').send(row.data);
}
