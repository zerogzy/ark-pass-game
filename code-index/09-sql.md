# 数据库结构（sql/）

`sqlite-schema.sql` 是实际生效的结构（服务启动时自动执行）；`00x_*.sql` 是历史 MySQL 脚本，仅供参考。表与使用它的代码位置见 [交叉引用 · 数据库](13-xref.md#数据库)。

[← 返回索引首页](README.md)

## 本页文件

| 文件 | 行数 | 单元 | 小结 |
|---|---|---|---|
| [`sql/001_init.sql`](#f-1bf4e21b16) | 78 | 61 | 历史 MySQL/MariaDB 迁移脚本的第 0 阶段（文件头注明 `ark-game, phase 0 (accounts + save storage)`，原用法 `mys… |
| [`sql/002_draw.sql`](#f-8398799e54) | 16 | 10 | 历史 MySQL/MariaDB 迁移脚本第 2 步：为抽卡层增加两张全局计数表 `pass_serials`（按卡面 key 的序号）和 `pass_counters`（命名计… |
| [`sql/003_device_guest.sql`](#f-e04b197218) | 19 | 11 | 历史 MariaDB 迁移脚本第 3 步：实现「每个浏览器设备只有一份游客存档」——给 `sessions` 加 `device_hash` 列、新建 `guest_device… |
| [`sql/README.md`](#f-fca6a46d45) | 8 | 1 | `sql/` 目录的简短英文说明（8 行）：声明当前生效的数据库是 SQLite，由 `sqlite-schema.sql` 在 `ARK_DB_PATH`（默认 `data/a… |
| [`sql/sqlite-schema.sql`](#f-3869af7563) | 359 | 269 | 线上实际使用的唯一数据库结构定义：SQLite 单文件库里的全部 29 张表（`accounts`、`players`、`sessions`、`guest_devices`、`d… |

## 逐文件索引

### `sql/001_init.sql` <a id="f-1bf4e21b16"></a>

> 历史 MySQL/MariaDB 迁移脚本的第 0 阶段（文件头注明 `ark-game, phase 0 (accounts + save storage)`，原用法 `mysql -uarkgame -p ark_game < sql/001_init.sql`）。建 6 张 InnoDB/`utf8mb4_unicode_ci` 表：`accounts`、`players`、`sessions`、`recovery_codes`、`idempotency`、`schema_migrations`，并登记版本 `001_init`。按 `sql/README.md` 说明它仅作参考，当前服务端由 `app/db.js` 启动时执行 `sql/sqlite-schema.sql` 建库，不会运行本文件；但表名与列名与 SQLite 版一致，`app/auth.js`、`app/draw.js`、`app/admin.js` 的 SQL 仍按这套结构读写。

- 类型 sql · 78 行 · 3,468 字节 · blob `798d201f43` · 解析：手写 SQL 分词 · 索引单元 61
- 被引用：[`sql/README.md`](#f-fca6a46d45)

| 位置 | 类型 | 对象 | 定义 | 说明 |
|---|---|---|---|---|
| <a id="u-ef55a785b3"></a>L1–3 | 注释 | `-- ark-game, phase 0 (accounts + save storage)` |  |  |
| <a id="u-679a165a88"></a>L5–13 | 表 | `accounts` | `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci` | 注册账号表（InnoDB，`utf8mb4_unicode_ci`）：主键 `id`，唯一键 `uniq_accounts_email (email)` 保证邮箱不重复。`app/auth.js` 的 `registerAccount` 插入、`login` 按邮箱查询、`resetPassword` 更新 `password_hash`；`players.account_id`、`sessions.account_id`、`recovery_codes.account_id` 都外键指向它。本文件是 MySQL 历史版本，现行定义在 `sql/sqlite-schema.sql`。 |
| <a id="u-0409d96f7a"></a>L6 | 列 | ↳ `accounts.id` | `BIGINT UNSIGNED NOT NULL AUTO_INCREMENT` | 账号自增主键（`BIGINT UNSIGNED AUTO_INCREMENT`）。`registerAccount` 插入后取 `insertId` 回填到 `players.account_id` 与该玩家全部 `sessions.account_id`；SQLite 版对应 `INTEGER PRIMARY KEY AUTOINCREMENT`。 |
| <a id="u-3e94966c6f"></a>L7 | 列 | ↳ `accounts.email` | `VARCHAR(254) NOT NULL` | 登录邮箱，长度上限 254 与 `app/util.js` 的 `isValidEmail` 一致，入库前由 `normalizeEmail` 去空白并转小写。受唯一键 `uniq_accounts_email` 约束，重复插入在代码里被转成 409「该邮箱已注册。」；SQLite 版改为 `TEXT COLLATE NOCASE UNIQUE`。 |
| <a id="u-fdac472065"></a>L8 | 列 | ↳ `accounts.password_hash` | `VARCHAR(255) NOT NULL` | 密码哈希字符串，由 `app/password.js` 的 `hashPassword` 生成，格式 `scrypt$16384$8$1$<salt base64>$<hash base64>`，`verifyPassword` 按 `$` 拆 6 段校验。`resetPassword` 用恢复码改密时覆盖该列。 |
| <a id="u-ae91fa9b1a"></a>L9 | 列 | ↳ `accounts.created_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP` | 账号创建时间，默认 `CURRENT_TIMESTAMP`，插入时不显式赋值。`node app/admin.js list-accounts` 会把它打印在每行末尾。 |
| <a id="u-88862d9a52"></a>L10 | 列 | ↳ `accounts.updated_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` | 账号行最后修改时间，MySQL 下靠 `ON UPDATE CURRENT_TIMESTAMP` 自动刷新（如改密时）。`app/` 内没有代码读写它；SQLite 版没有 `ON UPDATE`，因此现行库里该列只保留创建时刻。 |
| <a id="u-d16a0e7ba5"></a>L11 | 约束 | ↳ `PRIMARY KEY (id)` | `PRIMARY KEY (id)` |  |
| <a id="u-5711e2d53c"></a>L12 | 约束 | ↳ `UNIQUE KEY uniq_accounts_email (email)` | `UNIQUE KEY uniq_accounts_email (email)` |  |
| <a id="u-7e1318f783"></a>L15–26 | 表 | `players` | `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci` | 玩家存档表：一行一份存档，主键 `player_id`，整份游戏状态放在 `state_json`。唯一键 `uniq_players_account (account_id)` 限制一个账号最多绑定一份存档，索引 `idx_players_updated (updated_at)`，外键 `fk_players_account` 指向 `accounts(id)` 且 `ON DELETE SET NULL`（删账号后存档退回游客态）。由 `app/auth.js` 的 `createGuest` 插入、`registerAccount` 写入 `account_id`、`deleteGuestAccount` 删除，`app/draw.js` 的 `runIdempotent` 与 `app/showcase.js` 的 `setShowcase` 覆盖 `state_json` 并令 `version + 1`。 |
| <a id="u-eece167e80"></a>L16 | 列 | ↳ `players.player_id` | `CHAR(13) NOT NULL` | 玩家编号主键，`CHAR(13)` 对应 `app/util.js` 的 `randomPlayerId()`：`RI-` 加 10 位大写十六进制。客户端通过请求头 `x-ri-player` 回传，与会话不一致时 `checkPlayerHeader` 抛 412「当前存档已切换。」。`createGuest` 遇到 `ER_DUP_ENTRY`（如主键冲突）会换新编号重跑事务，循环条件 `attempt < 5` 即总共最多尝试 5 次，仍失败则抛普通 `Error`「无法生成唯一的玩家编号」。 |
| <a id="u-d355a18278"></a>L17 | 列 | ↳ `players.account_id` | `BIGINT UNSIGNED NULL` | 绑定的账号 id，游客存档为 `NULL`；`registerAccount` 把游客存档升级为正式账号时写入。`login` 用 `WHERE account_id = ?` 找存档，找不到抛 500「账号没有绑定存档。」；`getSessionDetailed` 据它是否为空决定要不要做设备绑定校验。 |
| <a id="u-981ff1e3c5"></a>L18 | 列 | ↳ `players.state_json` | `LONGTEXT NOT NULL` | 整份存档状态的 JSON 文本（`LONGTEXT`，SQLite 版为 `TEXT`）。`createGuest` 用 `serializeState(newGuestState(...))` 写入初值，`runIdempotent`（抽卡、自动出售设置）和 `setShowcase` 在事务内读出、修改后 `JSON.stringify` 整体覆盖；`sessionByToken` 连表取出后供 `app/server.js` 的 `parseState` 解析。 |
| <a id="u-25ffcadde6"></a>L19 | 列 | ↳ `players.version` | `BIGINT UNSIGNED NOT NULL DEFAULT 1` | 存档写入次数计数，初值 1，每次覆盖 `state_json` 时同一条 `UPDATE` 里 `version = version + 1`（`app/draw.js` 的 `runIdempotent`、`app/showcase.js` 的 `setShowcase`）。`sessionByToken` 和 `admin.js list-accounts` 会查出它，但 `app/` 内没有用它做乐观锁比较。 |
| <a id="u-1211b001d7"></a>L20 | 列 | ↳ `players.created_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP` | 存档创建时间，默认 `CURRENT_TIMESTAMP`，`createGuest` 插入时不显式赋值；`app/` 内没有代码读取。 |
| <a id="u-0a5cae5480"></a>L21 | 列 | ↳ `players.updated_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` | 存档最后修改时间，MySQL 下每次更新行自动刷新，并建有索引 `idx_players_updated` 便于按活跃度排序/清理。`admin.js list-accounts` 的查询选出了 `p.updated_at` 但没有打印；SQLite 版无 `ON UPDATE`，代码也不显式写该列。 |
| <a id="u-f0da7dc76c"></a>L22 | 约束 | ↳ `PRIMARY KEY (player_id)` | `PRIMARY KEY (player_id)` |  |
| <a id="u-347f38a3d1"></a>L23 | 约束 | ↳ `UNIQUE KEY uniq_players_account (account_id)` | `UNIQUE KEY uniq_players_account (account_id)` |  |
| <a id="u-5b2e0c2b90"></a>L24 | 约束 | ↳ `KEY idx_players_updated (updated_at)` | `KEY idx_players_updated (updated_at)` |  |
| <a id="u-b777375b32"></a>L25 | 约束 | ↳ `CONSTRAINT fk_players_account FOREIGN KEY (account_id) REFERENCES acc…` | `CONSTRAINT fk_players_account FOREIGN KEY (account_id) REFERENCES accounts (id) ON DELETE SET NULL` |  |
| <a id="u-caaa5f523d"></a>L28–42 | 表 | `sessions` | `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci` | 登录会话表：一行一个 Cookie 会话，主键 `token_hash`，索引 `idx_sessions_player (player_id)` 与 `idx_sessions_expires (expires_at)`；外键 `fk_sessions_player` 指向 `players(player_id)` 且 `ON DELETE CASCADE`，`fk_sessions_account` 指向 `accounts(id)` 且 `ON DELETE SET NULL`。由 `app/auth.js` 的 `createSession` 插入、`sessionByToken` 查询，`registerAccount` 更新 `account_id`、`getSessionDetailed` 给旧游客会话补写 `device_hash`；删除发生在 `logout`、`login`（换掉旧令牌）、`resetPassword`、`deleteGuestAccount` 和 `admin.js revoke-sessions`。`003_device_guest.sql` 后又加了 `device_hash` 列。 |
| <a id="u-ac43d1ae5f"></a>L29 | 列 | ↳ `sessions.token_hash` | `CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL` | 会话令牌的 SHA-256 十六进制摘要（64 位，`ascii_bin` 区分大小写）作主键。明文令牌是 `randomToken(32)` 生成的 base64url 串，只存在于名为 `config.cookieName`（默认 `ark_sid`）的 HttpOnly Cookie 里，库中只存 `sha256Hex(token)`。 |
| <a id="u-c56928502f"></a>L30 | 列 | ↳ `sessions.player_id` | `CHAR(13) NOT NULL` | 会话所属的玩家编号，外键到 `players.player_id`，存档被删时会话级联删除。`sessionByToken` 用它 `JOIN players` 取存档；`deleteGuestAccount`、`resetPassword`、`admin.js revoke-sessions` 按它批量删会话。 |
| <a id="u-7e246cacd3"></a>L31 | 列 | ↳ `sessions.account_id` | `BIGINT UNSIGNED NULL` | 创建会话时的账号 id：游客入口 `createGuest` 写 `NULL`，`login` 写账号 id；`registerAccount` 绑定账号后把该玩家所有会话的这一列更新为新账号 id。注意判断是否游客时代码读的是连表得到的 `players.account_id`，不是这一列。 |
| <a id="u-e25b88b980"></a>L32 | 列 | ↳ `sessions.expires_at` | `BIGINT NOT NULL` | 会话过期时刻，Unix 秒（`BIGINT`），写入值为 `nowSec() + config.sessionTtlSec`（`ARK_SESSION_DAYS`，默认 30 天）。`sessionByToken` 用 `expires_at > nowSec()` 过滤过期会话；`app/` 内未见按该列清理过期行的语句。 |
| <a id="u-a17c2084fa"></a>L33 | 列 | ↳ `sessions.last_seen` | `BIGINT NOT NULL` | 最近活跃时刻，Unix 秒。`createSession` 插入时写 `nowSec()`，之后 `app/` 内没有代码再更新它，实际等同于会话创建时刻。 |
| <a id="u-07d13e0d1f"></a>L34 | 列 | ↳ `sessions.ip` | `VARCHAR(64) NULL` | 创建会话时的客户端 IP，取 `req.ip \|\| null`（是否信任代理头由 `config.trustProxy` 决定），仅留痕不参与校验。 |
| <a id="u-91bf3442ef"></a>L35 | 列 | ↳ `sessions.user_agent` | `VARCHAR(512) NULL` | 创建会话时的 `User-Agent` 请求头，列宽 512，代码先 `slice(0, 500)` 截断再写入；请求头缺失时写入的是空串而非 `NULL`。仅留痕。 |
| <a id="u-1d8c9b4fa2"></a>L36 | 列 | ↳ `sessions.created_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP` | 会话行创建时间，默认 `CURRENT_TIMESTAMP`，`createSession` 不显式赋值，`app/` 内没有代码读取。 |
| <a id="u-fcdedc6cf3"></a>L37 | 约束 | ↳ `PRIMARY KEY (token_hash)` | `PRIMARY KEY (token_hash)` |  |
| <a id="u-0935b89888"></a>L38 | 约束 | ↳ `KEY idx_sessions_player (player_id)` | `KEY idx_sessions_player (player_id)` |  |
| <a id="u-0b28c082cf"></a>L39 | 约束 | ↳ `KEY idx_sessions_expires (expires_at)` | `KEY idx_sessions_expires (expires_at)` |  |
| <a id="u-dbd1a572b1"></a>L40 | 约束 | ↳ `CONSTRAINT fk_sessions_player FOREIGN KEY (player_id) REFERENCES play…` | `CONSTRAINT fk_sessions_player FOREIGN KEY (player_id) REFERENCES players (player_id) ON DELETE CASCADE` |  |
| <a id="u-57a06ee5ab"></a>L41 | 约束 | ↳ `CONSTRAINT fk_sessions_account FOREIGN KEY (account_id) REFERENCES ac…` | `CONSTRAINT fk_sessions_account FOREIGN KEY (account_id) REFERENCES accounts (id) ON DELETE SET NULL` |  |
| <a id="u-7fdf7fb97c"></a>L44–56 | 表 | `recovery_codes` | `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci` | 一次性密码恢复码表：管理员用 `node app/admin.js issue-recovery-code <email>` 签发，用户在重置密码时消费。索引 `idx_recovery_account (account_id, used_at)`、`idx_recovery_expires (expires_at)`，外键 `fk_recovery_account` 指向 `accounts(id)` 且 `ON DELETE CASCADE`。`issueRecoveryCode` 先把该账号所有未用码标记作废再插入新码；`resetPassword` 校验「未使用且未过期」后写 `used_at`。 |
| <a id="u-227d3aa12e"></a>L45 | 列 | ↳ `recovery_codes.id` | `BIGINT UNSIGNED NOT NULL AUTO_INCREMENT` | 恢复码行的自增主键；`resetPassword` 查到有效码后按 `id` 把它标记为已用。 |
| <a id="u-33aeb6e4e4"></a>L46 | 列 | ↳ `recovery_codes.account_id` | `BIGINT UNSIGNED NOT NULL` | 恢复码所属账号 id（非空，账号删除时级联删除）。`resetPassword`、`issueRecoveryCode` 与 `admin.js revoke-recovery-codes` 都按它加 `used_at IS NULL` 条件筛选未用码。 |
| <a id="u-836e07a974"></a>L47 | 列 | ↳ `recovery_codes.code_hash` | `CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL` | 恢复码的 SHA-256 十六进制摘要，由 `app/password.js` 的 `recoveryCodeHash` 对紧凑形式（`RIPR` 加 28 位字符、去掉连字符和空白并转大写）计算；明文码只在签发时打印一次，库里不存。 |
| <a id="u-7683524b1c"></a>L48 | 列 | ↳ `recovery_codes.expires_at` | `BIGINT NOT NULL` | 恢复码过期时刻，Unix 秒，写入值为签发时刻加 `config.recoveryCodeTtlSec`（`ARK_RECOVERY_TTL_HOURS`，默认 2 小时）。`resetPassword` 要求 `expires_at > nowSec()`，否则抛 400「恢复码无效或已过期。」。 |
| <a id="u-9f96b0cc68"></a>L49 | 列 | ↳ `recovery_codes.used_at` | `BIGINT NULL` | 使用/作废时刻，Unix 秒；`NULL` 表示仍可用。`resetPassword` 成功后写入，`issueRecoveryCode` 签发新码前以及 `admin.js revoke-recovery-codes` 会把该账号所有未用码一并写上当前时间使其失效。 |
| <a id="u-68214ee385"></a>L50 | 列 | ↳ `recovery_codes.created_by` | `VARCHAR(64) NOT NULL DEFAULT 'admin-cli'` | 签发来源标记，默认值 `'admin-cli'`；`issueRecoveryCode` 插入时也显式写 `'admin-cli'`，目前没有其他取值，也没有代码读取。 |
| <a id="u-5c8da7a03f"></a>L51 | 列 | ↳ `recovery_codes.created_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP` | 恢复码签发时间；`issueRecoveryCode` 插入时显式写 `NOW()`（SQLite 下被 `app/db.js` 的 `adaptSql` 改写成 `CURRENT_TIMESTAMP`）。 |
| <a id="u-d2a0f370bf"></a>L52 | 约束 | ↳ `PRIMARY KEY (id)` | `PRIMARY KEY (id)` |  |
| <a id="u-513fdacdea"></a>L53 | 约束 | ↳ `KEY idx_recovery_account (account_id, used_at)` | `KEY idx_recovery_account (account_id, used_at)` |  |
| <a id="u-c2798efbd5"></a>L54 | 约束 | ↳ `KEY idx_recovery_expires (expires_at)` | `KEY idx_recovery_expires (expires_at)` |  |
| <a id="u-3646f3e7ee"></a>L55 | 约束 | ↳ `CONSTRAINT fk_recovery_account FOREIGN KEY (account_id) REFERENCES ac…` | `CONSTRAINT fk_recovery_account FOREIGN KEY (account_id) REFERENCES accounts (id) ON DELETE CASCADE` |  |
| <a id="u-e806babc07"></a>L60–70 | 表 | `idempotency` | `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci` | 写操作幂等表：复合主键 `(player_id, request_id)` 让重试的抽卡等请求只生效一次，另有索引 `idx_idempotency_created (created_at)`；没有到 `players` 的外键。`app/draw.js` 的 `runIdempotent` 先查后写：同一 `request_id` 但 `request_hash` 不同抛 409「请求编号与内容不一致，请刷新后重试。」，`response_json` 为空抛 409「请求正在处理，请稍后重试。」，否则直接返回缓存响应。`deleteGuestAccount` 注销游客时按 `player_id` 手工清掉。 |
| <a id="u-6c4a571fdf"></a>L61 | 列 | ↳ `idempotency.player_id` | `CHAR(13) NOT NULL` | 发起请求的玩家编号，幂等主键的前半部分，取自会话的 `session.player_id`。因为没有外键级联，`deleteGuestAccount` 需要显式 `DELETE FROM idempotency WHERE player_id = ?`。 |
| <a id="u-fc3fb55ef5"></a>L62 | 列 | ↳ `idempotency.request_id` | `VARCHAR(64) NOT NULL` | 客户端生成的请求编号，幂等主键的后半部分。`runIdempotent` 取 `body.request_id` 去空白并截到 64 字符，缺失时抛 400「缺少请求编号。」。 |
| <a id="u-cfe7e5e7ae"></a>L63 | 列 | ↳ `idempotency.action` | `VARCHAR(64) NOT NULL` | 动作名，由 `runIdempotent` 的调用方传入，目前只有 `'draw'`（抽卡）和 `'set_auto_sell'`（自动出售设置）两种；只写不读，供排查用。 |
| <a id="u-01f3d22f40"></a>L64 | 列 | ↳ `idempotency.request_hash` | `CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL` | 请求体指纹：`sha256Hex(JSON.stringify(body))` 的 64 位十六进制。命中同一 `request_id` 时用它判断是否为同一请求的重放，不一致即 409。 |
| <a id="u-01bbf290d1"></a>L65 | 列 | ↳ `idempotency.status` | `VARCHAR(16) NOT NULL DEFAULT 'done'` | 处理状态，默认 `'done'`；`runIdempotent` 只在事务末尾以 `'done'` 插入，没有「处理中」等其他取值，也没有代码读取该列。 |
| <a id="u-95573cb5aa"></a>L66 | 列 | ↳ `idempotency.response_json` | `LONGTEXT NULL` | 首次执行时返回给客户端的完整响应 JSON（`{...extras, state}`，含整份存档状态）。重放请求时 `runIdempotent` 直接 `JSON.parse` 后原样返回；为空时视为仍在处理并抛 409。 |
| <a id="u-b85be730e1"></a>L67 | 列 | ↳ `idempotency.created_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP` | 幂等记录写入时间，默认 `CURRENT_TIMESTAMP`，配有索引 `idx_idempotency_created`，用意是按时间清理旧记录；`app/` 内没有定期清理的代码，SQLite 版也没有建这个索引。 |
| <a id="u-4b577d4caa"></a>L68 | 约束 | ↳ `PRIMARY KEY (player_id, request_id)` | `PRIMARY KEY (player_id, request_id)` |  |
| <a id="u-6398a97ba3"></a>L69 | 约束 | ↳ `KEY idx_idempotency_created (created_at)` | `KEY idx_idempotency_created (created_at)` |  |
| <a id="u-f65fc03cdb"></a>L72–76 | 表 | `schema_migrations` | `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci` | 手工迁移台账：每个迁移脚本末尾用 `INSERT IGNORE` 写入自己的版本名，主键 `version`。`app/` 内没有代码读取它；`sql/sqlite-schema.sql` 也保留了这张表，并额外登记 `004_sqlite`。 |
| <a id="u-08b0f32f9f"></a>L73 | 列 | ↳ `schema_migrations.version` | `VARCHAR(64) NOT NULL` | 迁移版本名主键，取值即脚本文件名去掉扩展名：`001_init`、`002_draw`、`003_device_guest`（SQLite 版还有 `004_sqlite`）。 |
| <a id="u-e7b3b2c00e"></a>L74 | 列 | ↳ `schema_migrations.applied_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP` | 该迁移被执行的时间，默认 `CURRENT_TIMESTAMP`，仅供人工核对。 |
| <a id="u-9ce878744a"></a>L75 | 约束 | ↳ `PRIMARY KEY (version)` | `PRIMARY KEY (version)` |  |
| <a id="u-84c3ece11e"></a>L78 | 语句 | `INSERT IGNORE INTO schema_migrations (version) VALUES ('001_init')` |  | 在 `schema_migrations` 登记 `001_init` 已执行；`INSERT IGNORE` 使整份脚本连同前面的 `CREATE TABLE IF NOT EXISTS` 可以重复运行而不报错。 |

### `sql/002_draw.sql` <a id="f-8398799e54"></a>

> 历史 MySQL/MariaDB 迁移脚本第 2 步：为抽卡层增加两张全局计数表 `pass_serials`（按卡面 key 的序号）和 `pass_counters`（命名计数器），预置 `instance` 计数行并登记版本 `002_draw`。依赖 `001_init.sql` 已建好的 `schema_migrations`。仅作参考不再执行，等价结构已并入 `sql/sqlite-schema.sql`，其中 `pass_counters` 由 `app/draw.js` 的 `allocateInstanceIds` 使用，`pass_serials` 已被随机钢印号的 `pass_stamps` 取代。

- 类型 sql · 16 行 · 668 字节 · blob `884e10e652` · 解析：手写 SQL 分词 · 索引单元 10
- 被引用：[`sql/README.md`](#f-fca6a46d45)

| 位置 | 类型 | 对象 | 定义 | 说明 |
|---|---|---|---|---|
| <a id="u-964c2201c2"></a>L3–7 | 表 | `pass_serials` | `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci` | （历史脚本，线上用 SQLite）每种卡面的全局发行序号表（主键 `card_key`），对应客户端卡面上的 `#0001` 编号。当时按抽到的顺序递增发号；现在钢印号改为随机，由 `app/draw.js` 的 `takeSerial` 记在 SQLite 的 `pass_stamps` 表，这里不再使用。 |
| <a id="u-ef444cd389"></a>L4 | 列 | ↳ `pass_serials.card_key` | `VARCHAR(64) NOT NULL` | 卡面标识主键，即卡表中卡的 `key`，最长 64 字符。 |
| <a id="u-5ef346a72f"></a>L5 | 列 | ↳ `pass_serials.last_serial` | `BIGINT UNSIGNED NOT NULL` | 该卡面已发出的最大序号（无符号），首次抽到时为 1，之后每抽出一张加 1；序号全服共享，不分玩家。`app/draw.js` 的 `valuation` 对 `serial_number <= 10` 的实例一律记 `low_serial` 并标 `protected: true`，但回收价只有在磨损 `< 0.65` 或 `> 0.85` 时才加一档 `max(1, floor(base / 10))`，磨损在 0.65~0.85 之间不加。 |
| <a id="u-44559ccab7"></a>L6 | 约束 | ↳ `PRIMARY KEY (card_key)` | `PRIMARY KEY (card_key)` |  |
| <a id="u-303a3146b6"></a>L9–13 | 表 | `pass_counters` | `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci` | 全局命名计数器表（主键 `name`）。目前只有 `'instance'` 一行，`app/draw.js` 的 `allocateInstanceIds(conn, count)` 用它为一次抽卡批量分配连续的卡实例 `instance_id`：返回 `value + 1` 作为起始号，再把 `value` 加上 `count`。 |
| <a id="u-22ce8a5c09"></a>L10 | 列 | ↳ `pass_counters.name` | `VARCHAR(32) NOT NULL` | 计数器名称主键（最长 32 字符），当前唯一取值是 `'instance'`。 |
| <a id="u-41c0e75705"></a>L11 | 列 | ↳ `pass_counters.value` | `BIGINT UNSIGNED NOT NULL` | 计数器当前值（无符号）。对 `'instance'` 行表示全服已分配的最大卡实例 id，初值 0，每次抽卡按抽取张数递增。 |
| <a id="u-c944f50691"></a>L12 | 约束 | ↳ `PRIMARY KEY (name)` | `PRIMARY KEY (name)` |  |
| <a id="u-95b52a0ffa"></a>L15 | 语句 | `INSERT IGNORE INTO pass_counters (name, value) VALUES ('instance', 0)` |  | 预置 `pass_counters` 的 `('instance', 0)` 行，`INSERT IGNORE` 保证不覆盖已有计数。`allocateInstanceIds` 每次分配前还会再执行同一条语句兜底，所以即使没跑这行也不会出错。 |
| <a id="u-43e27b3ab6"></a>L16 | 语句 | `INSERT IGNORE INTO schema_migrations (version) VALUES ('002_draw')` |  | 在 `schema_migrations` 登记 `002_draw` 已执行；要求 `001_init.sql` 已先建好该表。 |

### `sql/003_device_guest.sql` <a id="f-e04b197218"></a>

> 历史 MariaDB 迁移脚本第 3 步：实现「每个浏览器设备只有一份游客存档」——给 `sessions` 加 `device_hash` 列、新建 `guest_devices` 映射表，并登记版本 `003_device_guest`。文件头注释说明游客会话钉在设备哈希上，而已注册账号的会话故意不限制，可多页面/多设备同时在线。仅作参考不再执行（`ADD COLUMN IF NOT EXISTS` 是 MariaDB 语法），对应结构已并入 `sql/sqlite-schema.sql`，由 `app/auth.js` 的 `getSessionDetailed` / `createGuest` 使用。

- 类型 sql · 19 行 · 999 字节 · blob `b99b87eb56` · 解析：手写 SQL 分词 · 索引单元 11
- 被引用：[`sql/README.md`](#f-fca6a46d45)

| 位置 | 类型 | 对象 | 定义 | 说明 |
|---|---|---|---|---|
| <a id="u-7bad6b4c47"></a>L1–4 | 注释 | `-- Device-bound single guest save per browser device.` |  |  |
| <a id="u-a5390d8c77"></a>L6–7 | 语句 | `ALTER TABLE sessions ADD COLUMN IF NOT EXISTS device_hash CHAR(64) CH…` |  | 给 `sessions` 表在 `account_id` 之后追加可空列 `device_hash`（`CHAR(64)`、`ascii_bin`）；`ADD COLUMN IF NOT EXISTS` 是 MariaDB 语法，可重复执行。取值为 `app/auth.js` 的 `requestDeviceHash`：请求头 `x-ri-device`（32~128 位十六进制，转小写）的 SHA-256。`getSessionDetailed` 对游客会话比对该列，不一致即判 `guest_device`，`requireSession` 抛 401「游客存档仅限原设备使用，请使用账号登录。」；为空的旧会话首次访问时惰性补绑，账号会话写 `NULL` 不受限。 |
| <a id="u-7c2f87d6ab"></a>L9–17 | 表 | `guest_devices` | `ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci` | 设备到游客存档的一对一映射表：主键 `device_hash`，唯一键 `uniq_guest_devices_player (player_id)`，外键 `fk_guest_devices_player` 指向 `players(player_id)` 且 `ON DELETE CASCADE`。`app/auth.js` 的 `createGuest` 命中映射且存档仍是游客时直接续用（返回 `resumed: true`），若该存档已绑定账号则删掉映射并新建游客存档和映射；`getSessionDetailed` 遇到 `device_hash` 为空的旧游客会话且该设备尚无映射时也会惰性插入一行（撞 `ER_DUP_ENTRY` 则回查，映射到别的存档即判 `guest_device`）。`registerAccount` 绑定账号后删除映射，`deleteGuestAccount` 注销时也删除。 |
| <a id="u-a3e37c3de9"></a>L10 | 列 | ↳ `guest_devices.device_hash` | `CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL` | 设备标识的 SHA-256 十六进制摘要作主键，算法同 `sessions.device_hash`（`requestDeviceHash(req)`，来源是浏览器保存在 localStorage 与第一方 Cookie 里的设备 id）。请求头缺失或格式不符时 `createGuest` 抛 400「无法识别当前设备，请刷新页面后重试。」。 |
| <a id="u-d12122fdb0"></a>L11 | 列 | ↳ `guest_devices.player_id` | `CHAR(13) NOT NULL` | 该设备对应的游客存档编号，唯一且外键到 `players.player_id`（存档删除时映射级联删除）。`getSessionDetailed` 发现设备已映射到另一个 `player_id` 时拒绝会话（原因 `guest_device`）。 |
| <a id="u-7322b518ac"></a>L12 | 列 | ↳ `guest_devices.created_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP` | 设备映射建立时间，默认 `CURRENT_TIMESTAMP`，插入时不显式赋值，`app/` 内没有代码读取。 |
| <a id="u-8175e50c18"></a>L13 | 列 | ↳ `guest_devices.last_seen_at` | `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` | 设备最近一次以游客身份进入的时间。MySQL 下行更新时自动刷新；`createGuest` 续用旧存档时还会显式执行 `UPDATE guest_devices SET last_seen_at = NOW()`，这也是 SQLite 版（无 `ON UPDATE`）下它唯一被更新的地方。 |
| <a id="u-2837aacf33"></a>L14 | 约束 | ↳ `PRIMARY KEY (device_hash)` | `PRIMARY KEY (device_hash)` |  |
| <a id="u-2d4b4cc7f3"></a>L15 | 约束 | ↳ `UNIQUE KEY uniq_guest_devices_player (player_id)` | `UNIQUE KEY uniq_guest_devices_player (player_id)` |  |
| <a id="u-afa094d3e3"></a>L16 | 约束 | ↳ `CONSTRAINT fk_guest_devices_player FOREIGN KEY (player_id) REFERENCES…` | `CONSTRAINT fk_guest_devices_player FOREIGN KEY (player_id) REFERENCES players (player_id) ON DELETE CASCADE` |  |
| <a id="u-79ebd8dc39"></a>L19 | 语句 | `INSERT IGNORE INTO schema_migrations (version) VALUES ('003_device_gu…` |  | 在 `schema_migrations` 登记 `003_device_guest` 已执行，`INSERT IGNORE` 保证重复运行无副作用。 |

### `sql/README.md` <a id="f-fca6a46d45"></a>

> `sql/` 目录的简短英文说明（8 行）：声明当前生效的数据库是 SQLite，由 `sqlite-schema.sql` 在 `ARK_DB_PATH`（默认 `data/ark-game.sqlite`）初始化；`001_init.sql`、`002_draw.sql`、`003_device_guest.sql` 是历史 MariaDB 迁移脚本，仅留作参考，SQLite 版服务端和当前的 `deploy/bootstrap.sh` 都不会执行它们。纯文档，不被任何代码读取。

- 类型 markdown · 8 行 · 344 字节 · blob `cb789c65c4` · 解析：Markdown 标题 · 索引单元 1
- 引用：[`sql/001_init.sql`](#f-1bf4e21b16)、[`sql/002_draw.sql`](#f-8398799e54)、[`sql/003_device_guest.sql`](#f-e04b197218)、[`sql/sqlite-schema.sql`](#f-3869af7563)

- <a id="u-ab99b4e3fc"></a>L1–8 `# Database files`

### `sql/sqlite-schema.sql` <a id="f-3869af7563"></a>

> 线上实际使用的唯一数据库结构定义：SQLite 单文件库里的全部 29 张表（`accounts`、`players`、`sessions`、`guest_devices`、`device_perks`、`avatars`、`recovery_codes`、`idempotency`、`pass_serials`（旧的顺序号）、`pass_stamps`（已发出的钢印号）、`pass_counters`、`schema_migrations`，农庄的 `friends`、`friend_requests` 和只在升级时读一次的旧表 `follows`，模拟股市的 9 张 `market_*` 表，新玩法的发奖次数 `play_rewards`，九宫对弈的 `duel_players` 和 `duel_matches`，以及残响远征的 `expedition_progress` 和 `expedition_runs`）、16 个索引和初始行。`app/db.js` 在模块加载时（`app/server.js` 启动以及每次运行 `app/admin.js`）用 `db.exec` 把整个文件执行一遍，库文件路径取 `ARK_DB_PATH`（默认 `data/ark-game.sqlite`），同时开启 WAL 和 `foreign_keys = ON`，所以文件里的外键级联是真正生效的。所有语句都是 `IF NOT EXISTS` / `INSERT OR IGNORE`，可重复执行，旧钢印号和旧农庄关注关系的迁移靠 `schema_migrations` 里的标记只搬一次；也正因如此，修改已有表的列定义不会作用到现存数据库，项目里没有通用的迁移机制。

- 类型 sql · 359 行 · 13,687 字节 · blob `0f0493b0ac` · 解析：手写 SQL 分词 · 索引单元 269
- 被引用：[`README.md`](10-deploy-meta.md#f-8ec9a00bfd)、[`app/db.js`](02-backend.md#f-c18ecdc614)、[`sql/README.md`](#f-fca6a46d45)、[`test/account.test.mjs`](10-deploy-meta.md#f-1c8d3be68c)、[`test/upgrade.test.mjs`](10-deploy-meta.md#f-6c48c7e7e7)

| 位置 | 类型 | 对象 | 定义 | 说明 |
|---|---|---|---|---|
| <a id="u-3de62a0cae"></a>L1–2 | 注释 | `-- SQLite schema for the single-file account/save database.` |  |  |
| <a id="u-81d089fe14"></a>L4–10 | 表 | `accounts` |  | 正式账号表：一行是一个用邮箱加密码注册的账号，只在 `app/auth.js` 的 `registerAccount`（`POST /api/register`，游客存档绑定邮箱）里插入，代码里没有删除账号的语句，唯一的更新是 `resetPassword` 改 `password_hash`。读取方有：`login`、`resetPassword`、`issueRecoveryCode`、`registerAccount`（查重）和 `app/admin.js` 的 `findAccount` 按 `email` 查找，`sessionByToken` 在每次鉴权时 `LEFT JOIN` 本表按 `id` 取出 `email`，`list-accounts` 列出最近 100 个账号。账号与存档的一对一关系记在 `players.account_id` 上。 |
| <a id="u-31dd214db5"></a>L5 | 列 | ↳ `accounts.id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | 账号的自增整数主键（`AUTOINCREMENT`，用过的值不会复用）。`registerAccount` 从插入结果的 `insertId` 拿到它，再写入 `players.account_id` 和 `sessions.account_id`；`recovery_codes.account_id` 也引用它。 |
| <a id="u-cf1c6b46e1"></a>L6 | 列 | ↳ `accounts.email` | `TEXT NOT NULL COLLATE NOCASE UNIQUE` | 登录邮箱，`COLLATE NOCASE` 加 `UNIQUE`，即大小写不敏感地全局唯一。写入和查询前都经 `normalizeEmail`（去首尾空格并转小写），格式由 `isValidEmail` 限制为不超过 254 个字符、只含一个 `@` 的 ASCII 邮箱。唯一冲突会被 `app/db.js` 的 `executeNow` 转成 `ER_DUP_ENTRY`，`registerAccount` 据此抛 `HttpError(409, '该邮箱已注册。')`。 |
| <a id="u-4726f74534"></a>L7 | 列 | ↳ `accounts.password_hash` | `TEXT NOT NULL` | 密码的 scrypt 散列串，由 `app/password.js` 的 `hashPassword` 生成，格式为 `scrypt$16384$8$1$<salt base64>$<hash base64>`（16 字节随机盐、64 字节派生密钥）。`registerAccount` 插入、`resetPassword` 更新；`login` 取出后交给 `verifyPassword` 校验，不通过抛 401「邮箱或密码错误。」。 |
| <a id="u-b4f0662836"></a>L8 | 列 | ↳ `accounts.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 账号创建时间，由默认值 `CURRENT_TIMESTAMP` 填入（SQLite 的 UTC 文本，形如 `YYYY-MM-DD HH:MM:SS`），代码从不显式写它。只有 `node app/admin.js list-accounts` 会把它打印出来。 |
| <a id="u-d6a7195a5d"></a>L9 | 列 | ↳ `accounts.updated_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 名义上的账号最后修改时间，但只在插入时取默认值 `CURRENT_TIMESTAMP`：SQLite 版没有旧 MariaDB 表上的 `ON UPDATE CURRENT_TIMESTAMP`，本文件也没有触发器，`resetPassword` 改 `password_hash` 时不会更新它。目前没有任何代码读写该列，它的值恒等于创建时间。 |
| <a id="u-c0ae05a8f9"></a>L12–19 | 表 | `players` |  | 玩家存档表：一行是一个存档（游客或已绑定账号），整份游戏状态以 JSON 文本放在 `state_json`。行只在 `createGuest`（`POST /api/guest`）里插入，只在 `deleteGuestAccount`（`POST /api/delete_guest`，仅限游客）里删除；更新有两类：`registerAccount` 绑定邮箱时写 `account_id`，`app/draw.js` 的 `runIdempotent` 和 `app/showcase.js` 的 `setShowcase` 在事务里读出、修改并回写 `state_json`（同时 `version + 1`）。`sessions`、`guest_devices` 通过外键指向它并随它级联删除，`sessionByToken` 每次鉴权都联表读它。 |
| <a id="u-8ceee67869"></a>L13 | 列 | ↳ `players.player_id` | `TEXT NOT NULL PRIMARY KEY` | 存档主键，也是前后端通用的玩家编号。由 `app/util.js` 的 `randomPlayerId` 生成：`RI-` 加 10 位大写十六进制，共 13 个字符；主键撞号会变成 `ER_DUP_ENTRY`，`createGuest` 的循环 `attempt < 5` 含首次在内最多尝试 5 次，仍失败则抛普通 `Error`「无法生成唯一的玩家编号」。它会写进状态的 `player` 字段，前端用 `X-RI-Player` 请求头回传做存档切换校验（不一致返回 412），`GET /api/public_showcase/:player` 也按它查询。 |
| <a id="u-84d49d4cc9"></a>L14 | 列 | ↳ `players.account_id` | `INTEGER NULL UNIQUE REFERENCES accounts(id) ON DELETE SET NULL` | 存档绑定的账号，`NULL` 表示游客存档；`UNIQUE` 保证一个账号最多绑定一个存档，外键 `accounts(id)` 在账号被删时把它置回 `NULL`。`registerAccount` 绑定邮箱时写入；`login` 按它找到账号的存档（找不到抛 500「账号没有绑定存档。」），`sessionByToken` 读出后用来判断会话是否属于正式账号（正式账号跳过游客设备校验），`deleteGuestAccount` 用它拒绝注销正式账号（409）。 |
| <a id="u-318a7a96a2"></a>L15 | 列 | ↳ `players.state_json` | `TEXT NOT NULL` | 整份玩家状态的 JSON 文本（`balance`、`instances`、`counts`、`unlocked`、`auto_sell_cfg`、`showcase` 等字段），新游客的初值是 `data/seed-state.json` 的深拷贝经 `applyDynamicState` 处理后序列化的结果，约 7.6 万字符。`POST /api/state` 经 `sessionByToken` 读出后返回；`runIdempotent`（抽卡、设置自动回收）和 `setShowcase` 在 `BEGIN IMMEDIATE` 事务里整体读出、修改、整体覆盖写回；`getPublicShowcase` 只读。 |
| <a id="u-2293b8478a"></a>L16 | 列 | ↳ `players.version` | `INTEGER NOT NULL DEFAULT 1` | 存档写入次数计数器：建档时为 1，`runIdempotent`（`app/draw.js`）和 `setShowcase`（`app/showcase.js`）每次回写 `state_json` 时执行 `version = version + 1`。`sessionByToken` 和 `list-accounts` 的查询会把它选出来，但目前没有任何地方用它做乐观锁条件或返回给前端，并发安全靠 `app/db.js` 的串行队列和事务保证。 |
| <a id="u-787c0d3492"></a>L17 | 列 | ↳ `players.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 存档创建时间，默认值 `CURRENT_TIMESTAMP`（UTC 文本）。`createGuest` 插入时不显式赋值，之后也没有代码读取它。 |
| <a id="u-31ff9d916b"></a>L18 | 列 | ↳ `players.updated_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 名义上的存档最后修改时间，实际只在插入时取默认值：回写 `state_json` 的两条 `UPDATE players` 都没有更新它，本文件也没有触发器（旧 MariaDB 表靠 `ON UPDATE CURRENT_TIMESTAMP`），所以它恒等于建档时间。`app/admin.js` 的 `list-accounts` 查询里选了 `p.updated_at`，但没有打印。 |
| <a id="u-bc3def1328"></a>L21–31 | 表 | `sessions` |  | 登录会话表：一行对应浏览器里的一个会话 Cookie（名字取 `config.cookieName`，默认 `ark_sid`），库里只存令牌的 SHA-256。由 `app/auth.js` 的 `createSession` 插入（`createGuest` 游客入场、`login` 登录）；`sessionByToken` 按 `token_hash` 且 `expires_at` 大于当前秒查找，并联出 `players`、`accounts`，是所有 `requireSession` 鉴权的数据来源；行建好后只有两处更新：`registerAccount` 把该存档所有会话的 `account_id` 改成新账号，`getSessionDetailed` 给 `device_hash` 为空的游客会话回填设备散列。`logout`、`login`（替换旧 Cookie 的会话）、`resetPassword`、`deleteGuestAccount` 和 `admin.js revoke-sessions` 会删行（删除 `players` 行也会级联删除）；过期的行没有定时清理。 |
| <a id="u-2ae2085b72"></a>L22 | 列 | ↳ `sessions.token_hash` | `TEXT NOT NULL PRIMARY KEY` | 会话令牌的 SHA-256 十六进制串（64 个字符），主键。明文令牌是 `randomToken(32)` 生成的 32 字节 base64url 串，只存在于 Cookie 里；`sessionByToken`、`logout`、`login` 都是把 Cookie 值经 `sha256Hex` 后按本列查找或删除，所以拿到数据库也得不到可用的令牌。 |
| <a id="u-217cc83c5c"></a>L23 | 列 | ↳ `sessions.player_id` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 会话所属的存档，外键 `players(player_id)`，存档被删时会话级联删除。`sessionByToken` 用它联表取 `state_json`；按存档批量操作会话的语句都走这一列：`registerAccount` 的 `UPDATE sessions SET account_id`，以及 `deleteGuestAccount`、`resetPassword`、`revoke-sessions` 的 `DELETE`。 |
| <a id="u-227aff9d67"></a>L24 | 列 | ↳ `sessions.account_id` | `INTEGER NULL REFERENCES accounts(id) ON DELETE SET NULL` | 建会话时账号编号的冗余副本：`login` 写入账号 `id`，游客会话为 `NULL`，`registerAccount` 绑定邮箱后把该存档所有会话的这一列更新为新账号；账号被删时置 `NULL`。注意鉴权并不读它：`sessionByToken` 选的是 `players.account_id`，所以本列目前只写不读。 |
| <a id="u-0ca305e610"></a>L25 | 列 | ↳ `sessions.device_hash` | `TEXT NULL` | 游客会话绑定的设备指纹：请求头 `X-RI-Device`（转小写后须匹配 `/^[0-9a-f]{32,128}$/`）经 `sha256Hex` 得到的值，由 `requestDeviceHash` 计算。`createGuest` 建会话时写入；`login` 建的正式账号会话为 `NULL` 且不受设备限制。`getSessionDetailed` 对游客会话比对本列与当前设备，不一致返回原因 `guest_device`（`requireSession` 抛 401「游客存档仅限原设备使用，请使用账号登录。」）；本列为 `NULL` 的游客会话会在首次请求时对照 `guest_devices` 后回填。 |
| <a id="u-abf87669ae"></a>L26 | 列 | ↳ `sessions.expires_at` | `INTEGER NOT NULL` | 会话过期时刻，Unix 秒，建会话时固定写 `nowSec() + config.sessionTtlSec`（默认 30 天，由环境变量 `ARK_SESSION_DAYS` 决定），与 Cookie 的 `Max-Age` 一致。`sessionByToken` 只认 `expires_at` 大于当前秒的行，过期即视为未登录（`POST /api/session` 返回原因 `expired` 并清 Cookie）；会话不会续期，也没有代码删除过期行。 |
| <a id="u-533934f74f"></a>L27 | 列 | ↳ `sessions.last_seen` | `INTEGER NOT NULL` | 名义上的最近活跃时间（Unix 秒），但只在 `createSession` 插入时写一次 `nowSec()`，之后没有任何语句更新或读取它，实际等同于会话创建时刻。 |
| <a id="u-27ca742779"></a>L28 | 列 | ↳ `sessions.ip` | `TEXT NULL` | 建会话时的客户端 IP，取 Fastify 的 `req.ip`（`config.trustProxy` 默认开启，所以在 nginx 后面拿到的是转发头里的地址），取不到时为 `NULL`。只用于留痕，代码中没有读取。 |
| <a id="u-6bd3d8aaef"></a>L29 | 列 | ↳ `sessions.user_agent` | `TEXT NULL` | 建会话时的 `User-Agent` 请求头，截断到前 500 个字符；请求没有该头时写入的是空字符串而不是 `NULL`。只用于留痕，代码中没有读取。 |
| <a id="u-b017c773f9"></a>L30 | 列 | ↳ `sessions.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 会话创建时间，默认值 `CURRENT_TIMESTAMP`（UTC 文本）；`createSession` 不显式赋值，也没有代码读取。注意它是文本时间戳，而同表的 `expires_at`、`last_seen` 是 Unix 秒整数。 |
| <a id="u-05a1344aed"></a>L33 | 索引 | `idx_sessions_player` | ON `sessions(player_id)` | `sessions(player_id)` 上的普通索引，加速按存档操作会话：`DELETE FROM sessions WHERE player_id = ?`（游客注销）、`DELETE ... WHERE player_id IN (SELECT ...)`（重置密码、`revoke-sessions`）、`UPDATE sessions SET account_id = ? WHERE player_id = ?`（绑定邮箱），以及删除 `players` 行时的外键级联。 |
| <a id="u-c75c4c364f"></a>L34 | 索引 | `idx_sessions_expires` | ON `sessions(expires_at)` | `sessions(expires_at)` 上的普通索引，为按过期时间批量清理会话预留。当前代码里没有只按 `expires_at` 过滤的语句（查会话走主键 `token_hash`），也没有清理过期会话的任务，所以这个索引暂时用不上。 |
| <a id="u-1992459a5a"></a>L36–41 | 表 | `guest_devices` |  | 游客设备映射表，用来保证一台设备只有一个游客存档：一行把设备指纹散列映射到一个游客存档。`createGuest` 先查映射，存在且存档仍是游客就复用该存档并新建会话，否则新建存档和映射；发现映射指向已绑定账号的存档时会先删掉再重建。存档绑定账号（`registerAccount`）或游客注销（`deleteGuestAccount`）时映射被删除；`getSessionDetailed` 还用它核对或补建 `device_hash` 为空的游客会话的映射。 |
| <a id="u-09cad9f4c8"></a>L37 | 列 | ↳ `guest_devices.device_hash` | `TEXT NOT NULL PRIMARY KEY` | 设备指纹散列，主键：与 `sessions.device_hash` 同一算法，即 `X-RI-Device` 头转小写后的 SHA-256 十六进制；原始设备号由前端 `ensureDeviceId` 生成并保存在 localStorage 和第一方 Cookie 里。主键冲突被转成 `ER_DUP_ENTRY`，`createGuest` 借此重试、`getSessionDetailed` 借此回查，用来处理并发建档。 |
| <a id="u-e0b87b3cde"></a>L38 | 列 | ↳ `guest_devices.player_id` | `TEXT NOT NULL UNIQUE REFERENCES players(player_id) ON DELETE CASCADE` | 该设备对应的游客存档，`UNIQUE`（一个存档只能挂在一台设备上）并以外键 `players(player_id)` 级联删除。`createGuest` 联表读出存档的 `account_id`、`state_json` 来决定是否续用；`getSessionDetailed` 比较它与会话的 `player_id`，不一致返回 `guest_device`；`registerAccount`、`deleteGuestAccount` 按它删除映射。 |
| <a id="u-bf8bfacbf4"></a>L39 | 列 | ↳ `guest_devices.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 映射创建时间，也就是该设备首次建立这个游客存档的时间，默认值 `CURRENT_TIMESTAMP`。代码不显式写它，也不读取。 |
| <a id="u-39884fbd8b"></a>L40 | 列 | ↳ `guest_devices.last_seen_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 设备最近一次通过 `POST /api/guest` 续用游客存档的时间（UTC 文本）。插入时取默认值；`createGuest` 复用已有存档时执行 `UPDATE guest_devices SET last_seen_at = NOW()`，其中 `NOW()` 由 `app/db.js` 的 `adaptSql` 改写成 `CURRENT_TIMESTAMP`。普通带 Cookie 的请求不会更新它，也没有代码读取。 |
| <a id="u-d7218571cf"></a>L44–49 | 表 | `device_perks` |  | 每台设备领过的新手福利。绑定或注销游客后，同一台设备再建的新存档照它来：不再发新手缘元，当天签到和当周低保也沿用。 |
| <a id="u-9f591e8456"></a>L45 | 列 | ↳ `device_perks.device_hash` | `TEXT NOT NULL PRIMARY KEY` | 设备标识的哈希，与 `guest_devices.device_hash` 相同；主键。 |
| <a id="u-e45496d8c5"></a>L46 | 列 | ↳ `device_perks.checkin_day` | `TEXT NULL` | 这台设备最近一次签到的日期（北京时间），没签过为空。 |
| <a id="u-3c14b104a8"></a>L47 | 列 | ↳ `device_perks.relief_week` | `TEXT NULL` | 这台设备最近一次领低保的那一周，没领过为空。 |
| <a id="u-1e79100436"></a>L48 | 列 | ↳ `device_perks.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 记录创建时间。 |
| <a id="u-eda4dda6d7"></a>L50 | 语句 | `INSERT OR IGNORE INTO device_perks (device_hash) SELECT device_hash F…` |  | 每次启动补记：已有游客存档的设备都算领过新手缘元。 |
| <a id="u-0d8f31d337"></a>L51 | 语句 | `INSERT OR IGNORE INTO device_perks (device_hash) SELECT DISTINCT devi…` |  | 每次启动补记：会话里出现过的设备也算领过，覆盖已经绑定过账号的设备。 |
| <a id="u-dbb43f29e0"></a>L54–58 | 表 | `avatars` |  | 玩家头像图片，每人最多一张；删除玩家时一起删。 |
| <a id="u-e6cc0f8fb6"></a>L55 | 列 | ↳ `avatars.player_id` | `TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE` | 头像所属玩家，主键，外键级联删除。 |
| <a id="u-d8e05744aa"></a>L56 | 列 | ↳ `avatars.token` | `TEXT NOT NULL UNIQUE` | 图片的随机编号，出现在图片地址里，换头像就换。 |
| <a id="u-08bd5353cc"></a>L57 | 列 | ↳ `avatars.data` | `BLOB NOT NULL` | JPEG 图片数据。 |
| <a id="u-1d24ea1f5e"></a>L60–68 | 表 | `recovery_codes` |  | 密码恢复码表：项目没有邮件找回，管理员用 `node app/admin.js issue-recovery-code <email>` 调 `issueRecoveryCode` 签发一次性恢复码，库里只存散列。签发时先把该账号所有未用的码标记为已用，再插入新码（默认 2 小时有效）；`resetPassword`（`POST /api/reset_password`）要求账号匹配、散列匹配、`used_at IS NULL` 且未过期，通过后改密码、标记已用并删除该账号的全部会话。`admin.js revoke-recovery-codes` 可作废未用的码；除账号被删触发级联外，行不会被删除。 |
| <a id="u-51c9540423"></a>L61 | 列 | ↳ `recovery_codes.id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | 恢复码行的自增主键。`resetPassword` 先查出匹配行的 `id`，再在事务里用 `UPDATE recovery_codes SET used_at = ? WHERE id = ?` 把这一条标记为已用。 |
| <a id="u-a7b8dddd68"></a>L62 | 列 | ↳ `recovery_codes.account_id` | `INTEGER NOT NULL REFERENCES accounts(id) ON DELETE CASCADE` | 恢复码所属账号，外键 `accounts(id)` 级联删除。签发、作废（对 `used_at IS NULL` 的批量更新）和 `resetPassword` 的查找都以它为首要条件，因此一个码只能用于签发给的那个邮箱。 |
| <a id="u-ebd45d2740"></a>L63 | 列 | ↳ `recovery_codes.code_hash` | `TEXT NOT NULL` | 恢复码的 SHA-256 十六进制串，由 `recoveryCodeHash` 对紧凑形式计算：`RIPR` 加 28 位取自 `ABCDEFGHJKLMNPQRSTUVWXYZ23456789` 的字符，共 32 位、无连字符、全大写。明文（`RIPR-XXXX-...` 的分组格式）只在签发时由管理 CLI 打印一次；用户提交的码经 `normalizeRecoveryCode` 去掉空白和连字符并转大写后再散列比对。本列没有唯一约束。 |
| <a id="u-881a90ee33"></a>L64 | 列 | ↳ `recovery_codes.expires_at` | `INTEGER NOT NULL` | 恢复码过期时刻，Unix 秒，签发时写 `now + config.recoveryCodeTtlSec`（默认 2 小时，由环境变量 `ARK_RECOVERY_TTL_HOURS` 决定）。`resetPassword` 只接受 `expires_at` 大于当前秒的码，否则抛 `HttpError(400, '恢复码无效或已过期。')`。 |
| <a id="u-a9b811b23b"></a>L65 | 列 | ↳ `recovery_codes.used_at` | `INTEGER NULL` | 恢复码失效时刻（Unix 秒），`NULL` 表示仍可用。有三处会写它：`resetPassword` 成功后标记本条、`issueRecoveryCode` 签发新码前作废该账号的所有旧码、`admin.js revoke-recovery-codes` 手动作废；所以非空不一定代表这个码被用来改过密码，也可能是被新码顶替或被撤销。 |
| <a id="u-c4400e26d0"></a>L66 | 列 | ↳ `recovery_codes.created_by` | `TEXT NOT NULL DEFAULT 'admin-cli'` | 签发来源标记，默认值 `'admin-cli'`；唯一的写入点 `issueRecoveryCode` 也显式写 `'admin-cli'`。目前没有其他取值，也没有代码读取。 |
| <a id="u-f5fe69d50b"></a>L67 | 列 | ↳ `recovery_codes.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 恢复码签发时间（UTC 文本）。`issueRecoveryCode` 的 INSERT 里显式写 `NOW()`，由 `adaptSql` 改写为 `CURRENT_TIMESTAMP`，效果与默认值相同；没有代码读取。 |
| <a id="u-aa2f6b581b"></a>L70 | 索引 | `idx_recovery_account` | ON `recovery_codes(account_id, used_at)` | `recovery_codes(account_id, used_at)` 复合索引，对应「某账号的未用恢复码」这一访问模式：`resetPassword` 的查找（`account_id = ? AND code_hash = ? AND used_at IS NULL AND expires_at > ?`），以及 `issueRecoveryCode`、`revoke-recovery-codes` 的 `UPDATE ... WHERE account_id = ? AND used_at IS NULL`。 |
| <a id="u-80ba534587"></a>L71 | 索引 | `idx_recovery_expires` | ON `recovery_codes(expires_at)` | `recovery_codes(expires_at)` 上的普通索引，为按过期时间清理恢复码预留。当前没有只按 `expires_at` 过滤的语句，也没有清理任务，过期的码会一直留在表里。 |
| <a id="u-71e8100237"></a>L73–82 | 表 | `idempotency` |  | 写操作的幂等记录表，主键是表级约束 `PRIMARY KEY (player_id, request_id)`。`app/draw.js` 的 `runIdempotent`（`POST /api/draw` 和 `POST /api/set_auto_sell`）在同一事务里先查这张表：命中且请求散列一致就直接返回保存的响应，不会重复扣费或发卡；未命中则执行变更、回写 `players.state_json` 后插入一行。表对 `players` 没有外键，所以 `deleteGuestAccount` 手动执行 `DELETE FROM idempotency WHERE player_id = ?`；除此之外行不会被清理，表会一直增长。 |
| <a id="u-d6b6ab1f18"></a>L74 | 列 | ↳ `idempotency.player_id` | `TEXT NOT NULL` | 发起请求的存档编号（`session.player_id`），联合主键的第一列，使请求编号只需在单个玩家范围内唯一。没有外键约束，存档删除时靠 `deleteGuestAccount` 手动清理对应的行。 |
| <a id="u-7ef65256c8"></a>L75 | 列 | ↳ `idempotency.request_id` | `TEXT NOT NULL` | 客户端生成的请求编号（前端 `requestId()` 产生 UUID 或 32 位十六进制），服务端取请求体 `request_id` 字符串去首尾空格后截断到 64 个字符；缺失或为空时 `runIdempotent` 抛 `HttpError(400, '缺少请求编号。')`。它与 `player_id` 组成联合主键，重试同一请求必须带相同的编号。 |
| <a id="u-93c5d68721"></a>L76 | 列 | ↳ `idempotency.action` | `TEXT NOT NULL` | 动作名，目前只有 `'draw'` 和 `'set_auto_sell'` 两个取值（`runIdempotent` 的第三个参数）。只写不读：命中判断只看 `player_id` 加 `request_id`，`action` 也不参与 `request_hash` 的计算。因此不同动作复用同一个请求编号时，请求体不同会得到 409「请求编号与内容不一致，请刷新后重试。」，请求体若完全相同则直接返回先前那个动作保存的响应、不执行新动作。 |
| <a id="u-ef0af804e2"></a>L77 | 列 | ↳ `idempotency.request_hash` | `TEXT NOT NULL` | 整个请求体的指纹：`sha256Hex(JSON.stringify(body))`，请求体里的 `request_id` 本身也参与计算。重放时若同一请求编号下的散列不一致，`runIdempotent` 抛 `HttpError(409, '请求编号与内容不一致，请刷新后重试。')`，防止同一编号被用于不同内容。 |
| <a id="u-70e4c683f2"></a>L78 | 列 | ↳ `idempotency.status` | `TEXT NOT NULL DEFAULT 'done'` | 处理状态，默认 `'done'`。`runIdempotent` 只在变更成功后才插入行并显式写 `'done'`，没有「处理中」之类的其他取值，也没有代码读取该列。 |
| <a id="u-a5efe9de32"></a>L79 | 列 | ↳ `idempotency.response_json` | `TEXT NULL` | 首次处理时返回给客户端的完整响应 JSON（`{...extras, state}`，包含整份玩家状态，所以单行体积不小于 `state_json`）。重放请求命中后经 `JSON.parse` 原样返回；若为 `NULL` 则抛 `HttpError(409, '请求正在处理，请稍后重试。')`。当前代码总是写入非空值，`NULL` 分支只是为预留的「处理中」行准备的。 |
| <a id="u-a627929763"></a>L80 | 列 | ↳ `idempotency.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 幂等记录的创建时间，默认值 `CURRENT_TIMESTAMP`。没有代码读取，也没有按时间清理旧记录的逻辑（旧 MariaDB 表上的 `idx_idempotency_created` 索引在这里没有保留）。 |
| <a id="u-cc73890259"></a>L81 | 约束 | ↳ `PRIMARY KEY (player_id, request_id)` | `PRIMARY KEY (player_id, request_id)` |  |
| <a id="u-d1a267bddd"></a>L83 | 索引 | `idx_idempotency_created` | ON `idempotency(created_at)` | 按写入时间找抽卡去重记录，定时清理用。 |
| <a id="u-f3ff663b83"></a>L85–88 | 表 | `pass_serials` |  | 改成随机钢印号之前，每款卡按顺序发到的最后一个号，一行对应一个卡面键。现在代码不再读写它，只在 `006_random_serial` 迁移时把 1 到 `last_serial` 搬进 `pass_stamps`，保证旧号不会再发。 |
| <a id="u-5525f7deb1"></a>L86 | 列 | ↳ `pass_serials.card_key` | `TEXT NOT NULL PRIMARY KEY` | 卡面键，主键，格式为 `<干员 id>:<阶段>`（如 `char_002_amiya:1`，阶段为 1 或 2），与 `app/catalog.js` 里 `cards` 映射的键以及玩家状态中 `instances[].key` 一致。 |
| <a id="u-a503585385"></a>L87 | 列 | ↳ `pass_serials.last_serial` | `INTEGER NOT NULL` | 该卡已发出的最大序号；下一张的序号是它加一，首张为 1。`app/draw.js` 的 `valuation` 对 `serial_number <= 10` 的实例一律记 `low_serial` 并标记受保护，但回收价只有在磨损 `< 0.65` 或 `> 0.85` 时才加 `max(1, floor(base / 10))`，磨损在 0.65~0.85 之间不加。自动回收规则 `protect_serial_lte`（默认 10）也按序号豁免，所以这个计数直接影响卡的估值和是否被回收。 |
| <a id="u-042b783934"></a>L91–95 | 表 | `pass_stamps` | `WITHOUT ROWID` | 每款卡已经发出的钢印号，一行一个号。`app/draw.js` 的 `takeSerial` 靠主键 `(card_key, serial)` 保证同一款不重复；被自动回收的卡也占号，记录不删除。 |
| <a id="u-f30524cf1a"></a>L92 | 列 | ↳ `pass_stamps.card_key` | `TEXT NOT NULL` | 卡面键，即卡的 `key`，如 `char_002_amiya:1`。 |
| <a id="u-cb8622c0c3"></a>L93 | 列 | ↳ `pass_stamps.serial` | `INTEGER NOT NULL` | 已发出的钢印号，从 0 开始，对应实例的 `serial_number`，前端补成四位显示。 |
| <a id="u-d306d80560"></a>L94 | 约束 | ↳ `PRIMARY KEY (card_key, serial)` | `PRIMARY KEY (card_key, serial)` |  |
| <a id="u-e5b74b03ae"></a>L97–100 | 表 | `pass_counters` |  | 通用的具名全局计数器表（键值对）。目前只有一行 `name = 'instance'`，供 `app/draw.js` 的 `allocateInstanceIds(conn, count)` 在抽卡事务里一次性预留 `count` 个连续的通行证实例编号。 |
| <a id="u-1fe7c48139"></a>L98 | 列 | ↳ `pass_counters.name` | `TEXT NOT NULL PRIMARY KEY` | 计数器名称，主键。代码中唯一使用的取值是 `'instance'`，即通行证实例编号计数器。 |
| <a id="u-4b503ce545"></a>L99 | 列 | ↳ `pass_counters.value` | `INTEGER NOT NULL` | 计数器当前值。对 `'instance'` 而言是已分配出去的最大 `instance_id`：`allocateInstanceIds` 返回 `value + 1` 作为本次的第一个编号，并执行 `value = value + count`；每抽一张（包括被自动回收的）消耗一个编号，因此 `instance_id` 全服唯一且递增。 |
| <a id="u-af204d8d30"></a>L102–105 | 表 | `schema_migrations` |  | 迁移版本标记表，沿用旧 MariaDB 迁移脚本的做法。SQLite 版只由本文件末尾的四条 `INSERT OR IGNORE` 写入标记，`app/` 下没有任何代码读取它，也不存在按版本执行迁移的机制；它只是让运维能看出这个库相当于哪一版结构。 |
| <a id="u-7c9cbe964a"></a>L103 | 列 | ↳ `schema_migrations.version` | `TEXT NOT NULL PRIMARY KEY` | 迁移标识字符串，主键。现有取值为 `001_init`、`002_draw`、`003_device_guest`（对应 `sql/` 下同名的历史 MariaDB 脚本）和 `004_sqlite`（表示切换到 SQLite，没有对应的脚本文件）。 |
| <a id="u-00faad6117"></a>L104 | 列 | ↳ `schema_migrations.applied_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 标记写入时间，默认值 `CURRENT_TIMESTAMP`。四条标记都在首次建库时一起插入，所以它实际上等于这个 SQLite 文件的初始化时间。 |
| <a id="u-d823fd024c"></a>L107 | 语句 | `INSERT OR IGNORE INTO pass_counters (name, value) VALUES ('instance',…` |  | 预置 `pass_counters` 的 `'instance'` 行，初值 0，使第一张抽出的通行证 `instance_id` 为 1。用 `INSERT OR IGNORE`，所以每次进程启动重跑本文件都不会重置计数；`allocateInstanceIds` 每次抽卡前也会执行同样的补行语句（它写的 `INSERT IGNORE` 由 `adaptSql` 改写）。 |
| <a id="u-69034ccc76"></a>L108 | 语句 | `INSERT OR IGNORE INTO schema_migrations (version) VALUES ('001_init')` |  | 写入迁移标记 `001_init`，表示库结构已包含旧脚本 `sql/001_init.sql` 的内容（`accounts`、`players`、`sessions`、`recovery_codes`、`idempotency`、`schema_migrations`）。`INSERT OR IGNORE` 保证重复执行没有副作用；没有代码读取这个标记。 |
| <a id="u-b4d801dfda"></a>L109 | 语句 | `INSERT OR IGNORE INTO schema_migrations (version) VALUES ('002_draw')` |  | 写入迁移标记 `002_draw`，对应旧脚本 `sql/002_draw.sql` 引入的两张抽卡计数表 `pass_serials` 和 `pass_counters`。重复执行时被 `OR IGNORE` 忽略。 |
| <a id="u-7834842841"></a>L110 | 语句 | `INSERT OR IGNORE INTO schema_migrations (version) VALUES ('003_device…` |  | 写入迁移标记 `003_device_guest`，对应旧脚本 `sql/003_device_guest.sql` 的改动：`sessions.device_hash` 列和 `guest_devices` 表（游客存档绑定设备）。重复执行时被 `OR IGNORE` 忽略。 |
| <a id="u-e843e43e11"></a>L111 | 语句 | `INSERT OR IGNORE INTO schema_migrations (version) VALUES ('004_sqlite…` |  | 写入迁移标记 `004_sqlite`，表示数据库已从 MariaDB 换成这个单文件 SQLite 结构；`sql/` 目录里没有同名脚本，这个版本号只出现在本文件。重复执行时被 `OR IGNORE` 忽略。 |
| <a id="u-cffd451611"></a>L113 | 注释 | `-- 旧版农庄的关注关系，现在只在升级时读一次，搬进下面的 friends 和 friend_requests。农庄存…` |  |  |
| <a id="u-8f499aae5f"></a>L115–121 | 表 | `follows` |  | 农庄的关注关系，一行表示 `follower_id` 关注了 `followee_id`；双方互相关注才能串门。不能关注自己，玩家删除时级联删除。 |
| <a id="u-6256bf60e3"></a>L116 | 列 | ↳ `follows.follower_id` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 关注方的玩家编号。 |
| <a id="u-791b496ec2"></a>L117 | 列 | ↳ `follows.followee_id` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 被关注方的玩家编号。 |
| <a id="u-41f6cf5924"></a>L118 | 列 | ↳ `follows.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 关注时间，默认当前时间。 |
| <a id="u-d222c7a370"></a>L119 | 约束 | ↳ `PRIMARY KEY (follower_id, followee_id)` | `PRIMARY KEY (follower_id, followee_id)` |  |
| <a id="u-798a39c5ed"></a>L120 | 约束 | ↳ `CHECK (follower_id <> followee_id)` | `CHECK (follower_id <> followee_id)` |  |
| <a id="u-13bb6faf66"></a>L122 | 索引 | `idx_follows_followee` | ON `follows(followee_id)` | 按被关注方查「谁关注了我」用的索引。 |
| <a id="u-ebafda6b00"></a>L124 | 注释 | `-- 农庄好友：一对好友只存一行，编号小的在前。成为好友要先申请、对方同意，同意后申请就删掉。` |  |  |
| <a id="u-3bb157c89d"></a>L126–132 | 表 | `friends` |  | 农庄好友：一对好友只存一行，编号小的在 `player_a`；玩家被删时一起删。 |
| <a id="u-27afcfa30e"></a>L127 | 列 | ↳ `friends.player_a` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 好友中编号较小的一方。 |
| <a id="u-db0e909d0c"></a>L128 | 列 | ↳ `friends.player_b` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 好友中编号较大的一方。 |
| <a id="u-cf954e20f0"></a>L129 | 列 | ↳ `friends.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 成为好友的时间，好友列表按它从新到旧排。 |
| <a id="u-23d58b3c68"></a>L130 | 约束 | ↳ `PRIMARY KEY (player_a, player_b)` | `PRIMARY KEY (player_a, player_b)` |  |
| <a id="u-79225adb12"></a>L131 | 约束 | ↳ `CHECK (player_a < player_b)` | `CHECK (player_a < player_b)` |  |
| <a id="u-d5c24bd463"></a>L133 | 索引 | `idx_friends_b` | ON `friends(player_b)` | 按编号较大的一方找好友。 |
| <a id="u-3450b34a5f"></a>L136–143 | 表 | `friend_requests` |  | 好友申请：一方向另一方只有一条，同意后删除；玩家被删时一起删。 |
| <a id="u-df7ab8c90d"></a>L137 | 列 | ↳ `friend_requests.from_id` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 发出申请的玩家。 |
| <a id="u-28a73199ea"></a>L138 | 列 | ↳ `friend_requests.to_id` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 收到申请的玩家。 |
| <a id="u-09bc23d4e4"></a>L139 | 列 | ↳ `friend_requests.status` | `TEXT NOT NULL DEFAULT 'pending'` | 申请状态：`pending` 等对方处理，`rejected` 已被拒绝，申请人不能再发。 |
| <a id="u-5868213c60"></a>L140 | 列 | ↳ `friend_requests.created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | 申请时间，列表按它从新到旧排。 |
| <a id="u-814d3bd909"></a>L141 | 约束 | ↳ `PRIMARY KEY (from_id, to_id)` | `PRIMARY KEY (from_id, to_id)` |  |
| <a id="u-4c4bfb224c"></a>L142 | 约束 | ↳ `CHECK (from_id <> to_id)` | `CHECK (from_id <> to_id)` |  |
| <a id="u-5e71d29442"></a>L144 | 索引 | `idx_friend_requests_to` | ON `friend_requests(to_id, status)` | 按收件人和状态找申请。 |
| <a id="u-5d0685ebaa"></a>L147–150 | 语句 | `INSERT OR IGNORE INTO friends (player_a, player_b, created_at) SELECT…` |  | 迁移 `007_farm_friends` 的一部分：旧版互相关注的两人直接成为好友。没登记过这次迁移时才执行。 |
| <a id="u-06865ac78d"></a>L151–154 | 语句 | `INSERT OR IGNORE INTO friend_requests (from_id, to_id, created_at) SE…` |  | 迁移 `007_farm_friends` 的一部分：旧版的单向关注变成等对方同意的申请。没登记过这次迁移时才执行。 |
| <a id="u-5461048378"></a>L155 | 语句 | `INSERT OR IGNORE INTO schema_migrations (version) VALUES ('007_farm_f…` |  | 登记迁移 `007_farm_friends`，之后重启不会再搬一次。 |
| <a id="u-479f152755"></a>L157 | 注释 | `-- 模拟股市。资金池与持仓赔付的单位是「厘」（1 缘元 = 1000 厘），保证金是整数缘元。` |  |  |
| <a id="u-3245d8a884"></a>L159–164 | 表 | `market_symbols` |  | 每个标的一行的当前行情，每跳整行覆盖；服务重启后从这里恢复。 |
| <a id="u-1ea8c2e06d"></a>L160 | 列 | ↳ `market_symbols.code` | `TEXT NOT NULL PRIMARY KEY` | 标的代码，主键。 |
| <a id="u-5f27a5a6a1"></a>L161 | 列 | ↳ `market_symbols.price` | `REAL NOT NULL` | 当前价，便于直接查询，与 `state_json` 中的价格一致。 |
| <a id="u-39a3974dc3"></a>L162 | 列 | ↳ `market_symbols.state_json` | `TEXT NOT NULL` | 完整行情状态 JSON：价格、剧本、波动冲击和各周期未完成 K 线。含未公开的剧本，不能返回给前端。 |
| <a id="u-9fc37b31fb"></a>L163 | 列 | ↳ `market_symbols.updated_at` | `INTEGER NOT NULL` | 最近一跳的时间（秒）。 |
| <a id="u-6b93d02fd3"></a>L166–176 | 表 | `market_candles` | `WITHOUT ROWID` | 已完成的 K 线，按标的、周期、起始时间唯一；未完成的在 `market_symbols.state_json` 里。超出保留期由 `prune` 删除。 |
| <a id="u-1eca3d2e40"></a>L167 | 列 | ↳ `market_candles.code` | `TEXT NOT NULL` | 标的代码，对应 `market_symbols.code`，主键的一部分。 |
| <a id="u-d21c885f88"></a>L168 | 列 | ↳ `market_candles.tf` | `INTEGER NOT NULL` | K 线周期（秒）。 |
| <a id="u-7cb39f6536"></a>L169 | 列 | ↳ `market_candles.t` | `INTEGER NOT NULL` | K 线起始时间（秒）。 |
| <a id="u-6f456c0c0e"></a>L170 | 列 | ↳ `market_candles.o` | `REAL NOT NULL` | 这根 K 线的开盘价，拆合股时按倍数调整。 |
| <a id="u-40f513cf45"></a>L171 | 列 | ↳ `market_candles.h` | `REAL NOT NULL` | 这根 K 线的最高价，拆合股时按倍数调整。 |
| <a id="u-808bc1f0da"></a>L172 | 列 | ↳ `market_candles.l` | `REAL NOT NULL` | 这根 K 线的最低价，拆合股时按倍数调整。 |
| <a id="u-3f7821e085"></a>L173 | 列 | ↳ `market_candles.c` | `REAL NOT NULL` | 这根 K 线的收盘价，拆合股时按倍数调整。 |
| <a id="u-aa6d0cc452"></a>L174 | 列 | ↳ `market_candles.v` | `INTEGER NOT NULL` | 展示用成交量，不对应真实成交。 |
| <a id="u-e12d92aca2"></a>L175 | 约束 | ↳ `PRIMARY KEY (code, tf, t)` | `PRIMARY KEY (code, tf, t)` |  |
| <a id="u-887a28482f"></a>L178–187 | 表 | `market_pool` |  | 资金池账目，只有一行，金额单位为厘；`CHECK` 约束保证余额、押金、锁定和返还基金都不为负。 |
| <a id="u-00e5eb7ba9"></a>L179 | 列 | ↳ `market_pool.id` | `INTEGER PRIMARY KEY CHECK (id = 1)` | 固定为 1，保证单行。 |
| <a id="u-e23b317147"></a>L180 | 列 | ↳ `market_pool.seed` | `INTEGER NOT NULL` | 初始资金，只在首次建库时写入。 |
| <a id="u-64184d4586"></a>L181 | 列 | ↳ `market_pool.balance` | `INTEGER NOT NULL CHECK (balance >= 0)` | 资金池余额，盈利从这里付，亏损和费用进这里。 |
| <a id="u-62dc7d27b8"></a>L182 | 列 | ↳ `market_pool.escrow` | `INTEGER NOT NULL CHECK (escrow >= 0)` | 玩家未了结仓位的保证金合计。 |
| <a id="u-db68b8f24e"></a>L183 | 列 | ↳ `market_pool.reserved` | `INTEGER NOT NULL CHECK (reserved >= 0)` | 为未了结仓位锁定的最高赔付合计，始终不超过余额。 |
| <a id="u-a82e2d756b"></a>L184 | 列 | ↳ `market_pool.burned` | `INTEGER NOT NULL` | 每周结算时累计销毁的收割款金额（厘）。 |
| <a id="u-4e9db51950"></a>L185 | 列 | ↳ `market_pool.welfare` | `INTEGER NOT NULL DEFAULT 0 CHECK (welfare >= 0)` | 返还基金余额（厘），来自每周收割款的 20%，用于支付签到加成。 |
| <a id="u-5f4a39c156"></a>L186 | 列 | ↳ `market_pool.welfare_paid` | `INTEGER NOT NULL DEFAULT 0` | 返还基金累计发放给玩家的金额（厘），用于计算总收割额。 |
| <a id="u-a797270906"></a>L189–213 | 表 | `market_positions` |  | 挂单、持仓和已了结交易；同一玩家的请求编号唯一，用于下单去重。玩家删除时级联删除，删除前需先调 `forfeitPositions`。 |
| <a id="u-4cb80db2eb"></a>L190 | 列 | ↳ `market_positions.id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | 自增编号，平仓和修改止盈止损时使用。 |
| <a id="u-d7469a698e"></a>L191 | 列 | ↳ `market_positions.player_id` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 所属玩家，外键级联删除。 |
| <a id="u-fbfec69df1"></a>L192 | 列 | ↳ `market_positions.request_id` | `TEXT NOT NULL` | 客户端请求编号，防止重复下单。 |
| <a id="u-026b00da35"></a>L193 | 列 | ↳ `market_positions.code` | `TEXT NOT NULL` | 交易标的代码，对应 `market_symbols.code`。 |
| <a id="u-fef16834a4"></a>L194 | 列 | ↳ `market_positions.side` | `INTEGER NOT NULL` | 方向：1 做多，-1 做空。 |
| <a id="u-ce590c107c"></a>L195 | 列 | ↳ `market_positions.margin` | `INTEGER NOT NULL` | 保证金，整数缘元。 |
| <a id="u-9282cd8e16"></a>L196 | 列 | ↳ `market_positions.leverage` | `INTEGER NOT NULL` | 杠杆倍数，取值限于引擎的 `LEVERAGES`。 |
| <a id="u-73c8979ceb"></a>L197 | 列 | ↳ `market_positions.reserve` | `INTEGER NOT NULL` | 开仓时锁定的最高赔付，单位厘。 |
| <a id="u-ed77f1c761"></a>L198 | 列 | ↳ `market_positions.fee_rate` | `REAL NOT NULL` | 下单时固定的单边手续费率。 |
| <a id="u-2c5edd0f82"></a>L199 | 列 | ↳ `market_positions.cut_rate` | `REAL NOT NULL` | 下单时固定的盈利抽成比例。 |
| <a id="u-71e5d2fefb"></a>L200 | 列 | ↳ `market_positions.status` | `TEXT NOT NULL` | 状态：`pending` 待成交、`open` 持仓中、`closed` 已了结。 |
| <a id="u-5386b6d3fb"></a>L201 | 列 | ↳ `market_positions.close_req` | `INTEGER NOT NULL DEFAULT 0` | 玩家是否已申请平仓或撤单，下一跳处理。 |
| <a id="u-7d2b058235"></a>L202 | 列 | ↳ `market_positions.tp` | `REAL NULL` | 止盈价，可空。 |
| <a id="u-6052b8f56f"></a>L203 | 列 | ↳ `market_positions.sl` | `REAL NULL` | 止损价，可空。 |
| <a id="u-486f7fdd18"></a>L204 | 列 | ↳ `market_positions.entry` | `REAL NULL` | 开仓成交价，成交前为空。 |
| <a id="u-88ac5e6ab7"></a>L205 | 列 | ↳ `market_positions.open_tick` | `INTEGER NULL` | 成交时的跳数，用于累计持仓费。 |
| <a id="u-c7660b2657"></a>L206 | 列 | ↳ `market_positions.created_at` | `INTEGER NOT NULL` | 下单时间（秒）。 |
| <a id="u-56c7a15ac9"></a>L207 | 列 | ↳ `market_positions.opened_at` | `INTEGER NULL` | 成交时间（秒）。 |
| <a id="u-cb87a49ba9"></a>L208 | 列 | ↳ `market_positions.exit_price` | `REAL NULL` | 了结价格，撤单时为空。 |
| <a id="u-9d07fc328f"></a>L209 | 列 | ↳ `market_positions.reason` | `TEXT NULL` | 了结原因：`liq`、`cap`、`tp`、`sl`、`manual`、`cancel`。 |
| <a id="u-c9b86d057a"></a>L210 | 列 | ↳ `market_positions.payout` | `INTEGER NULL` | 应付给玩家的金额，单位厘，含退回的保证金。 |
| <a id="u-4f37aa85cd"></a>L211 | 列 | ↳ `market_positions.closed_at` | `INTEGER NULL` | 了结时间（秒）。 |
| <a id="u-8af078a6ac"></a>L212 | 约束 | ↳ `UNIQUE (player_id, request_id)` | `UNIQUE (player_id, request_id)` |  |
| <a id="u-ae34bd8273"></a>L215 | 索引 | `idx_market_positions_status` | ON `market_positions(status)` | 按状态取全部未了结仓位，行情循环每跳使用。 |
| <a id="u-70147b72bd"></a>L216 | 索引 | `idx_market_positions_player` | ON `market_positions(player_id, id)` | 按玩家查询持仓和历史。 |
| <a id="u-ced8fe9591"></a>L218–225 | 表 | `market_holdings` |  | 囤股持仓，每个玩家每个标的合并成一行；全部卖出时删除该行。 |
| <a id="u-c890e95d35"></a>L219 | 列 | ↳ `market_holdings.player_id` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 持股玩家，外键关联 `players`，注销时级联删除。 |
| <a id="u-d79d75e688"></a>L220 | 列 | ↳ `market_holdings.code` | `TEXT NOT NULL` | 持有标的的代码，与玩家一起构成主键。 |
| <a id="u-4649392356"></a>L221 | 列 | ↳ `market_holdings.shares` | `REAL NOT NULL` | 持有股数，可为小数；拆股或合股时按比例调整。 |
| <a id="u-730a243a42"></a>L222 | 列 | ↳ `market_holdings.cost` | `INTEGER NOT NULL CHECK (cost > 0)` | 这份持股的总成本（厘），已含买入手续费，必须大于 0。 |
| <a id="u-b1ea1cb994"></a>L223 | 列 | ↳ `market_holdings.opened_at` | `INTEGER NOT NULL` | 首次买入成交的时间，秒级时间戳。 |
| <a id="u-e273f21c2e"></a>L224 | 约束 | ↳ `PRIMARY KEY (player_id, code)` | `PRIMARY KEY (player_id, code)` |  |
| <a id="u-5701057a58"></a>L227–243 | 表 | `market_spot_orders` |  | 囤股买卖订单，同时充当成交历史；自动卖出也会写入一条记录。 |
| <a id="u-cc6fbb17cc"></a>L228 | 列 | ↳ `market_spot_orders.id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | 自增订单编号，按它决定成交先后。 |
| <a id="u-f3f85575e3"></a>L229 | 列 | ↳ `market_spot_orders.player_id` | `TEXT NOT NULL REFERENCES players(player_id) ON DELETE CASCADE` | 下单玩家，外键关联 `players`，注销时级联删除。 |
| <a id="u-32dd77c272"></a>L230 | 列 | ↳ `market_spot_orders.request_id` | `TEXT NOT NULL` | 请求编号，与玩家组成唯一约束用于去重；自动卖出时由服务器随机生成。 |
| <a id="u-c5f3250d00"></a>L231 | 列 | ↳ `market_spot_orders.code` | `TEXT NOT NULL` | 买卖的标的代码，对应 `SYMBOLS` 里的 `code`。 |
| <a id="u-5f1f294ea7"></a>L232 | 列 | ↳ `market_spot_orders.action` | `TEXT NOT NULL` | 订单动作，取值 `buy` 或 `sell`。 |
| <a id="u-400ddf1692"></a>L233 | 列 | ↳ `market_spot_orders.amount` | `INTEGER NOT NULL` | 买入时是缘元金额，卖出时是持股百分比（25、50、100）。 |
| <a id="u-b196ac056e"></a>L234 | 列 | ↳ `market_spot_orders.fee_rate` | `REAL NOT NULL` | 下单时的手续费率，买单成交时使用；卖单按成交时的等级重新计费。 |
| <a id="u-9933af4ed9"></a>L235 | 列 | ↳ `market_spot_orders.status` | `TEXT NOT NULL` | 订单状态，`pending` 等待下一跳成交，`done` 已处理。 |
| <a id="u-98aeda0eec"></a>L236 | 列 | ↳ `market_spot_orders.created_at` | `INTEGER NOT NULL` | 下单时间，秒级时间戳。 |
| <a id="u-9e5584f976"></a>L237 | 列 | ↳ `market_spot_orders.price` | `REAL NULL` | 成交价；尚未成交或作废时为空。 |
| <a id="u-92b029293a"></a>L238 | 列 | ↳ `market_spot_orders.cost` | `INTEGER NULL` | 买入金额或本次卖出对应的成本（厘）。 |
| <a id="u-aed4ae2322"></a>L239 | 列 | ↳ `market_spot_orders.payout` | `INTEGER NULL` | 卖出实际到手金额（厘）；买单为空。 |
| <a id="u-513a788fb7"></a>L240 | 列 | ↳ `market_spot_orders.reason` | `TEXT NULL` | 处理结果：`buy` 买入、`manual` 手动卖出、`cap` 自动卖出、`void` 作废。 |
| <a id="u-a8b6454f6f"></a>L241 | 列 | ↳ `market_spot_orders.done_at` | `INTEGER NULL` | 订单处理完成的时间，超过 60 天的记录会被清理。 |
| <a id="u-325370bc92"></a>L242 | 约束 | ↳ `UNIQUE (player_id, request_id)` | `UNIQUE (player_id, request_id)` |  |
| <a id="u-4939e10c7d"></a>L245 | 索引 | `idx_market_spot_status` | ON `market_spot_orders(status)` | 按状态查找待成交囤股订单的索引，行情循环每跳使用。 |
| <a id="u-d32a7456af"></a>L246 | 索引 | `idx_market_spot_player` | ON `market_spot_orders(player_id, id)` | 按玩家查询囤股订单与历史的索引。 |
| <a id="u-a0952e80e5"></a>L248–259 | 表 | `market_traders` |  | 玩家的股市战绩，累计净赚决定盯盘等级；玩家删除时级联删除。 |
| <a id="u-bb04e7123b"></a>L249 | 列 | ↳ `market_traders.player_id` | `TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE` | 玩家编号，主键。 |
| <a id="u-e4e26fa821"></a>L250 | 列 | ↳ `market_traders.realized` | `INTEGER NOT NULL DEFAULT 0` | 累计已实现净盈亏，单位厘。 |
| <a id="u-78032b8cd8"></a>L251 | 列 | ↳ `market_traders.dust` | `INTEGER NOT NULL DEFAULT 0` | 不足 1 缘元的零头，单位厘，下次结算时并入。 |
| <a id="u-c9b2643c63"></a>L252 | 列 | ↳ `market_traders.peak` | `INTEGER NOT NULL DEFAULT 0` | 累计净盈亏的历史最高值，单位厘。 |
| <a id="u-0d22e8ad1d"></a>L253 | 列 | ↳ `market_traders.trades` | `INTEGER NOT NULL DEFAULT 0` | 已了结交易数，不含撤单。 |
| <a id="u-1bb21f7c73"></a>L254 | 列 | ↳ `market_traders.wins` | `INTEGER NOT NULL DEFAULT 0` | 盈利交易数。 |
| <a id="u-e52020c428"></a>L255 | 列 | ↳ `market_traders.liquidations` | `INTEGER NOT NULL DEFAULT 0` | 被强平次数。 |
| <a id="u-60b0c7ea9a"></a>L256 | 列 | ↳ `market_traders.week` | `TEXT NOT NULL DEFAULT ''` | 本周战绩对应的周一日期，换周后重新累计。 |
| <a id="u-32e4eb9e65"></a>L257 | 列 | ↳ `market_traders.week_pnl` | `INTEGER NOT NULL DEFAULT 0` | 本周净盈亏，单位厘。 |
| <a id="u-71f93ef46c"></a>L258 | 列 | ↳ `market_traders.week_trades` | `INTEGER NOT NULL DEFAULT 0` | 本周已了结交易数。 |
| <a id="u-a636b66941"></a>L261–269 | 表 | `market_feed` |  | 快讯流水，`prune` 定期只保留最近约 400 条；其中复盘类同时用作 K 线标记。 |
| <a id="u-12f374def5"></a>L262 | 列 | ↳ `market_feed.id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | 自增编号，前端用来判断新消息。 |
| <a id="u-c9f07c81ba"></a>L263 | 列 | ↳ `market_feed.t` | `INTEGER NOT NULL` | 发布时间（秒）。 |
| <a id="u-75a77acd10"></a>L264 | 列 | ↳ `market_feed.kind` | `TEXT NOT NULL` | 类型：`news`、`review`、`whale`、`liq`、`rumor`、`macro`、`split`。 |
| <a id="u-070d698865"></a>L265 | 列 | ↳ `market_feed.code` | `TEXT NULL` | 相关标的，全市场消息为空。 |
| <a id="u-37a4cbc4cd"></a>L266 | 列 | ↳ `market_feed.tone` | `TEXT NOT NULL` | 语气，用于区分涨跌等样式：`up`、`down`、`flat`、`hot`、`danger`。 |
| <a id="u-2d3f5e40a7"></a>L267 | 列 | ↳ `market_feed.text` | `TEXT NOT NULL` | 消息正文，前端快讯列表和复盘标记直接显示。 |
| <a id="u-ddbbc40ef5"></a>L268 | 列 | ↳ `market_feed.price` | `REAL NULL` | 发布时的价格，拆合股时同步调整。 |
| <a id="u-c073b643f6"></a>L271–274 | 表 | `market_meta` |  | 股市的名值元数据：`tick` 跳数、`npcs` 大户状态、`macro` 当日波动系数。 |
| <a id="u-9af4970dcf"></a>L272 | 列 | ↳ `market_meta.name` | `TEXT NOT NULL PRIMARY KEY` | 元数据的名字，主键，取值为 `tick`、`npcs`、`macro`。 |
| <a id="u-d940a59f65"></a>L273 | 列 | ↳ `market_meta.value` | `TEXT NOT NULL` | JSON 编码的值。 |
| <a id="u-130cfcce51"></a>L276 | 语句 | `INSERT OR IGNORE INTO schema_migrations (version) VALUES ('005_market…` |  | 登记股市建表的版本标记 `005_market`，重复执行时忽略。 |
| <a id="u-a18c3b611f"></a>L278–284 | 语句 | `WITH RECURSIVE old(card_key, serial) AS ( SELECT card_key, last_seria…` |  | 一次性迁移：没有 `006_random_serial` 标记时，把 `pass_serials` 里每款卡从 1 到 `last_serial` 的旧号逐个写进 `pass_stamps`；有标记后每次启动执行都不产生数据。 |
| <a id="u-25d90419ce"></a>L285 | 语句 | `INSERT OR IGNORE INTO schema_migrations (version) VALUES ('006_random…` |  | 写入迁移标记 `006_random_serial`，表示旧的顺序号已搬进 `pass_stamps`。 |
| <a id="u-8856fb38af"></a>L287 | 注释 | `-- 新玩法的发奖次数。owner 是 p:玩家编号 或 d:设备哈希，同一次发奖两边各记一份。` |  |  |
| <a id="u-3b0ab474bd"></a>L289–297 | 表 | `play_rewards` | `WITHOUT ROWID` | 两个新玩法的发奖次数，每个玩家或设备、每个玩法、每个周期一行；由 `app/play/rewards.js` 读写，`app/maintenance.js` 清理。 |
| <a id="u-fc2b418949"></a>L290 | 列 | ↳ `play_rewards.owner` | `TEXT NOT NULL` | 记在谁名下：`p:玩家编号` 或 `d:设备哈希`。 |
| <a id="u-bf021d4b55"></a>L291 | 列 | ↳ `play_rewards.mode` | `TEXT NOT NULL` | 哪个玩法：`duel` 或 `expedition`。 |
| <a id="u-e8d6647018"></a>L292 | 列 | ↳ `play_rewards.period` | `TEXT NOT NULL` | 哪个周期：某天、某周，或只发一次的 `once`。 |
| <a id="u-9521c2ae47"></a>L293 | 列 | ↳ `play_rewards.count` | `INTEGER NOT NULL DEFAULT 0` | 这个周期已经发了几次。 |
| <a id="u-4cffb8d95b"></a>L294 | 列 | ↳ `play_rewards.coins` | `INTEGER NOT NULL DEFAULT 0` | 这个周期一共发了多少缘元。 |
| <a id="u-b050e19c9a"></a>L295 | 列 | ↳ `play_rewards.updated_at` | `INTEGER NOT NULL` | 最近一次发奖的时间（秒），清理时按它判断。 |
| <a id="u-f4577b51a3"></a>L296 | 约束 | ↳ `PRIMARY KEY (owner, mode, period)` | `PRIMARY KEY (owner, mode, period)` |  |
| <a id="u-c64c5e492a"></a>L298 | 索引 | `idx_play_rewards_updated` | ON `play_rewards(updated_at)` | 按最近发奖时间查，清理旧记录时用。 |
| <a id="u-202a162212"></a>L300 | 注释 | `-- 九宫对弈。duel_players 每人一行：牌组、守阵、守擂进度、擂台积分；duel_matches 是最近一…` |  |  |
| <a id="u-6329d83e49"></a>L302–318 | 表 | `duel_players` |  | 九宫对弈每人一行：牌组、守阵、守擂进度、擂台积分、守阵守住和失守次数、胜负场数。 |
| <a id="u-bd94193ae6"></a>L303 | 列 | ↳ `duel_players.player_id` | `TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE` | 玩家编号，玩家删除时一起删掉。 |
| <a id="u-447c453b8c"></a>L304 | 列 | ↳ `duel_players.decks_json` | `TEXT NOT NULL DEFAULT '[]'` | 三套牌组，每套是五个卡的键，空的是 null。 |
| <a id="u-b96403a390"></a>L305 | 列 | ↳ `duel_players.defense` | `INTEGER NULL` | 守阵用第几套牌组，没设是空。 |
| <a id="u-a46d858e14"></a>L306 | 列 | ↳ `duel_players.keepers_json` | `TEXT NOT NULL DEFAULT '{}'` | 守擂进度：{ 守擂人编号: 最近一次击败他的那周周一 }。 |
| <a id="u-e79117f401"></a>L307 | 列 | ↳ `duel_players.arena_json` | `TEXT NOT NULL DEFAULT '{}'` | 擂台的当前对手、当天日期和每位对手打过几次。 |
| <a id="u-0f74ca38a9"></a>L308 | 列 | ↳ `duel_players.points` | `INTEGER NOT NULL` | 本赛季擂台积分。 |
| <a id="u-9dc1f4d968"></a>L309 | 列 | ↳ `duel_players.season` | `TEXT NOT NULL` | 所在赛季，用那周周一的日期表示。 |
| <a id="u-87a2259c7d"></a>L310 | 列 | ↳ `duel_players.season_games` | `INTEGER NOT NULL DEFAULT 0` | 本赛季主动打过几局擂台。 |
| <a id="u-de7c3ba1fb"></a>L311 | 列 | ↳ `duel_players.season_wins` | `INTEGER NOT NULL DEFAULT 0` | 本赛季主动打擂台赢了几局。 |
| <a id="u-5dab5dd9c8"></a>L312 | 列 | ↳ `duel_players.guard_wins` | `INTEGER NOT NULL DEFAULT 0` | 本赛季守阵守住的次数，换赛季清零。 |
| <a id="u-b190a83148"></a>L313 | 列 | ↳ `duel_players.guard_losses` | `INTEGER NOT NULL DEFAULT 0` | 本赛季守阵被攻破的次数，换赛季清零。 |
| <a id="u-5966bc1f12"></a>L314 | 列 | ↳ `duel_players.last_season` | `TEXT NOT NULL DEFAULT ''` | 有奖励待领的赛季，没有是空串。 |
| <a id="u-888c030c56"></a>L315 | 列 | ↳ `duel_players.last_points` | `INTEGER NOT NULL DEFAULT 0` | 待领奖励那个赛季的最终积分。 |
| <a id="u-c864c4a127"></a>L316 | 列 | ↳ `duel_players.wins` | `INTEGER NOT NULL DEFAULT 0` | 所有玩法累计赢了几局。 |
| <a id="u-4120d35990"></a>L317 | 列 | ↳ `duel_players.losses` | `INTEGER NOT NULL DEFAULT 0` | 所有玩法累计输了几局。 |
| <a id="u-27350668c3"></a>L319 | 索引 | `idx_duel_players_season` | ON `duel_players(season)` | 换赛季时找旧赛季的行用。 |
| <a id="u-365c1b3ebc"></a>L320 | 索引 | `idx_duel_players_points` | ON `duel_players(points)` | 榜单按积分排序和数名次用。 |
| <a id="u-9d25afe4f5"></a>L322–331 | 表 | `duel_matches` |  | 每人最近一局对弈，下完也留着，直到开下一局。 |
| <a id="u-51ff622017"></a>L323 | 列 | ↳ `duel_matches.player_id` | `TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE` | 玩家编号，一人一行；玩家删除时一起删掉。 |
| <a id="u-5ce3e11a2e"></a>L324 | 列 | ↳ `duel_matches.match_id` | `TEXT NOT NULL` | 这一局的随机编号，走棋和认输时核对。 |
| <a id="u-ac68ecf486"></a>L325 | 列 | ↳ `duel_matches.request_id` | `TEXT NOT NULL` | 开局请求的编号，用来认重发。 |
| <a id="u-35b6f4b0b8"></a>L326 | 列 | ↳ `duel_matches.request_hash` | `TEXT NOT NULL` | 开局内容的哈希，防止同一编号换了内容。 |
| <a id="u-6ceef3cdda"></a>L327 | 列 | ↳ `duel_matches.active` | `INTEGER NOT NULL` | 还没下完是 1，下完是 0。 |
| <a id="u-319d8af268"></a>L328 | 列 | ↳ `duel_matches.state_json` | `TEXT NOT NULL` | 整局的局面，含对手盖着的牌，不能直接发给前端。 |
| <a id="u-9174bd1f64"></a>L329 | 列 | ↳ `duel_matches.last_json` | `TEXT NOT NULL` | 最近一次请求和它的响应，重发时原样返回。 |
| <a id="u-28cbf95174"></a>L330 | 列 | ↳ `duel_matches.updated_at` | `INTEGER NOT NULL` | 最近一次改动的时间（Unix 秒）。 |
| <a id="u-27714b44e2"></a>L333 | 注释 | `-- 残响远征：每人一行进度；进行中的一局单独存，每人最多一局，结束后留到下一局开始，好让断线的人重新取回结算。` |  |  |
| <a id="u-62bd13c7eb"></a>L335–346 | 表 | `expedition_progress` |  | 残响远征的进度，每位玩家一行。 |
| <a id="u-9a007073f5"></a>L336 | 列 | ↳ `expedition_progress.player_id` | `TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE` | 玩家编号，随存档一起删除。 |
| <a id="u-8edf11a499"></a>L337 | 列 | ↳ `expedition_progress.depth` | `INTEGER NOT NULL DEFAULT 1` | 已解锁的最高深度。 |
| <a id="u-3a06a22078"></a>L338 | 列 | ↳ `expedition_progress.runs` | `INTEGER NOT NULL DEFAULT 0` | 开过多少局。 |
| <a id="u-9487df5159"></a>L339 | 列 | ↳ `expedition_progress.wins` | `INTEGER NOT NULL DEFAULT 0` | 打穿三层的累计次数。 |
| <a id="u-3202664dfb"></a>L340 | 列 | ↳ `expedition_progress.best_score` | `INTEGER NOT NULL DEFAULT 0` | 历史最高分。 |
| <a id="u-d76e89a78c"></a>L341 | 列 | ↳ `expedition_progress.stats_json` | `TEXT NOT NULL DEFAULT '{}'` | 累计统计和上次的队伍。 |
| <a id="u-528009c556"></a>L342 | 列 | ↳ `expedition_progress.week` | `TEXT NOT NULL DEFAULT ''` | 本周成绩属于哪一周（周一日期）。 |
| <a id="u-ab5873a672"></a>L343 | 列 | ↳ `expedition_progress.week_score` | `INTEGER NOT NULL DEFAULT 0` | 那一周的最高分。 |
| <a id="u-923c6fdc66"></a>L344 | 列 | ↳ `expedition_progress.week_depth` | `INTEGER NOT NULL DEFAULT 0` | 那一周最高分的深度。 |
| <a id="u-4ef5ba90bd"></a>L345 | 列 | ↳ `expedition_progress.week_at` | `INTEGER NOT NULL DEFAULT 0` | 打出最高分的时间，同分时先到的在前。 |
| <a id="u-194a558fb8"></a>L347 | 索引 | `idx_expedition_week` | ON `expedition_progress(week, week_score)` | 按周和分数查周榜。 |
| <a id="u-d31e2a37d9"></a>L349–359 | 表 | `expedition_runs` |  | 每位玩家的一局远征，进行中或刚结束，开新局时覆盖。 |
| <a id="u-761cce7b8d"></a>L350 | 列 | ↳ `expedition_runs.player_id` | `TEXT NOT NULL PRIMARY KEY REFERENCES players(player_id) ON DELETE CASCADE` | 玩家编号，每人最多一局。 |
| <a id="u-f644e8dc55"></a>L351 | 列 | ↳ `expedition_runs.run_id` | `TEXT NOT NULL` | 局号，动作请求要带上。 |
| <a id="u-db3aba262e"></a>L352 | 列 | ↳ `expedition_runs.request_id` | `TEXT NOT NULL` | 开局请求编号，重发时认出同一局。 |
| <a id="u-90c13278fd"></a>L353 | 列 | ↳ `expedition_runs.step` | `INTEGER NOT NULL` | 已执行的步数。 |
| <a id="u-463252c051"></a>L354 | 列 | ↳ `expedition_runs.over` | `INTEGER NOT NULL DEFAULT 0` | 是否已结束。 |
| <a id="u-dae7df9509"></a>L355 | 列 | ↳ `expedition_runs.state_json` | `TEXT NOT NULL` | 完整局面，含随机种子，不直接发给前端。 |
| <a id="u-12c5042d0e"></a>L356 | 列 | ↳ `expedition_runs.request_hash` | `TEXT NOT NULL` | 上一个动作的哈希，用来认出重发。 |
| <a id="u-fb8babbe32"></a>L357 | 列 | ↳ `expedition_runs.response_json` | `TEXT NOT NULL` | 上一步的返回，重发时原样给出。 |
| <a id="u-5774209fcb"></a>L358 | 列 | ↳ `expedition_runs.updated_at` | `INTEGER NOT NULL` | 最后一步的时间，Unix 秒。 |

