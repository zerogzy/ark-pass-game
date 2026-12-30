// 下载官方战斗模型到仓库外的缓存目录，限速、可续传：已经有的文件跳过，断了重跑就行。
// 用法：node design/units/fetch.mjs <缓存目录> <Ark-Models 的 models_data.json> [编号…]
import fs from 'node:fs';
import path from 'node:path';
import { roster } from './roster.mjs';

const [cache, listFile, ...only] = process.argv.slice(2);
const SITE = 'https://torappu.prts.wiki/assets';
const REPO = 'https://cdn.jsdelivr.net/gh/isHarryh/Ark-Models@main/models_enemies';
const LANES = 4;
const REST = 120;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/** 失败重试三次；404 直接返回 null，说明来源里没有。 */
async function get(url) {
  for (let turn = 0; turn < 3; turn += 1) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'unit-baker/1.0' }, signal: AbortSignal.timeout(30000) });
      if (response.status === 404) return null;
      if (response.ok) return Buffer.from(await response.arrayBuffer());
    } catch { /* 网络抖动，歇一下再来 */ }
    await sleep(1500 * (turn + 1));
  }
  throw new Error(`取不到 ${url}`);
}

/** 先写临时名再改名，中途断掉不会留下半个文件。 */
async function save(url, file) {
  if (fs.existsSync(file)) return true;
  const body = await get(url);
  await sleep(REST);
  if (!body) return false;
  fs.writeFileSync(`${file}.part`, body);
  fs.renameSync(`${file}.part`, file);
  return true;
}

/** 网站上的模型先读 meta.json，默认服装的战斗正面叫「正面」，召唤物和敌人叫「战斗」。 */
async function fromSite(kind, id, dir) {
  const metaFile = path.join(dir, 'meta.json');
  if (!await save(`${SITE}/${kind}/${id}/meta.json`, metaFile)) return null;
  const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
  const skin = meta.skin['默认'] || Object.values(meta.skin)[0];
  const model = skin['正面'] || skin['战斗'] || Object.values(skin)[0];
  return `${SITE}/${kind}/${id}/${model.file}`;
}

async function fetchOne(unit, models) {
  const dir = path.join(cache, unit.id);
  fs.mkdirSync(dir, { recursive: true });
  const key = unit.id.replace(/^enemy_/, '');
  let base = unit.kind === 'enemy' && models[key] && `${REPO}/${key}/${path.parse(models[key].assetList['.skel']).name}`;
  base ||= await fromSite(unit.kind === 'enemy' ? 'enemy_spine' : 'char_spine', unit.id, dir);
  if (!base) return '来源里没有';
  for (const type of ['skel', 'atlas', 'png']) {
    const url = `${base}.${type}`.replaceAll('#', '%23');
    if (!await save(url, path.join(dir, `model.${type}`))) return `缺 ${type}`;
  }
  return '';
}

const models = JSON.parse(fs.readFileSync(listFile, 'utf8')).data;
const jobs = roster().filter((unit) => !only.length || only.includes(unit.id));
const total = jobs.length;
const failed = [];
let done = 0;
await Promise.all(Array.from({ length: LANES }, async () => {
  while (jobs.length) {
    const unit = jobs.shift();
    const why = await fetchOne(unit, models).catch((error) => error.message);
    if (why) failed.push(`${unit.id} ${unit.name}：${why}`);
    done += 1;
    if (done % 50 === 0) console.log(`${done} / ${total}`);
  }
}));
console.log(`完成 ${done - failed.length}，失败 ${failed.length}`);
if (failed.length) console.log(failed.join('\n'));
