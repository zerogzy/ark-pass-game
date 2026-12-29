/**
 * 代码行数规范的测试：全仓库检查，以及检查器自己能不能拦住各种凑行数的做法。npm test 运行。
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkFile, loosened, measure, report } from '../tools/code-style.mjs';

/** 每 9 行代码留一个空行，排版正常的文件。 */
const normal = (total) => Array.from({ length: total }, (_, i) => (i % 10 === 9 ? '' : `run(${i});`));
const js = (lines) => measure('a.js', `${lines.join('\n')}\n`);

test('单文件不超过 400 行，没有压缩排版', () => {
  const text = report(fileURLToPath(new URL('..', import.meta.url)));
  if (!text) return;
  const error = new Error(text);
  error.stack = text; // 只输出原因，不带调用栈
  throw error;
});

test('检查器：400 行通过，401 行不通过', () => {
  assert.deepEqual(checkFile(js(normal(400))), []);
  assert.match(checkFile(js(normal(401))).join(), /共 401 行.*超出 1 行/);
});

test('检查器：旧文件只许减、不许增', () => {
  assert.deepEqual(checkFile(js(normal(500)), { lines: 500 }), []);
  assert.match(checkFile(js(normal(501)), { lines: 500 }).join(), /不许增.*超出 1 行/);
});

test('检查器：拦住删空行', () => {
  const before = js(normal(400));
  const noBlank = js(normal(400).filter(Boolean));
  assert.match(checkFile(noBlank).join(), /空行只占 0%/);

  const swapped = normal(400);
  swapped[9] = 'extra();';
  assert.match(checkFile(js(swapped), {}, before).join(), /少了 1 个空行.*补回 1 个/);
});

test('检查器：正常删代码时，跟着少的空行不算', () => {
  const lines = normal(400);
  lines.splice(20, 10);
  assert.deepEqual(checkFile(js(lines), {}, js(normal(400))), []);
});

test('检查器：拦住并行和超长行', () => {
  const lines = normal(380);
  lines[10] = 'a(); b();';
  lines[11] = 'if (x) { a(); b(); c(); d(); }';
  lines[12] = `call('${'x'.repeat(160)}');`;
  lines[13] = "for (let i = 0; i < 3; i += 1) say('a; b; c');";
  const text = checkFile(js(lines)).join('\n');
  assert.match(text, /多条语句的有 2 行：第 11、12 行/);
  assert.match(text, /超过 160 个字符的行有 1 行：第 13 行/);
});

test('检查器：旧文件原有的违规行不报，只指出新增的', () => {
  const lines = normal(380);
  lines[10] = 'a(); b();';
  const before = js(lines);
  assert.deepEqual(checkFile(before, { crowded: 1 }, before), []);

  lines[20] = 'c(); d();';
  assert.match(checkFile(js(lines), { crowded: 1 }, before).join(), /原有 1 行.*本次新增或改动的是第 21 行/);
});

test('检查器：旧账只能收紧，不能放宽', () => {
  const old = { 'a.js': { lines: 500, blankPct: 3 } };
  assert.deepEqual(loosened({ 'a.js': { lines: 450, blankPct: 3.5 } }, old), []);
  assert.equal(loosened({ 'a.js': { lines: 501, blankPct: 2 }, 'b.js': { lines: 401 } }, old).length, 3);
});
