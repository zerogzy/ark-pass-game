#!/usr/bin/env node
import { closeDb, one, query } from './db.js';
import { issueRecoveryCode } from './auth.js';
import { givePass } from './draw.js';
import { marketStatus } from './market.js';
import { clearProfile } from './profile.js';
import { formatShanghai, normalizeEmail, nowSec } from './util.js';

function usage() {
  console.error(`Usage:
  node app/admin.js issue-recovery-code <email>   Issue a one-time password reset code (2h)
  node app/admin.js revoke-sessions <email>       Log the account out on every device
  node app/admin.js revoke-recovery-codes <email> Invalidate unused reset codes
  node app/admin.js list-accounts                 Show recent accounts and bound players
  node app/admin.js clear-profile <player>        Remove a player's nickname and avatar
  node app/admin.js give-pass <player> <card> <serial> [finish]  Hand out a pass, e.g. char_002_amiya:3 0 4
  node app/admin.js market-status                 Show the market pool ledger
`);
}

async function findAccount(emailRaw) {
  const email = normalizeEmail(emailRaw);
  return one('SELECT id, email FROM accounts WHERE email = ? LIMIT 1', [email]);
}

const [command, argument, ...rest] = process.argv.slice(2);

try {
  switch (command) {
    case 'market-status': {
      console.log(await marketStatus());
      break;
    }
    case 'clear-profile': {
      if (!argument) { usage(); process.exitCode = 1; break; }
      console.log('cleared:', (await clearProfile(argument)).label);
      break;
    }
    case 'give-pass': {
      const [card, serial, finish] = rest;
      if (!card || !/^\d+$/.test(serial || '')) { usage(); process.exitCode = 1; break; }
      const item = await givePass(argument, card, Number(serial), finish === undefined ? undefined : Number(finish));
      console.log(`gave ${item.key} #${String(item.serial_number).padStart(4, '0')} finish ${item.finish} to ${argument}`);
      break;
    }
    case 'issue-recovery-code': {
      if (!argument) { usage(); process.exitCode = 1; break; }
      const result = await issueRecoveryCode(argument);
      console.log('account:', result.email);
      console.log('code   :', result.code);
      console.log('expires:', formatShanghai(result.expiresAt), '(one-time, 2 hours)');
      break;
    }
    case 'revoke-sessions': {
      if (!argument) { usage(); process.exitCode = 1; break; }
      const account = await findAccount(argument);
      if (!account) throw new Error('account not found');
      const result = await query(
        'DELETE FROM sessions WHERE player_id IN (SELECT player_id FROM players WHERE account_id = ?)',
        [account.id]
      );
      console.log('revoked sessions:', result.affectedRows || 0);
      break;
    }
    case 'revoke-recovery-codes': {
      if (!argument) { usage(); process.exitCode = 1; break; }
      const account = await findAccount(argument);
      if (!account) throw new Error('account not found');
      const result = await query(
        'UPDATE recovery_codes SET used_at = ? WHERE account_id = ? AND used_at IS NULL',
        [nowSec(), account.id]
      );
      console.log('invalidated unused codes:', result.affectedRows || 0);
      break;
    }
    case 'list-accounts': {
      const rows = await query(
        `SELECT a.id AS account_id, a.email, a.created_at,
                p.player_id, p.version, p.updated_at
           FROM accounts a
           LEFT JOIN players p ON p.account_id = a.id
          ORDER BY a.id DESC
          LIMIT 100`
      );
      if (!rows.length) { console.log('(no accounts)'); break; }
      for (const row of rows) {
        console.log(`${row.account_id}\t${row.email}\t${row.player_id || '-'}\t${row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at}`);
      }
      break;
    }
    default:
      usage();
      process.exitCode = command ? 1 : 0;
  }
} catch (error) {
  console.error(error.message || error);
  process.exitCode = 1;
} finally {
  await closeDb();
}
