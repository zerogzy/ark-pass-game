/**
 * 按真牌表对图：每张牌都要有一张牌面，单张不超过 40 KB，多出来的也报。
 * 用法：node design/cards/check.mjs [放 cards.js 的 content 目录]
 * 不写目录就查当前分支的牌表。牌表在别的分支上时，先把那边的 app/ 解到临时目录再指过去。
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';

const root = fileURLToPath(new URL('../../', import.meta.url));
const out = join(root, 'public/_v024/minigames/pass/media/expedition/cards');
const recipes = join(root, 'design/cards/recipes');
const content = resolve(process.argv[2] || join(root, 'app/expedition/content'));
const LIMIT = 40 * 1024;

const { CARDS } = await import(pathToFileURL(join(content, 'cards.js')).href);
const ids = [...CARDS.keys()];
const drawn = readdirSync(out).map((file) => file.replace('.webp', ''));
const planned = readdirSync(recipes)
  .flatMap((file) => Object.keys(JSON.parse(readFileSync(join(recipes, file), 'utf8'))));

const faults = {
  缺图: ids.filter((id) => !drawn.includes(id)),
  没有对应的牌: drawn.filter((id) => !ids.includes(id)),
  有图没配方: drawn.filter((id) => !planned.includes(id)),
  有配方没图: planned.filter((id) => !drawn.includes(id)),
  超过四十千字节: drawn.filter((id) => statSync(join(out, `${id}.webp`)).size > LIMIT),
};
console.log(`牌 ${ids.length} 张，图 ${drawn.length} 张`);
for (const [name, list] of Object.entries(faults)) {
  if (list.length) {
    console.log(`${name}（${list.length}）：${list.join(' ')}`);
    process.exitCode = 1;
  }
}
if (!process.exitCode) {
  console.log('一张不缺');
}
