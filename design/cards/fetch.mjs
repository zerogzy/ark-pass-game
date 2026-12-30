/**
 * 按配方里写到的名字取官方素材，放进仓库外的缓存目录。取过的不再取，断了接着来。
 * node design/cards/fetch.mjs 缓存目录
 *
 * 名字的写法：art/mlyss_1（立绘，见 arts.json）、images/33_i02（剧情插图）、
 * backgrounds/38_g10_ecolab（剧情背景）、props/…（剧情道具）、skills/…（技能图标）、items/…（集成战略藏品）。
 */
import fs from 'node:fs';
import path from 'node:path';

const [cache] = process.argv.slice(2);
const here = import.meta.dirname;
const STORE = 'https://raw.githubusercontent.com/ArknightsAssets/ArknightsAssets/cn/assets/torappu/dynamicassets/';
const WIKI = 'https://prts.wiki/api.php?action=query&prop=imageinfo&iiprop=url&format=json&titles=';
const FOLDERS = {
  images: 'avg/images/', backgrounds: 'avg/backgrounds/', props: 'avg/items/',
  skills: 'arts/skills/skill_icon_skchr_', items: 'arts/ui/rogueliketopic/itempic/',
  bands: 'ui/rogueliketopic/topics/',
};
const options = { headers: { 'user-agent': 'art-baker/1.0' } };
const arts = JSON.parse(fs.readFileSync(path.join(here, 'arts.json'), 'utf8'));
const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });

function namesIn(value, found) {
  if (Array.isArray(value)) value.forEach((one) => namesIn(one, found));
  else if (value && typeof value === 'object') Object.values(value).forEach((one) => namesIn(one, found));
  else if (typeof value === 'string' && (value.startsWith('art/') || FOLDERS[value.split('/')[0]])) found.add(value);
  return found;
}

async function addressOf(name) {
  const [kind, ...rest] = name.split('/');
  if (kind !== 'art') return `${STORE}${FOLDERS[kind]}${rest.map(encodeURIComponent).join('/')}.png`;
  const place = arts[rest[0]];
  if (!place.startsWith('wiki:')) return `${STORE}arts/characters/${place.split('/').map(encodeURIComponent).join('/')}`;
  const reply = await (await fetch(`${WIKI}${encodeURIComponent(`文件:${place.slice(5)}`)}`, options)).json();
  return Object.values(reply.query.pages)[0].imageinfo[0].url;
}

async function take(name) {
  const file = path.join(cache, `${name}.png`);
  if (fs.existsSync(file)) return true;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  for (let turn = 0; turn < 3; turn += 1) {
    try {
      const reply = await fetch(await addressOf(name), { ...options, signal: AbortSignal.timeout(60000) });
      if (reply.status === 404) return false;
      if (reply.ok) {
        fs.writeFileSync(`${file}.part`, Buffer.from(await reply.arrayBuffer()));
        fs.renameSync(`${file}.part`, file);
        await wait(80);
        return true;
      }
    } catch { /* 网络断了，歇一下再来 */ }
    await wait(1000 * (turn + 1));
  }
  return false;
}

const wanted = new Set();
for (const file of fs.readdirSync(path.join(here, 'recipes'))) {
  namesIn(JSON.parse(fs.readFileSync(path.join(here, 'recipes', file), 'utf8')), wanted);
}
const queue = [...wanted];
const missing = [];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const name = queue.pop();
    if (!await take(name)) missing.push(name);
  }
}));
console.log(`要 ${wanted.size} 份，缺 ${missing.length} 份`, missing.join(' '));
if (missing.length) process.exitCode = 1;
