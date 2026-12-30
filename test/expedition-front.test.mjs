/** 远征网页里不依赖画面的部分：开局时接回进行中的一局，小牌面把要点全写出来。外壳换成假的，直接跑网页的模块。 */
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { test } from 'node:test';
import { CARD_IDS } from '../app/expedition/content/cards.js';
import { cardView } from '../app/expedition/engine/view.js';
import { card } from './expedition-kit.mjs';

const SHELL = Object.entries({
  api: '(...args) => globalThis.fakeShell.api(...args)',
  toast: '(text) => globalThis.fakeShell.toasts.push(text)',
  requestId: "() => 'request-1'",
  setBalance: '() => {}',
  esc: 'String',
  icon: "() => ''",
}).map(([name, code]) => `export const ${name} = ${code};`).join('');
const asUrl = (code) => `data:text/javascript,${encodeURIComponent(code)}`;
register(asUrl(`export const resolve = (name, context, next) => (
  name.includes('/play/shell.js') ? { url: ${JSON.stringify(asUrl(SHELL))}, shortCircuit: true } : next(name, context));`));

const shell = { toasts: [], api: null };
globalThis.fakeShell = shell;
globalThis.localStorage ||= { getItem: () => null, setItem: () => {} };
const FRONT = '../public/_v024/minigames/pass/expedition/js';
const { game, startRun } = await import(`${FRONT}/store.js`);
const { cardFace } = await import(`${FRONT}/card.js`);

const refuse = (status) => Object.assign(new Error('还有一局远征没打完。'), { status });
/** 服务器：开局答 start，取状态答 run。 */
function serve(start, run) {
  const calls = [];
  Object.assign(game, { run: null, step: 0 });
  shell.toasts.length = 0;
  shell.api = async (path) => {
    calls.push(path);
    if (path === 'expedition/state') return { progress: {}, daily: { used: 0, limit: 2 }, week_cleared: [], step: 4, run };
    if (start instanceof Error) throw start;
    return start;
  };
  return calls;
}

test('开局：正常时直接用回应里的一局，不多问一次', async () => {
  const calls = serve({ run: { run_id: 'new' }, step: 0 }, null);
  assert.equal((await startRun(1, [])).run_id, 'new');
  assert.deepEqual([calls, shell.toasts], [['expedition/start'], []]);
});

test('开局：服务器说还有一局，就取回来接着打，步数也对上', async () => {
  const calls = serve(refuse(409), { run_id: 'old' });
  assert.equal((await startRun(1, [])).run_id, 'old');
  assert.deepEqual(calls, ['expedition/start', 'expedition/state']);
  assert.deepEqual([game.run.run_id, game.step, shell.toasts.length], ['old', 4, 1]);
});

test('开局：没有进行中的局，或者是别的错误，原样报出来', async () => {
  serve(refuse(409), null);
  await assert.rejects(startRun(1, []), /没打完/);
  const calls = serve(refuse(400), { run_id: 'old' });
  await assert.rejects(startRun(1, []), /没打完/);
  assert.deepEqual([calls, game.run], [['expedition/start'], null]);
});

test('小牌面：服务器给的每条要点都画出来，时机、对象、数字和加号一个不少', () => {
  for (const id of CARD_IDS) {
    const view = cardView(card(id));
    const brief = cardFace(view).split('<span class="ex-card-brief">')[1].split('<span class="ex-card-text">')[0];
    const rows = brief.match(/<span class="is-.*?<\/span>/g) || [];
    // 只是把牌名又说一遍的那条不画；代价就算和牌名一样也要画。
    const said = view.brief.filter((item) => item.n !== null || item.cost || item.label !== view.name);
    assert.equal(rows.length, said.length, view.name);
    said.forEach((item, index) => {
      const row = rows[index];
      for (const word of [item.lead, item.scope].filter(Boolean)) assert.ok(row.includes(`<i>${word}</i>`), `${view.name} ${word}`);
      const number = item.n === null ? '' : `${item.n}${item.percent ? '%' : ''}${item.times > 1 ? `×${item.times}` : ''}${item.plus ? '+' : ''}`;
      assert.ok(row.includes(`>${number}</b>`), `${view.name} ${number}`);
      assert.equal(row.includes('is-cost'), item.cost, view.name);
    });
  }
});
