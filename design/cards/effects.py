"""画出来的光效：刀光、水珠、雪、书页。都是发光层，叠加到画面上；位置和大小按牌面宽高的百分比写。"""
import math

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from pieces import HIGH, WIDE

TWICE = 2
COLORS = {
    'red': (255, 74, 60), 'orange': (255, 150, 52), 'gold': (255, 208, 104), 'white': (255, 255, 255),
    'cyan': (96, 232, 255), 'blue': (72, 140, 255), 'teal': (54, 240, 206), 'violet': (168, 112, 255),
    'pink': (255, 120, 170), 'green': (120, 255, 150), 'ink': (60, 64, 90),
}


class Sheet:
    """一张两倍大的黑底，画完糊一层光晕再缩回去。"""

    def __init__(self):
        self.image = Image.new('RGB', (WIDE * TWICE, HIGH * TWICE))
        self.pen = ImageDraw.Draw(self.image)

    @staticmethod
    def at(x, y):
        return x / 100 * WIDE * TWICE, y / 100 * HIGH * TWICE

    def finish(self, soft=7, strength=0.9, blur=0):
        small = self.image.resize((WIDE, HIGH), Image.LANCZOS)
        if blur:
            small = small.filter(ImageFilter.GaussianBlur(blur))
        sharp = np.asarray(small).astype(np.float32) / 255
        glow = np.asarray(small.filter(ImageFilter.GaussianBlur(soft))).astype(np.float32) / 255
        wide = np.asarray(small.filter(ImageFilter.GaussianBlur(soft * 3))).astype(np.float32) / 255
        return np.clip(sharp + glow * strength + wide * strength * 0.7, 0, 1)


def shade(color, light):
    return tuple(int(min(255, part * light)) for part in COLORS[color])


def blade(sheet, points, thick, color):
    """一道两头尖的光：外面有颜色，芯是白的。points 是中线。"""
    for share, paint in ((1, shade(color, 0.85)), (0.42, (255, 255, 255))):
        sides = ([], [])
        for i, (x, y) in enumerate(points):
            after, before = points[min(i + 1, len(points) - 1)], points[max(i - 1, 0)]
            dx, dy = after[0] - before[0], after[1] - before[1]
            size = math.hypot(dx, dy) or 1
            half = thick * share * math.sin(math.pi * i / (len(points) - 1)) ** 0.8
            sides[0].append((x - dy / size * half, y + dx / size * half))
            sides[1].append((x + dy / size * half, y - dx / size * half))
        sheet.pen.polygon(sides[0] + sides[1][::-1], fill=paint)


def slash(_, x=50, y=50, long=110, angle=-35, bend=14, thick=9, color='red', power=1):
    sheet = Sheet()
    cos, sin = math.cos(math.radians(angle)), math.sin(math.radians(angle))
    points = []
    for i in range(41):
        along, off = (i / 40 - 0.5) * long, bend * (1 - (i / 20 - 1) ** 2) - bend / 2
        cx, cy = sheet.at(x, y)
        points.append((cx + (along * cos - off * sin) * WIDE / 50, cy + (along * sin + off * cos) * WIDE / 50))
    blade(sheet, points, thick * TWICE, color)
    return sheet.finish(9) * power


def streaks(dice, count=46, angle=0, thick=2.4, color='white', near=0, power=0.8):
    """速度线。near 大于 0 时中间留空，不挡脸。"""
    sheet = Sheet()
    cos, sin = math.cos(math.radians(angle)), math.sin(math.radians(angle))
    for _ in range(count):
        x, y, long = dice.uniform(-10, 110), dice.uniform(0, 100), dice.uniform(14, 60)
        if near and math.hypot(x - 50, y - 42) < near:
            continue
        cx, cy = sheet.at(x, y)
        reach = long * WIDE / 50
        points = [(cx + (i / 8 - 0.5) * reach * cos, cy + (i / 8 - 0.5) * reach * sin) for i in range(9)]
        blade(sheet, points, dice.uniform(0.4, 1) * thick * TWICE, color)
    return sheet.finish(5, 0.6) * power


def burst(dice, x=50, y=45, count=60, inner=26, color='gold', power=0.7, thick=2.6):
    sheet = Sheet()
    cx, cy = sheet.at(x, y)
    for i in range(count):
        turn = (i + dice.uniform(-0.4, 0.4)) / count * math.tau
        start, end = inner * dice.uniform(0.9, 1.5) * WIDE / 50, WIDE * TWICE * 1.5
        half = math.radians(dice.uniform(0.2, 1) * thick)
        sheet.pen.polygon([(cx + math.cos(turn) * start, cy + math.sin(turn) * start),
                           (cx + math.cos(turn - half) * end, cy + math.sin(turn - half) * end),
                           (cx + math.cos(turn + half) * end, cy + math.sin(turn + half) * end)], fill=shade(color, dice.uniform(0.3, 0.9)))
    return sheet.finish(6, 0.5) * power


def rings(_, x=50, y=45, sizes=(18, 32, 48), flat=1, thick=3, color='cyan', power=0.9):
    sheet = Sheet()
    cx, cy = sheet.at(x, y)
    for i, size in enumerate(sizes):
        rx, ry = size * WIDE / 50, size * WIDE / 50 * flat
        sheet.pen.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), outline=shade(color, 1 - i * 0.16), width=max(1, int(thick * TWICE * (1 - i * 0.18))))
    return sheet.finish(8) * power


def motes(dice, count=70, small=1, large=5, color='white', soft=5, top=0, bottom=100, power=1):
    """雪、火星、光点。大的在近处，糊一点。"""
    near, far = Sheet(), Sheet()
    for i in range(count):
        size = dice.uniform(small, large) ** 1.3 / large ** 0.3
        sheet = near if size > (small + large) * 0.55 else far
        x, y = sheet.at(dice.uniform(0, 100), dice.uniform(top, bottom))
        sheet.pen.ellipse((x - size * TWICE, y - size * TWICE, x + size * TWICE, y + size * TWICE), fill=shade(color, dice.uniform(0.5, 1)))
    return np.clip(near.finish(soft, 0.5, 2.4) + far.finish(soft, 0.7), 0, 1) * power


def drops(dice, count=36, angle=-60, color='cyan', large=9, power=1):
    """拖着尾巴的水珠。"""
    sheet = Sheet()
    cos, sin = math.cos(math.radians(angle)), math.sin(math.radians(angle))
    for _ in range(count):
        x, y = sheet.at(dice.uniform(0, 100), dice.uniform(0, 100))
        size = dice.uniform(0.25, 1) ** 2 * large * TWICE
        tail = size * dice.uniform(2, 6)
        sheet.pen.polygon([(x - sin * size, y + cos * size), (x + sin * size, y - cos * size), (x - cos * tail, y - sin * tail)], fill=shade(color, 0.7))
        sheet.pen.ellipse((x - size, y - size, x + size, y + size), fill=shade(color, 0.75))
        sheet.pen.ellipse((x - size * 0.5, y - size * 0.6, x + size * 0.1, y), fill=(255, 255, 255))
    return sheet.finish(4, 0.5) * power


def bolts(dice, count=9, angle=-20, spread=0, x=50, y=45, color='cyan', long=46, thick=4, power=1):
    """箭、子弹：一束直光，带箭头似的亮尖。spread 是扇形张开的角度，0 就是平行。"""
    sheet = Sheet()
    for i in range(count):
        share = (i / (count - 1) - 0.5) if count > 1 else 0
        turn = math.radians(angle + share * spread)
        cos, sin = math.cos(turn), math.sin(turn)
        cx, cy = sheet.at(x, y)
        off, slide = (0 if spread else share * 1.5 * WIDE * TWICE), dice.uniform(-22, 22) * WIDE / 50
        cx, cy = cx - sin * off + cos * slide, cy + cos * off + sin * slide
        if spread:
            cx, cy = cx + cos * long * WIDE / 50, cy + sin * long * WIDE / 50
        reach = long * dice.uniform(0.7, 1.15) * WIDE / 50
        points = [(cx + (j / 12 - 0.5) * reach * cos, cy + (j / 12 - 0.5) * reach * sin) for j in range(13)]
        blade(sheet, points, thick * TWICE, color)
        tip = (cx + reach * 0.5 * cos, cy + reach * 0.5 * sin)
        sheet.pen.polygon([(tip[0] + cos * 26, tip[1] + sin * 26), (tip[0] - sin * 13, tip[1] + cos * 13), (tip[0] + sin * 13, tip[1] - cos * 13)], fill=(255, 255, 255))
    return sheet.finish(7) * power


def vortex(_, x=50, y=50, arms=5, turns=1.3, size=70, flat=0.6, color='cyan', thick=7, power=0.9):
    sheet = Sheet()
    cx, cy = sheet.at(x, y)
    for arm in range(arms):
        points = []
        for i in range(60):
            share = i / 59
            turn = arm / arms * math.tau + share * turns * math.tau
            far = (0.12 + share * 0.88) * size * WIDE / 50
            points.append((cx + math.cos(turn) * far, cy + math.sin(turn) * far * flat))
        blade(sheet, points, thick * TWICE * (1 if arm % 2 else 0.5), color)
    return sheet.finish(8) * power


def rain(dice, count=120, angle=100, color='white', power=0.55):
    return streaks(dice, count, angle, 1.1, color, 0, power)


def cracks(dice, x=50, y=50, arms=9, size=80, color='cyan', thick=3, power=1):
    """裂纹、闪电、神经：从一点往外折着走，半路分叉。"""
    sheet = Sheet()

    def walk(px, py, turn, left, wide):
        while left > 0 and wide > 0.4:
            step = dice.uniform(5, 11) * WIDE / 50
            turn += dice.uniform(-0.5, 0.5)
            nx, ny = px + math.cos(turn) * step, py + math.sin(turn) * step
            sheet.pen.line((px, py, nx, ny), fill=shade(color, 1), width=max(1, int(wide * TWICE)))
            sheet.pen.line((px, py, nx, ny), fill=(255, 255, 255), width=max(1, int(wide * 0.8)))
            if dice.random() < 0.3:
                walk(nx, ny, turn + dice.choice([-0.8, 0.8]), left * 0.5, wide * 0.6)
            px, py, left, wide = nx, ny, left - step * 50 / WIDE, wide * 0.93

    cx, cy = sheet.at(x, y)
    for arm in range(arms):
        walk(cx, cy, arm / arms * math.tau + dice.uniform(-0.2, 0.2), size, thick)
    return sheet.finish(6) * power


def glow(_, x=50, y=45, size=40, color='gold', power=0.7):
    down, across = np.mgrid[0:HIGH, 0:WIDE].astype(np.float32)
    far = np.hypot(across - x / 100 * WIDE, down - y / 100 * HIGH) / (size / 100 * WIDE)
    return np.exp(-far ** 2 * 1.6)[..., None] * np.array(COLORS[color], np.float32) / 255 * power


EFFECTS = {one.__name__: one for one in (slash, streaks, burst, rings, motes, drops, bolts, vortex, rain, cracks, glow)}


def sheets(dice, count, spots, size, paper, edge, lines):
    """翻飞的纸页：不发光，直接盖上去。返回预乘的四通道。"""
    image = Image.new('RGBA', (WIDE * TWICE, HIGH * TWICE))
    pen = ImageDraw.Draw(image)
    for i in range(count):
        x, y = Sheet.at(*(spots[i] if i < len(spots) else (dice.uniform(-4, 104), dice.uniform(-4, 104))))
        big = size * dice.uniform(0.55, 1.2) * WIDE / 50
        turn, squash = dice.uniform(0, math.tau), dice.uniform(0.35, 1)
        cos, sin = math.cos(turn), math.sin(turn)

        def spot(u, v):
            u, v = u * big * 0.7, (v * squash + 0.12 * math.sin(u * 3)) * big
            return x + u * cos - v * sin, y + u * sin + v * cos

        rim = [spot(-0.5 + j / 6, -0.5) for j in range(7)] + [spot(0.5 - j / 6, 0.5) for j in range(7)]
        light = dice.uniform(0.78, 1)
        pen.polygon(rim, fill=tuple(int(part * light) for part in paper) + (255,), outline=edge + (255,), width=3)
        for row in range(lines):
            v = -0.36 + row / max(1, lines - 1) * 0.72
            pen.line([spot(-0.36, v), spot(0.05, v), spot(dice.uniform(0.15, 0.38), v)], fill=edge + (190,), width=3)
    pixels = np.asarray(image.resize((WIDE, HIGH), Image.LANCZOS)).astype(np.float32) / 255
    pixels = pixels.copy()
    pixels[..., :3] *= pixels[..., 3:]
    return pixels


PAPERS = {'plain': ((246, 240, 224), (126, 104, 84)), 'dark': ((38, 32, 56), (150, 120, 220)), 'blue': ((206, 240, 255), (40, 110, 160))}


def pages(dice, count=10, size=16, paper='plain', spots=(), lines=6):
    return sheets(dice, count, spots, size, *PAPERS[paper], lines)


def quill(dice, x=50, y=40, long=70, angle=-55, color=(238, 240, 246), nib=(40, 40, 52)):
    """一支羽毛笔。x、y 是中点，angle 是笔杆的方向，笔尖在下方那头。"""
    image = Image.new('RGBA', (WIDE * TWICE, HIGH * TWICE))
    pen = ImageDraw.Draw(image)
    cx, cy = Sheet.at(x, y)
    reach = long * WIDE / 50
    cos, sin = math.cos(math.radians(angle)), math.sin(math.radians(angle))

    def spot(along, off):
        off += 0.05 * math.sin(along * math.pi)  # 笔杆带一点弯
        return cx + (along - 0.5) * reach * cos - off * reach * sin, cy + (along - 0.5) * reach * sin + off * reach * cos

    for side in (-1, 1):
        for i in range(64):
            along = 0.24 + i / 63 * 0.74
            wide = 0.17 * math.sin(min(1, (along - 0.2) * 1.45) * math.pi) ** 0.6 * dice.uniform(0.86, 1.04)
            if dice.random() < 0.06:
                continue
            light = (1 if side < 0 else 0.8) * dice.uniform(0.88, 1)
            paint = tuple(int(part * light) for part in color) + (255,)
            pen.polygon([spot(along, 0), spot(along + 0.022, 0), spot(along + 0.13, side * wide), spot(along + 0.10, side * wide)], fill=paint)
    pen.line([spot(i / 20, 0) for i in range(3, 20)], fill=nib + (255,), width=9)
    pen.polygon([spot(0, 0), spot(0.15, -0.016), spot(0.2, 0), spot(0.15, 0.016)], fill=nib + (255,))
    pixels = np.asarray(image.resize((WIDE, HIGH), Image.LANCZOS)).astype(np.float32) / 255
    pixels = pixels.copy()
    pixels[..., :3] *= pixels[..., 3:]
    return pixels


PAINTINGS = {'pages': pages, 'quill': quill}
