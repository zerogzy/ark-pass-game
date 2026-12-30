#!/usr/bin/env bash
# Idempotent bootstrap for the SQLite-backed ark-game deployment.
# Run on the target server as root after extracting this directory to /opt/ark-game.
set -euo pipefail

APP_DIR=/opt/ark-game
ENV_FILE=/etc/ark-game.env
APP_USER=arkgame
DB_FILE="$APP_DIR/data/ark-game.sqlite"

if ! id -u "$APP_USER" >/dev/null 2>&1; then
  useradd --system --home-dir "$APP_DIR" --shell /usr/sbin/nologin "$APP_USER"
fi

install -d -m 0755 -o "$APP_USER" -g "$APP_USER" "$APP_DIR" "$APP_DIR/data"

if [ ! -f "$ENV_FILE" ]; then
  (
    umask 077
    cat > "$ENV_FILE" <<EOF
ARK_HOST=127.0.0.1
ARK_PORT=3010
ARK_DB_PATH=$DB_FILE
ARK_SESSION_DAYS=30
ARK_DAILY_RESET_HOUR=4
ARK_LOG_LEVEL=info
ARK_TRUST_PROXY=1
NODE_ENV=production
EOF
  )
  chown root:root "$ENV_FILE"
  chmod 600 "$ENV_FILE"
fi

# Public UI and all runtime media are shipped in the repository.
if [ ! -f "$APP_DIR/public/_v024/minigames/pass/index.html" ]; then
  echo "Missing public/_v024/minigames/pass/index.html; copy the full repository first." >&2
  exit 1
fi

cd "$APP_DIR"
if [ ! -d node_modules/fastify ] || [ ! -d node_modules/better-sqlite3 ]; then
  npm ci --omit=dev --no-audit --no-fund
fi

chown -R "$APP_USER:$APP_USER" "$APP_DIR"
chmod -R u=rwX,go=rX "$APP_DIR"

install -m 0644 "$APP_DIR/deploy/ark-game.service" /etc/systemd/system/ark-game.service
install -m 0644 "$APP_DIR/deploy/ark-game.nginx.conf" /etc/nginx/conf.d/ark-game.conf

nginx -t
systemctl daemon-reload
systemctl enable ark-game.service >/dev/null
systemctl restart ark-game.service
systemctl reload nginx

sleep 2
systemctl --no-pager --full status ark-game.service | sed -n '1,12p'
