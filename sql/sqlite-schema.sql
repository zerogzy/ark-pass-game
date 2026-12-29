-- SQLite schema for the single-file account/save database.
-- All account, session, guest-device and player-save data lives in this file.

CREATE TABLE IF NOT EXISTS accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL COLLATE NOCASE UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS players (
  player_id TEXT NOT NULL PRIMARY KEY,
  account_id INTEGER NULL UNIQUE REFERENCES accounts(id) ON DELETE SET NULL,
  state_json TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT NOT NULL PRIMARY KEY,
  player_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  account_id INTEGER NULL REFERENCES accounts(id) ON DELETE SET NULL,
  device_hash TEXT NULL,
  expires_at INTEGER NOT NULL,
  last_seen INTEGER NOT NULL,
  ip TEXT NULL,
  user_agent TEXT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_sessions_player ON sessions(player_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS guest_devices (
  device_hash TEXT NOT NULL PRIMARY KEY,
  player_id TEXT NOT NULL UNIQUE REFERENCES players(player_id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_seen_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 每台设备领过的新手福利。绑定或注销游客后再建新存档时照着它来，免得同一台设备反复领。
CREATE TABLE IF NOT EXISTS device_perks (
  device_hash TEXT NOT NULL PRIMARY KEY,
  checkin_day TEXT NULL,
  relief_week TEXT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO device_perks (device_hash) SELECT device_hash FROM guest_devices;
INSERT OR IGNORE INTO device_perks (device_hash) SELECT DISTINCT device_hash FROM sessions WHERE device_hash IS NOT NULL;

-- 玩家头像。昵称和头像编号在 players.state_json 的 profile 字段。
CREATE TABLE IF NOT EXISTS avatars (
  player_id TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE,
  token TEXT NOT NULL UNIQUE,
  data BLOB NOT NULL
);

CREATE TABLE IF NOT EXISTS recovery_codes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  code_hash TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  used_at INTEGER NULL,
  created_by TEXT NOT NULL DEFAULT 'admin-cli',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_recovery_account ON recovery_codes(account_id, used_at);
CREATE INDEX IF NOT EXISTS idx_recovery_expires ON recovery_codes(expires_at);

CREATE TABLE IF NOT EXISTS idempotency (
  player_id TEXT NOT NULL,
  request_id TEXT NOT NULL,
  action TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'done',
  response_json TEXT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (player_id, request_id)
);
CREATE INDEX IF NOT EXISTS idx_idempotency_created ON idempotency(created_at);

CREATE TABLE IF NOT EXISTS pass_serials (
  card_key TEXT NOT NULL PRIMARY KEY,
  last_serial INTEGER NOT NULL
);

-- 每款卡已经发出的钢印号，随机发号靠主键保证同一款不重复。pass_serials 是改成随机之前按顺序发到的号，只在搬过来时用一次。
CREATE TABLE IF NOT EXISTS pass_stamps (
  card_key TEXT NOT NULL,
  serial INTEGER NOT NULL,
  PRIMARY KEY (card_key, serial)
) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS pass_counters (
  name TEXT NOT NULL PRIMARY KEY,
  value INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS schema_migrations (
  version TEXT NOT NULL PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO pass_counters (name, value) VALUES ('instance', 0);
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('001_init');
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('002_draw');
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('003_device_guest');
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('004_sqlite');

-- 旧版农庄的关注关系，现在只在升级时读一次，搬进下面的 friends 和 friend_requests。农庄存档本身在 players.state_json 的 farm 字段。

CREATE TABLE IF NOT EXISTS follows (
  follower_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  followee_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (follower_id, followee_id),
  CHECK (follower_id <> followee_id)
);
CREATE INDEX IF NOT EXISTS idx_follows_followee ON follows(followee_id);

-- 农庄好友：一对好友只存一行，编号小的在前。成为好友要先申请、对方同意，同意后申请就删掉。

CREATE TABLE IF NOT EXISTS friends (
  player_a TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  player_b TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (player_a, player_b),
  CHECK (player_a < player_b)
);
CREATE INDEX IF NOT EXISTS idx_friends_b ON friends(player_b);

-- status：pending 等对方处理，rejected 被拒绝（申请人不能再申请，要由对方来加）。
CREATE TABLE IF NOT EXISTS friend_requests (
  from_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  to_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (from_id, to_id),
  CHECK (from_id <> to_id)
);
CREATE INDEX IF NOT EXISTS idx_friend_requests_to ON friend_requests(to_id, status);

-- 互相关注的直接成为好友，单向关注变成等对方同意的申请。只搬一次。
INSERT OR IGNORE INTO friends (player_a, player_b, created_at)
  SELECT f.follower_id, f.followee_id, MAX(f.created_at, b.created_at)
  FROM follows f JOIN follows b ON b.follower_id = f.followee_id AND b.followee_id = f.follower_id
  WHERE f.follower_id < f.followee_id AND NOT EXISTS (SELECT 1 FROM schema_migrations WHERE version = '007_farm_friends');
INSERT OR IGNORE INTO friend_requests (from_id, to_id, created_at)
  SELECT f.follower_id, f.followee_id, f.created_at FROM follows f
  WHERE NOT EXISTS (SELECT 1 FROM follows b WHERE b.follower_id = f.followee_id AND b.followee_id = f.follower_id)
    AND NOT EXISTS (SELECT 1 FROM schema_migrations WHERE version = '007_farm_friends');
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('007_farm_friends');

-- 模拟股市。资金池与持仓赔付的单位是「厘」（1 缘元 = 1000 厘），保证金是整数缘元。

CREATE TABLE IF NOT EXISTS market_symbols (
  code TEXT NOT NULL PRIMARY KEY,
  price REAL NOT NULL,
  state_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS market_candles (
  code TEXT NOT NULL,
  tf INTEGER NOT NULL,
  t INTEGER NOT NULL,
  o REAL NOT NULL,
  h REAL NOT NULL,
  l REAL NOT NULL,
  c REAL NOT NULL,
  v INTEGER NOT NULL,
  PRIMARY KEY (code, tf, t)
) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS market_pool (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  seed INTEGER NOT NULL,
  balance INTEGER NOT NULL CHECK (balance >= 0),
  escrow INTEGER NOT NULL CHECK (escrow >= 0),
  reserved INTEGER NOT NULL CHECK (reserved >= 0),
  burned INTEGER NOT NULL,
  welfare INTEGER NOT NULL DEFAULT 0 CHECK (welfare >= 0),
  welfare_paid INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS market_positions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  player_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  request_id TEXT NOT NULL,
  code TEXT NOT NULL,
  side INTEGER NOT NULL,
  margin INTEGER NOT NULL,
  leverage INTEGER NOT NULL,
  reserve INTEGER NOT NULL,
  fee_rate REAL NOT NULL,
  cut_rate REAL NOT NULL,
  status TEXT NOT NULL,
  close_req INTEGER NOT NULL DEFAULT 0,
  tp REAL NULL,
  sl REAL NULL,
  entry REAL NULL,
  open_tick INTEGER NULL,
  created_at INTEGER NOT NULL,
  opened_at INTEGER NULL,
  exit_price REAL NULL,
  reason TEXT NULL,
  payout INTEGER NULL,
  closed_at INTEGER NULL,
  UNIQUE (player_id, request_id)
);

CREATE INDEX IF NOT EXISTS idx_market_positions_status ON market_positions(status);
CREATE INDEX IF NOT EXISTS idx_market_positions_player ON market_positions(player_id, id);

CREATE TABLE IF NOT EXISTS market_holdings (
  player_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  shares REAL NOT NULL,
  cost INTEGER NOT NULL CHECK (cost > 0),
  opened_at INTEGER NOT NULL,
  PRIMARY KEY (player_id, code)
);

CREATE TABLE IF NOT EXISTS market_spot_orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  player_id TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
  request_id TEXT NOT NULL,
  code TEXT NOT NULL,
  action TEXT NOT NULL,
  amount INTEGER NOT NULL,
  fee_rate REAL NOT NULL,
  status TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  price REAL NULL,
  cost INTEGER NULL,
  payout INTEGER NULL,
  reason TEXT NULL,
  done_at INTEGER NULL,
  UNIQUE (player_id, request_id)
);

CREATE INDEX IF NOT EXISTS idx_market_spot_status ON market_spot_orders(status);
CREATE INDEX IF NOT EXISTS idx_market_spot_player ON market_spot_orders(player_id, id);

CREATE TABLE IF NOT EXISTS market_traders (
  player_id TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE,
  realized INTEGER NOT NULL DEFAULT 0,
  dust INTEGER NOT NULL DEFAULT 0,
  peak INTEGER NOT NULL DEFAULT 0,
  trades INTEGER NOT NULL DEFAULT 0,
  wins INTEGER NOT NULL DEFAULT 0,
  liquidations INTEGER NOT NULL DEFAULT 0,
  week TEXT NOT NULL DEFAULT '',
  week_pnl INTEGER NOT NULL DEFAULT 0,
  week_trades INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS market_feed (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  t INTEGER NOT NULL,
  kind TEXT NOT NULL,
  code TEXT NULL,
  tone TEXT NOT NULL,
  text TEXT NOT NULL,
  price REAL NULL
);

CREATE TABLE IF NOT EXISTS market_meta (
  name TEXT NOT NULL PRIMARY KEY,
  value TEXT NOT NULL
);

INSERT OR IGNORE INTO schema_migrations (version) VALUES ('005_market');

WITH RECURSIVE old(card_key, serial) AS (
  SELECT card_key, last_serial FROM pass_serials
  WHERE last_serial > 0 AND NOT EXISTS (SELECT 1 FROM schema_migrations WHERE version = '006_random_serial')
  UNION ALL
  SELECT card_key, serial - 1 FROM old WHERE serial > 1
)
INSERT OR IGNORE INTO pass_stamps (card_key, serial) SELECT card_key, serial FROM old;
INSERT OR IGNORE INTO schema_migrations (version) VALUES ('006_random_serial');

-- 新玩法的发奖次数。owner 是 p:玩家编号 或 d:设备哈希，同一次发奖两边各记一份。

CREATE TABLE IF NOT EXISTS play_rewards (
  owner TEXT NOT NULL,
  mode TEXT NOT NULL,
  period TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  coins INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (owner, mode, period)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS idx_play_rewards_updated ON play_rewards(updated_at);

-- 九宫对弈。duel_players 每人一行：牌组、守阵、守擂进度、擂台积分；duel_matches 是最近一局，每人最多一局。

CREATE TABLE IF NOT EXISTS duel_players (
  player_id TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE,
  decks_json TEXT NOT NULL DEFAULT '[]',
  defense INTEGER NULL,
  keepers_json TEXT NOT NULL DEFAULT '{}',
  arena_json TEXT NOT NULL DEFAULT '{}',
  points INTEGER NOT NULL,
  season TEXT NOT NULL,
  season_games INTEGER NOT NULL DEFAULT 0,
  season_wins INTEGER NOT NULL DEFAULT 0,
  guard_wins INTEGER NOT NULL DEFAULT 0,
  guard_losses INTEGER NOT NULL DEFAULT 0,
  last_season TEXT NOT NULL DEFAULT '',
  last_points INTEGER NOT NULL DEFAULT 0,
  wins INTEGER NOT NULL DEFAULT 0,
  losses INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_duel_players_season ON duel_players(season);
CREATE INDEX IF NOT EXISTS idx_duel_players_points ON duel_players(points);

CREATE TABLE IF NOT EXISTS duel_matches (
  player_id TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE,
  match_id TEXT NOT NULL,
  request_id TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  active INTEGER NOT NULL,
  state_json TEXT NOT NULL,
  last_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

-- 残响远征：每人一行进度；进行中的一局单独存，每人最多一局，结束后留到下一局开始，好让断线的人重新取回结算。

CREATE TABLE IF NOT EXISTS expedition_progress (
  player_id TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE,
  depth INTEGER NOT NULL DEFAULT 1,
  runs INTEGER NOT NULL DEFAULT 0,
  wins INTEGER NOT NULL DEFAULT 0,
  best_score INTEGER NOT NULL DEFAULT 0,
  stats_json TEXT NOT NULL DEFAULT '{}',
  week TEXT NOT NULL DEFAULT '',
  week_score INTEGER NOT NULL DEFAULT 0,
  week_depth INTEGER NOT NULL DEFAULT 0,
  week_at INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_expedition_week ON expedition_progress(week, week_score);

CREATE TABLE IF NOT EXISTS expedition_runs (
  player_id TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE,
  run_id TEXT NOT NULL,
  request_id TEXT NOT NULL,
  step INTEGER NOT NULL,
  over INTEGER NOT NULL DEFAULT 0,
  state_json TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  response_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
