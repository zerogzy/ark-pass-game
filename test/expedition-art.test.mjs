/** 残响远征的画：每张牌、每件收藏品、每支分队、每枚芯片都要有自己的图，大小在限额内。 */
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import { test } from 'node:test';
import { BANDS } from '../app/expedition/content/bands.js';
import { CARDS } from '../app/expedition/content/cards.js';
import { CHIPS } from '../app/expedition/content/chips.js';
import { RELICS } from '../app/expedition/content/relics.js';
import { FOCUS, focusStyle } from '../public/_v024/minigames/pass/expedition/js/card-focus.js';

const MEDIA = new URL('../public/_v024/minigames/pass/media/expedition/', import.meta.url);
const KINDS = { cards: [CARDS, 40], relics: [RELICS, 30], bands: [BANDS, 30], chips: [CHIPS, 30] };

for (const [kind, [table, limit]] of Object.entries(KINDS)) {
  test(`${kind}：一张不缺、没有多余、不超重、没有两张一样`, () => {
    const folder = new URL(`${kind}/`, MEDIA);
    const files = fs.readdirSync(folder).map((file) => file.replace('.webp', ''));
    const ids = [...table.keys()];
    assert.deepEqual(ids.filter((id) => !files.includes(id)), [], '缺图');
    assert.deepEqual(files.filter((id) => !ids.includes(id)), [], '多出来的图');
    const seen = new Map();
    for (const id of files) {
      const bytes = fs.readFileSync(new URL(`${id}.webp`, folder));
      assert.ok(bytes.length <= limit * 1024, `${id} 有 ${Math.round(bytes.length / 1024)} KB`);
      const print = crypto.createHash('sha1').update(bytes).digest('hex');
      assert.ok(!seen.has(print), `${id} 和 ${seen.get(print)} 是同一张图`);
      seen.set(print, id);
    }
  });
}

test('牌面焦点：写的都是真牌，横条落在牌面里', () => {
  for (const [id, spot] of Object.entries(FOCUS)) {
    assert.ok(CARDS.has(id), `${id} 不是牌`);
    const [middle, zoom = 1] = [spot].flat();
    assert.ok(middle > 10 && middle < 90 && zoom >= 1 && zoom <= 2, id);
  }
  assert.match(focusStyle('any_drill', 240, 100), /object-position:50% 2\d\.\d%/);
  assert.match(focusStyle('any_drill', 90, 120), /object-position:50% 50\.0%/);
});
