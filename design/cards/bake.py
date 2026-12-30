"""牌面图：python design/cards/bake.py 缓存目录 工作目录 放大程序 输出目录 [只做哪些，写牌名开头]

配方在 recipes/，每张牌一条：{"kind": 类型, "layers": [从后往前的图层]}。
图层写法：["素材名", 取景中心横, 取景中心纵, 取景宽, {其他}]，单位是原图宽高的百分比；
光效写 ["fx:名字", {参数}]，纸页写 ["pages", {参数}]，羽毛笔写 ["quill", {参数}]；带 glyph 的是技能图标，只取白色图形当标志。
"""
import hashlib
import io
import json
import random
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

from effects import EFFECTS, PAINTINGS
from pieces import HIGH, WIDE, Store, emblem, enlarge, halo, place

HERE = Path(__file__).parent
LIMIT = 40 * 1024
# 三类牌各有一套底色：左上、右下、背后的光、整张染色的力度。
KINDS = {
    'attack': {'near': (206, 52, 40), 'far': (40, 8, 22), 'light': (255, 176, 110), 'dye': 0.30},
    'skill': {'near': (36, 142, 170), 'far': (8, 24, 58), 'light': (150, 236, 255), 'dye': 0.30},
    'power': {'near': (218, 160, 58), 'far': (46, 18, 70), 'light': (255, 226, 150), 'dye': 0.34},
}


def ramp():
    y, x = np.mgrid[0:HIGH, 0:WIDE].astype(np.float32)
    return x / WIDE, y / HIGH


def backdrop(kind):
    """没有场景时的底：攻击是斜切的色块，技巧是横向的光带，持续是一圈圈的光环。"""
    look, (x, y) = KINDS[kind], ramp()
    along = np.clip((x * 0.6 + y) / 1.6, 0, 1)[..., None]
    base = (np.array(look['near']) * (1 - along) + np.array(look['far']) * along) / 255
    if kind == 'attack':
        shape = ((x * WIDE + y * HIGH * 0.62) % 150 < 58) * (0.10 + 0.14 * (1 - y))
    elif kind == 'skill':
        shape = np.exp(-((y - 0.34 - 0.08 * np.sin(x * 5)) / 0.11) ** 2) * 0.34 + ((y * HIGH) % 34 < 2) * 0.08
    else:
        far = np.hypot((x - 0.5) * WIDE, (y - 0.42) * HIGH)
        shape = np.exp(-(far / 210) ** 2) * 0.5 + (far % 74 < 5) * 0.16
    return (base + shape[..., None] * np.array(look['light']) / 255).astype(np.float32)


def blend(under, over):
    """柔光。"""
    return np.where(over < 0.5, 2 * under * over + under ** 2 * (1 - 2 * over), 2 * under * (1 - over) + np.sqrt(under) * (2 * over - 1))


def grade(canvas, kind):
    """三类各染一种光，顺便把亮暗拉开，让剧情图、立绘、小人看起来是一套。"""
    look, (x, y) = KINDS[kind], ramp()
    along = np.clip((x * 0.5 + y) / 1.5, 0, 1)[..., None]
    tint = (np.array(look['light']) * (1 - along) + np.array(look['far']) * along) / 255
    canvas = np.clip(canvas, 0, 1)
    canvas = canvas * (1 - look['dye']) + blend(canvas, tint.astype(np.float32)) * look['dye']
    dark = float(np.percentile(canvas.mean(axis=2), 55))
    lift = np.clip(0.40 / max(dark, 0.06), 1, 1.75)  # 原画偏暗的提一提，手机上小图才看得清
    canvas = canvas ** (1 / (1 + (lift - 1) * 0.55))
    edge = np.clip(np.hypot((x - 0.5) * 1.1, (y - 0.45) * 0.9) - 0.42, 0, 1)[..., None]
    return np.clip(canvas * (1 - edge * 0.45), 0, 1)


def compose(store, name, card):
    kind = card['kind']
    dice = random.Random(name)
    canvas = backdrop(kind)
    whole = True
    for layer in card['layers']:
        if layer[0].startswith('fx:'):
            light = EFFECTS[layer[0][3:]](dice, **(layer[1] if len(layer) > 1 else {}))
            canvas = 1 - (1 - np.clip(canvas, 0, 1)) * (1 - np.clip(light, 0, 1))
            continue
        if layer[0] in PAINTINGS:
            pixels, more = PAINTINGS[layer[0]](dice, **layer[1]), {'halo': 0.5}
        else:
            more = layer[4] if len(layer) > 4 else {}
            pixels = place(store, *layer[:4], more)
        if pixels is None:
            whole = False
            continue
        if more.get('halo'):
            canvas = np.clip(canvas + halo(pixels, KINDS[kind]['light'], 14) * more['halo'], 0, 1)
        if more.get('glyph'):
            pixels = emblem(pixels, KINDS[kind]['light']) * more['glyph']
        if more.get('mode') == 'add' or more.get('glyph'):
            canvas = 1 - (1 - np.clip(canvas, 0, 1)) * (1 - pixels[..., :3])
        else:
            canvas = canvas * (1 - pixels[..., 3:]) + pixels[..., :3]
    return grade(canvas, kind) if whole else None


def save(canvas, file):
    """压到 40 KB 以内：先降质量，再收一点尺寸；还不行就抹掉一层细碎的纹理，比糊成马赛克好看。"""
    picture = Image.fromarray((canvas * 255 + 0.5).astype(np.uint8))
    for size, soft in ((1, 0), (0.92, 0), (0.84, 0), (0.84, 0.6), (0.84, 0.9), (0.8, 1.3), (0.8, 2)):
        one = picture if size == 1 else picture.resize((round(WIDE * size), round(HIGH * size)), Image.LANCZOS)
        one = one.filter(ImageFilter.GaussianBlur(soft)) if soft else one.filter(ImageFilter.UnsharpMask(1.2, 30, 3))
        for quality in (82, 74, 66, 58, 50, 44):
            data = io.BytesIO()
            one.save(data, 'WEBP', quality=quality, method=4)
            if data.tell() <= LIMIT:
                file.write_bytes(data.getvalue())
                return size, soft
    raise ValueError(f'{file.name} 压不到 40 KB')


def work(job):
    cache, folder, out, name, card = job
    store = Store(cache, folder)
    try:
        canvas = compose(store, name, card)
        return name, None if canvas is None else save(canvas, Path(out) / f'{name}.webp'), store.missing
    except Exception as error:
        return name, f'{type(error).__name__} {error}', store.missing


def recipes(only):
    cards = {}
    for file in sorted((HERE / 'recipes').glob('*.json')):
        for name, card in json.loads(file.read_text(encoding='utf-8')).items():
            if not only or any(name.startswith(one) for one in only):
                cards[name] = card
    return cards


def marks_of(cards, folder):
    """配方和画法都没变的不重做。换了定格要重画，就删掉工作目录里的 done.json。"""
    code = b''.join((HERE / one).read_bytes() for one in ('pieces.py', 'effects.py'))
    record = Path(folder) / 'done.json'
    old = json.loads(record.read_text(encoding='utf-8')) if record.exists() else {}
    fresh = {name: hashlib.sha1(code + json.dumps(card).encode()).hexdigest() for name, card in cards.items()}
    return record, old, fresh


def main():
    cache, folder, tool, out, *only = sys.argv[1:]
    Path(out).mkdir(parents=True, exist_ok=True)
    cards = recipes(only)
    record, old, fresh = marks_of(cards, folder)
    left = {name: card for name, card in cards.items() if old.get(name) != fresh[name] or not (Path(out) / f'{name}.webp').exists()}
    total = len(left)
    with ProcessPoolExecutor(5) as pool:
        for _ in range(2):
            results = []
            for name, note, missing in pool.map(work, [(cache, folder, out, *item) for item in left.items()]):
                results.append((name, note, missing))
                if isinstance(note, tuple):
                    # 做完一张记一张，中途停掉也不用从头来
                    old[name] = fresh[name]
                    record.write_text(json.dumps(old), encoding='utf-8')
                if isinstance(note, str):
                    print(f'{name} 出错：{note}')
                elif note and (note[0] < 0.84):
                    print(f'{name} 压得较狠：{note}')
            left = {name: left[name] for name, note, _missing in results if note is None}
            if not left:
                break
            enlarge(folder, tool)
    print(f'重做 {total} 张，没做成 {len(left)} 张')


if __name__ == '__main__':
    main()
