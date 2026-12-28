"""把成品卡面上的品质标换成干员官方星级的星星，并从 6 星干员的精二做出两种大隐藏。

一般不用单独跑，make-cards.py 会按顺序调用。
  pip install -r design/card3d-all/requirements.txt
  先跑 make-people.py，自动认不准的人物由它来抠；其余的用和 make-cutout.py 一样的模型：https://huggingface.co/skytnt/anime-seg 的 isnetis.onnx
  在仓库根目录运行：python design/card3d-all/make-stars.py isnetis.onnx 临时目录 [--only-ultimate]，加上最后一项就只做大隐藏

1. 品质标：抹掉里面的字，按 catalog.json 里的 stars 画 1–6 颗星，框换成同一个颜色，直接改写 media/card-faces/ 和 media/thumbs/。重复运行结果一样。
2. 大隐藏：core 的干员（6 星和阿米娅）都有，用精二的画面，人物不变，各做两张，星星的数量也是官方星级：
   _3 背景换成红色调；_4 是棱彩版，原画的场景都留着，深色的底换成白底加几道棱镜分出来的彩光，文字栏也是白的。
   每张输出 card-faces、card-art、card-depth、thumbs 四张图，并写进两份 card-assets.json。已经有的不重做，编号也不变，要重做先删掉卡面。
外来的整套新卡面要先跑 make-cutout.py 和 make-depth.py，再跑这个。跑完把 app/catalog.js 的 ART_VERSION 加 1。
"""
import importlib
import json
import shutil
import sys
from concurrent.futures import ThreadPoolExecutor
from functools import cache
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

cut = importlib.import_module('make-cutout')
MEDIA, WIDE, TALL, PANEL = cut.MEDIA, cut.WIDE, cut.TALL, cut.PANEL
# 品质标里写字的地方 (左, 上, 右, 下)，框在它外面。
LABEL = (581, 78, 661, 110)
# 蓝色的火焰和斗篷被一起认成人物的干员，蓝的部分也算背景。
COLD = {'char_172_svrash'}
FRAME = (575, 72, 665, 115)  # 品质标的框
SERIAL = (1335, 1366)  # 编号所在的行
# 棱彩版的白底、画面上小字的深浅两种颜色，和 pass-model.js 里的一致。
PAPER, DARK, LIGHT = 0.985, np.array([0.17, 0.18, 0.24]), np.array([1, 1, 1])
PRISM = [(238, 66, 108), (246, 128, 38), (232, 178, 0), (22, 176, 118), (36, 138, 240), (138, 92, 232)]  # 棱彩版的星星，一颗一个颜色
# 1–6 星的颜色，和 pass-traits.js 的 STAR_COLOR 一致；红色大隐藏的星星另用 RED。
INK = [(188, 195, 204), (226, 232, 239), (110, 180, 255), (198, 156, 255), (255, 224, 122), (255, 171, 61)]
RED = (255, 104, 98)


def star(draw, x, y, size, color):
    turn = np.pi / 5 * np.arange(10) - np.pi / 2
    reach = size * np.where(np.arange(10) % 2, 0.46, 1)
    draw.polygon([(x + r * np.cos(a), y + r * np.sin(a)) for r, a in zip(reach, turn)], fill=color)


def label(count, colors=None):
    """count 颗星，透明底，和 LABEL 一样大。colors 给每颗星各指定一个颜色，不给就用这个星级的颜色。"""
    left, top, right, bottom = LABEL
    width, height, zoom = right - left, bottom - top, 8
    colors = colors or [INK[count - 1]] * count
    pitch = min(15.5, 78 / count)
    layer = Image.new('RGBA', (width * zoom, height * zoom), (*colors[0], 0))
    draw = ImageDraw.Draw(layer)
    for n in range(count):
        star(draw, (width / 2 + (n - (count - 1) / 2) * pitch) * zoom, (height / 2 + 0.6) * zoom, pitch * 0.5 * zoom, (*colors[n], 255))
    return layer.resize((width, height), Image.LANCZOS)


def strokes(paths):
    """一组卡品质标里的字都在同一个位置：很多张平均之后画面糊成一片，字就露出来了。张数太少时改为抹掉星星可能占的整条。"""
    if len(paths) < 20:
        mask = np.zeros((LABEL[3] - LABEL[1], LABEL[2] - LABEL[0]), np.uint8)
        mask[7:-6, 1:-1] = 1
        return mask
    with ThreadPoolExecutor(8) as pool:
        mean = np.mean(list(pool.map(lambda path: np.asarray(Image.open(path).convert('RGB').crop(LABEL), np.float32), paths)), 0)
    around = cv2.GaussianBlur(cv2.medianBlur(mean.clip(0, 255).astype(np.uint8), 31), (0, 0), 4).astype(np.float32)
    mask = (np.abs(mean - around).max(2) > 14).astype(np.uint8)
    mask[:3] = mask[-3:] = 0
    return cv2.dilate(mask, np.ones((3, 3), np.uint8))


def relabel(image, mask, count):
    """抹掉旧字，画上星星和框。直接改 image，存的时候才能沿用原来的压缩参数。"""
    stars = label(count)
    patch = np.asarray(image.crop(LABEL).convert('RGB'))
    patch = Image.fromarray(cv2.inpaint(patch, mask, 3, cv2.INPAINT_TELEA))
    patch.paste(stars, (0, 0), stars)
    image.paste(patch, LABEL[:2])
    ImageDraw.Draw(image).rounded_rectangle(FRAME, 7, outline=tuple(int(tone * 0.7) for tone in INK[count - 1]), width=2)


def thumb(image, target):
    image.convert('RGB').resize((180, 360), Image.LANCZOS).save(target, quality=88)


def crimson(image):
    """按明暗换成黑、红、橙白的色调。"""
    light = image.astype(np.float32) @ np.array([0.3, 0.59, 0.11], np.float32) / 255
    stops = [0, 0.3, 0.65, 1]
    red = np.dstack([np.interp(light, stops, tone) for tone in ([14, 118, 222, 255], [3, 8, 42, 190], [8, 16, 38, 160])])
    return red * 0.86 + image * 0.14


def bleed(image, person):
    """背景换成红色，人物不动，只在轮廓上带一点红光。image 是 RGB，person 是 0–1 的人物。"""
    weight = person[..., None]
    edge = np.clip(cv2.GaussianBlur(1 - person, (0, 0), 9) - 0.1, 0, 1)[..., None] * weight
    body = 255 - (255 - image) * (1 - edge * np.array([0.42, 0.05, 0.05]))
    return crimson(image) * (1 - weight) + body * weight


def recolor(image):
    """文字栏和边框：金色换成红色，黑底带一点红。"""
    red, blue = image[..., 0], image[..., 2]
    gold = np.clip((red - blue) / np.maximum(red, 1) * 1.8 - 0.25, 0, 1)[..., None]
    peak = image.max(2, keepdims=True)
    fall = np.clip((np.arange(len(image)) - PANEL[1]) / (TALL - PANEL[1]), 0, 1)[:, None, None]
    return image * (1 - gold) + peak * np.array([1, 0.27, 0.25]) * gold + np.array([34, 2, 5]) * (1 - image / 255) * fall


def numerals(assets):
    """从现有卡面的编号里剪出 0–9。"""
    found = {}
    for asset in assets.values():
        serial = asset['previewSerial']
        if set(serial) <= found.keys():
            continue
        strip = cut.read(MEDIA / 'card-faces' / Path(asset['face']).name)[SERIAL[0]:SERIAL[1], 28:94].astype(np.float32)
        inked = np.r_[0, strip.max((0, 2)) > 60, 0]
        starts, ends = np.flatnonzero(np.diff(inked) == 1), np.flatnonzero(np.diff(inked) == -1)
        if len(starts) == 4:
            for digit, start, end in zip(serial, starts, ends):
                found.setdefault(digit, strip[:, start:end])
    return found


def record(name, stage, serial, source):
    stem = f'{serial:04d}_{source.stem.split("_", 1)[1][:-1]}{stage}'
    return {'face': f'./media/card-faces/{stem}.jpg', 'art': f'./media/card-art/{name}_{stage}.webp', 'artKind': 'print', 'previewSerial': f'{serial:04d}'}


def number(face, serial, digits):
    """抹掉原来的编号，换上新的。字用现成的，剪下来的底是纯黑，取亮的一方就看不出接缝。"""
    face[SERIAL[0]:SERIAL[1], 28:94] = face[SERIAL[0]:SERIAL[1], 95:96]
    x = 32
    for digit in f'{serial:04d}':
        glyph = digits[digit]
        spot = face[SERIAL[0]:SERIAL[1], x:x + glyph.shape[1]]
        np.maximum(spot, glyph, out=spot)
        x += glyph.shape[1] + 3


def figure(name, source, face, people):
    """0–1 的人物蒙版，边上稍微柔一点。"""
    person = cv2.GaussianBlur(cut.person(people, source), (0, 0), 1.2)
    if name in COLD:
        blue = (face[..., 2] - face[..., 0]) / np.maximum(face[..., 2], 40)
        person *= 1 - np.clip(cv2.GaussianBlur(blue, (0, 0), 2) * 3 - 0.45, 0, 1)
    return person


def drawing(name, source):
    """精二的立绘，缩到和卡面一样大。不是 1:2 的和卡面对不上，改用成品卡面里的画面，去掉印在上面的字和边框。"""
    art = Image.open(MEDIA / f'card-art/{name}_2.webp').convert('RGBA')
    if abs(art.width / art.height - 0.5) < 0.01:
        return np.asarray(art.resize((WIDE, TALL), Image.LANCZOS)).astype(np.float32)
    face = cut.read(source)
    lift = np.abs(face.astype(np.float32).mean(2) - cv2.medianBlur(face, 15).astype(np.float32).mean(2)) > 5
    face = cv2.inpaint(face, cv2.dilate((lift & (cut.spots() > 0)).astype(np.uint8), np.ones((5, 5), np.uint8)), 4, cv2.INPAINT_TELEA)
    edge = cut.EDGE
    face = cv2.copyMakeBorder(face[edge:, edge:WIDE - edge], edge, 0, edge, edge, cv2.BORDER_REFLECT)
    fade = np.clip((PANEL[1] - np.arange(TALL)) / (PANEL[1] - PANEL[0]), 0, 1)
    return np.dstack([face, np.repeat(fade[:, None], WIDE, 1) * 255]).astype(np.float32)


def ultimate(name, source, serial, digits, people, count, mask):
    page = Image.open(source).convert('RGB')
    left, top, right, bottom = LABEL
    face = np.asarray(page).copy()
    face[top:bottom, left:right] = cv2.inpaint(face[top:bottom, left:right].copy(), mask, 3, cv2.INPAINT_TELEA)
    face = face.astype(np.float32)
    person = figure(name, source, face, people)
    fade = np.clip((np.arange(TALL) - PANEL[0]) / (PANEL[1] - PANEL[0]), 0, 1)[:, None, None]
    number(face, serial, digits)
    result = bleed(face, person) * (1 - fade) + recolor(face) * fade
    page = Image.fromarray(result.clip(0, 255).astype(np.uint8))
    # 四周的细线和品质标的框也换成红色。
    ImageDraw.Draw(page).rounded_rectangle((14, 14, WIDE - 15, TALL - 15), 11, outline=(222, 66, 58), width=2)
    ImageDraw.Draw(page).rounded_rectangle(FRAME, 7, outline=(214, 66, 60), width=2)
    stars = label(count, [RED] * count)
    page.paste(stars, LABEL[:2], stars)
    thumb(page, MEDIA / f'thumbs/{name}_3.jpg')

    art = drawing(name, source)
    colored = bleed(art[..., :3], person)
    Image.fromarray(np.dstack([colored, art[..., 3]]).clip(0, 255).astype(np.uint8), 'RGBA').save(MEDIA / f'card-art/{name}_3.webp', quality=90, method=4)
    shutil.copyfile(MEDIA / f'card-depth/{name}_2.webp', MEDIA / f'card-depth/{name}_3.webp')
    # 卡面最后存：有卡面就说明这张做完了，中途停下再跑会接着做。
    page.save(MEDIA / 'card-faces' / Path(record(name, 3, serial, source)['face']).name, quality=93, subsampling=0)


def spread(turn, width):
    """一道白光穿过棱镜分成的彩带：粉、橙、黄、青、蓝、紫。turn 每过 1 重复一道，返回每种颜色被吸掉多少。"""
    at = np.mod(turn, 1) / width
    bump = lambda center, wide: np.exp(-((at - center) / wide) ** 2)
    ends = np.clip(at / 0.3, 0, 1) * np.clip((1 - at) / 0.3, 0, 1)
    return np.dstack([bump(0.74, 0.24), bump(0.04, 0.24) + 0.62 * bump(1, 0.26), bump(0.34, 0.24)]) * ends[..., None]


@cache
def beams():
    """棱彩版的彩光：两组斜着交叉的光带，乘到画面上。算法和 pass-model.js 的 beams() 一致，网页里才能让它跟着角度移动。"""
    y, x = (np.mgrid[0:TALL, 0:WIDE] + 0.5) / WIDE
    along, across = x * 0.83 + y * 0.56, x * 0.92 - y * 0.33
    haze = 0.5 - 0.5 * np.cos(2 * np.pi * (along[..., None] * 0.8 + np.array([0.1, 0.39, 0.67])))
    return 1 - np.clip(haze * 0.05 + spread(along / 1.02 + 0.52, 0.52) * 0.4 + spread(across / 0.71 + 0.3, 0.26) * 0.26, 0, 1)


def gleam(turn):
    """边框的颜色：整圈彩虹，压暗一点在白底上才看得清。"""
    ring = np.array([*PRISM, PRISM[0]], np.float32)
    at = np.mod(turn, 1) * len(PRISM)
    low = np.floor(at).astype(int)
    part = (at - low)[..., None]
    return Image.fromarray((ring[low] * (1 - part) + ring[low + 1] * part).astype(np.uint8))


@cache
def lettering(faces):
    """顶上和左侧小字的浓淡。同一期的精一卡面字都一样、底是同一张深蓝，取中位数就只剩字。"""
    layers = []
    for path in faces:
        light = cut.read(path).astype(np.float32).mean(2)
        around = cv2.medianBlur(light.clip(0, 255).astype(np.uint8), 25).astype(np.float32)
        layers.append(np.clip((light - around) / np.maximum(215 - around, 1), 0, 1))
    alpha = np.median(layers, 0)
    keep = np.zeros_like(alpha)
    for left, top, right, bottom in cut.TYPE[:3]:
        keep[top:bottom, left:right] = 1
    return np.where(alpha > 0.06, alpha, 0) * keep


def prism(name, source, serial, digits, people, count, siblings):
    face = cut.read(source).astype(np.float32)
    art = drawing(name, source) / 255
    person = figure(name, source, face, people)[..., None]
    # 场景提亮，像印在白卡上；人物保持原样。往下慢慢淡进白色的文字栏。
    drawn = art[..., :3] * person + (1 - (1 - art[..., :3] ** 0.75) * 0.74) * (1 - person)
    fall = np.clip((np.arange(TALL) - 1000) / (PANEL[1] - 1000), 0, 1)[:, None, None]
    fall = fall * fall * (3 - 2 * fall)
    alpha = art[..., 3:] * (1 - fall)
    # 彩光在空白处最浓，场景上淡一些，人物身上没有。
    amount = (1 - person * alpha) * (1 - 0.55 * alpha) * (1 - 0.6 * fall)
    result = (PAPER * (1 - alpha) + drawn * alpha) * (1 - (1 - beams()) * amount) * 255

    number(face, serial, digits)
    peak, gold = face.max(2), np.clip((face[..., 0] - face[..., 2]) / np.maximum(face[..., 0], 1) * 1.8 - 0.25, 0, 1)[..., None]
    # 文字栏上沿有些卡还透着一点原画，减掉周围的亮度再取字；最底下一行小字本来就淡，单独放低门槛。
    around = cv2.medianBlur(peak.clip(0, 255).astype(np.uint8), 61).astype(np.float32)
    ink = np.clip((peak - 62) / 120, 0, 1)
    ink[:1190] = np.clip((peak - around - 50) / 100, 0, 1)[:1190]
    ink[1372:] = np.clip((peak - 34) / 50, 0, 1)[1372:] * 0.75
    ink[:1128] = 0
    ink = ink[..., None]
    color = np.array([30, 32, 42]) * (1 - gold) + np.array([92, 100, 118]) * gold
    result = result * (1 - ink) + color * ink
    # 画面上的小字：底下亮就印深色，底下暗就印白色。
    small = np.clip(lettering(siblings) * 1.4, 0, 1)[..., None]
    bright = cv2.GaussianBlur(result.astype(np.float32).mean(2), (0, 0), 40)[..., None] > 118
    result = result * (1 - small) + np.where(bright, DARK, LIGHT) * 255 * small
    page = Image.fromarray(result.clip(0, 255).astype(np.uint8))

    # 边框是一圈彩虹渐变的细线，品质标白底，星星一颗一个颜色。
    lines = Image.new('L', (WIDE, TALL))
    draw = ImageDraw.Draw(lines)
    draw.rounded_rectangle((14, 14, WIDE - 15, TALL - 15), 11, outline=255, width=2)
    draw.rounded_rectangle(FRAME, 7, outline=255, width=2)
    y, x = np.mgrid[0:TALL, 0:WIDE]
    ImageDraw.Draw(page).rounded_rectangle(FRAME, 7, fill='white')
    page.paste(gleam(x / WIDE * 0.7 + y / TALL * 1.3), (0, 0), lines)
    stars = label(count, PRISM[:count])
    page.paste(stars, LABEL[:2], stars)
    thumb(page, MEDIA / f'thumbs/{name}_4.jpg')
    Image.fromarray((np.dstack([drawn, alpha]) * 255).clip(0, 255).astype(np.uint8), 'RGBA').save(MEDIA / f'card-art/{name}_4.webp', quality=90, method=4)
    # 深度图的绿色通道存人物蒙版，着色器靠它让彩光避开人物。
    relief = np.asarray(Image.open(MEDIA / f'card-depth/{name}_2.webp').convert('RGB')).copy()
    relief[..., 1] = cv2.resize(person[..., 0], relief.shape[1::-1], interpolation=cv2.INTER_AREA) * 255
    Image.fromarray(relief).save(MEDIA / f'card-depth/{name}_4.webp', lossless=True, quality=100, method=6)
    # 卡面最后存：有卡面就说明这张做完了，中途停下再跑会接着做。
    page.save(MEDIA / 'card-faces' / Path(record(name, 4, serial, source)['face']).name, quality=93, subsampling=0)


def main():
    model, folder = sys.argv[1], Path(sys.argv[2])
    catalog = json.loads(Path('data/catalog.json').read_text('utf8'))
    operators = [one for issue in catalog for one in issue['operators']]
    every = json.loads(Path('data/card-assets.json').read_text('utf8'))
    assets = {key: one for key, one in every.items() if key[-1] in '12'}
    stars = {one['id']: one['stars'] for one in operators}
    core = {one['id'] for one in operators if one['core']}
    # 外来的卡面上印的字分四档，印过星星的按星级，两样都相同的分成一组。
    groups = {}
    for key, asset in assets.items():
        name, stage = key.split(':')
        groups.setdefault((name in core, stage, stars[name]), []).append((name, stage, MEDIA / 'card-faces' / Path(asset['face']).name))
    masks = {kind: strokes([path for *_, path in group]) for kind, group in groups.items()}

    chosen = [one['id'] for one in operators if one['core'] and one['editions'] > 1]
    sources = [MEDIA / 'card-faces' / Path(assets[f'{name}:2']['face']).name for name in chosen]
    digits = numerals(assets)
    issues = {one['id']: issue['operators'] for issue in catalog for one in issue['operators']}
    made = {key: one for key, one in every.items() if key not in assets}
    jobs = []
    for stage in (3, 4):
        for name, source in zip(chosen, sources):
            key = f'{name}:{stage}'
            serial = int(made[key]['previewSerial']) if key in made else len(assets) + 1 + len(made)
            made[key] = entry = record(name, stage, serial, source)
            if (MEDIA / 'card-faces' / Path(entry['face']).name).exists():
                continue
            if stage == 3:
                jobs.append((ultimate, name, source, serial, digits, folder, stars[name], masks[True, '2', stars[name]]))
            else:
                siblings = tuple(MEDIA / 'card-faces' / Path(assets[f"{one['id']}:1"]['face']).name for one in issues[name])
                jobs.append((prism, name, source, serial, digits, folder, stars[name], siblings))
    cut.find_people(model, list(dict.fromkeys(job[2] for job in jobs)), folder)
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(lambda job: job[0](*job[1:]), jobs))

    if '--only-ultimate' not in sys.argv:
        for kind, group in groups.items():
            def make(card):
                name, stage, path = card
                image = Image.open(path)
                relabel(image, masks[kind], stars[name])
                thumb(image, MEDIA / f'thumbs/{name}_{stage}.jpg')
                image.save(path, quality='keep')

            with ThreadPoolExecutor(8) as pool:
                list(pool.map(make, group))

    text = json.dumps(assets | made, ensure_ascii=False, indent=2) + '\n'
    for path in ('data/card-assets.json', 'design/card3d-all/card-assets.json'):
        Path(path).write_text(text, 'utf8', newline='\n')
    print(f'{len(assets)} 张精一和精二，大隐藏 {len(made)} 张')


if __name__ == '__main__':
    main()
