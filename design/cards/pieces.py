"""取料：从原图里切出一块，放大到牌面要的清晰度，按需要翻转、转角、变色、留一部分。"""
import hashlib
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

WIDE, HIGH = 600, 800
ENLARGE_FROM = 1.15  # 直接拉大超过这个倍数就先过一遍放大模型

# 变色：按明暗换成另一套颜色。水人、影子、冰、墨都靠它。
TONES = {
    'water': [(6, 40, 60), (40, 150, 170), (190, 250, 245)],
    'ice': [(20, 50, 100), (110, 175, 230), (245, 252, 255)],
    'shadow': [(8, 4, 18), (48, 26, 84), (150, 110, 220)],
    'ghost': [(12, 8, 34), (92, 70, 190), (214, 220, 255)],
    'red': [(30, 0, 8), (190, 20, 34), (255, 214, 190)],
    'fire': [(40, 4, 0), (226, 74, 14), (255, 236, 170)],
    'gold': [(40, 18, 4), (206, 138, 34), (255, 244, 200)],
    'blue': [(4, 10, 44), (28, 92, 220), (190, 236, 255)],
    'green': [(2, 28, 22), (24, 150, 110), (214, 255, 230)],
    'mono': [(10, 10, 14), (118, 120, 130), (248, 248, 250)],
    'black': [(6, 5, 9), (18, 16, 26), (52, 48, 66)],
}


class Store:
    """原图、定格和放大过的小块。先走一遍记下缺哪些，整批放大，再走一遍合成。"""

    def __init__(self, cache, work):
        self.cache, self.work = Path(cache), Path(work)
        self.small, self.large = self.work / 'small', self.work / 'large'
        for folder in (self.small, self.large):
            folder.mkdir(parents=True, exist_ok=True)
        self.missing = 0

    def path(self, name):
        if name.startswith('pose/'):
            return self.work / 'pose' / f'{name[5:]}.png'
        return self.cache / f'{name}.png'

    def cut(self, name, box, scale):
        """按框切一块，返回缩放到 scale 倍的预乘图。框可以伸到图外，外面是透明的。"""
        picture = Image.open(self.path(name))
        left, top = max(0, int(box[0])), max(0, int(box[1]))
        right, bottom = min(picture.width, int(box[2]) + 1), min(picture.height, int(box[3]) + 1)
        size = (max(1, round((box[2] - box[0]) * scale)), max(1, round((box[3] - box[1]) * scale)))
        sheet = np.zeros((size[1], size[0], 4), np.float32)
        if picture.width == 128 and picture.height == 128:  # 技能图标的外框不要
            inner = picture.convert('RGBA').crop((13, 13, 115, 115))
            picture = Image.new('RGBA', (128, 128))
            picture.paste(inner, (13, 13))
        if right <= left or bottom <= top:
            return sheet
        part = picture.convert('RGBA').crop((left, top, right, bottom))
        if scale > ENLARGE_FROM:
            part = self.enlarged(name, part, (left, top, right, bottom))
            if part is None:
                return None
        wide, high = max(1, round((right - left) * scale)), max(1, round((bottom - top) * scale))
        pixels = np.asarray(part).astype(np.float32) / 255
        pixels[..., :3] *= pixels[..., 3:]
        channels = [Image.fromarray(pixels[..., i]).resize((wide, high), Image.LANCZOS) for i in range(4)]
        block = np.clip(np.stack([np.asarray(one) for one in channels], axis=2), 0, 1)
        x, y = round((left - box[0]) * scale), round((top - box[1]) * scale)
        block = block[max(0, -y):, max(0, -x):]  # 取整会差出一像素
        x, y = max(0, x), max(0, y)
        block = block[:size[1] - y, :size[0] - x]
        sheet[y:y + block.shape[0], x:x + block.shape[1]] = block
        return sheet

    def enlarged(self, name, part, box):
        key = hashlib.sha1(f'{name}|{box}'.encode()).hexdigest()[:16]
        if (self.large / f'{key}.a.png').exists() and (self.large / f'{key}.rgb.png').exists():
            color = Image.open(self.large / f'{key}.rgb.png').convert('RGB')
            color.putalpha(Image.open(self.large / f'{key}.a.png').convert('L'))
            return color
        pixels = np.asarray(part)
        alpha = pixels[..., 3]
        near = ndimage.distance_transform_edt(alpha < 40, return_distances=False, return_indices=True)
        keep = np.clip((alpha.astype(np.float32) - 4) / 36, 0, 1)[..., None]
        rgb = pixels[..., :3] * keep + pixels[near[0], near[1], :3] * (1 - keep)
        Image.fromarray(rgb.astype(np.uint8)).save(self.small / f'{key}.rgb.png')
        Image.fromarray(np.repeat(alpha[..., None], 3, axis=2)).save(self.small / f'{key}.a.png')
        self.missing += 1
        return None


def enlarge(work, tool):
    """整批丢给放大程序，一次装载模型。"""
    small, large = Path(work) / 'small', Path(work) / 'large'
    if not any(small.iterdir()):
        return
    subprocess.run([tool, '-i', str(small.resolve()), '-o', str(large.resolve()), '-n', 'realesrgan-x4plus-anime', '-s', '4', '-j', '2:2:4'],
                   check=True, capture_output=True, cwd=Path(tool).parent)
    for file in small.iterdir():
        file.unlink()


def recolor(pixels, tone, amount):
    alpha = np.maximum(pixels[..., 3:], 1e-4)
    light = (pixels[..., :3] / alpha) @ np.array([0.3, 0.59, 0.11], np.float32)
    stops = np.array(TONES[tone], np.float32) / 255
    ramp = np.stack([np.interp(light, [0, 0.5, 1], stops[:, i]) for i in range(3)], axis=2)
    pixels[..., :3] = pixels[..., :3] * (1 - amount) + ramp * pixels[..., 3:] * amount
    return pixels


def emblem(pixels, color):
    """技能图标只要白色的图形，做成一枚发光的标志。"""
    white = np.clip((pixels[..., :3].min(axis=2) - 0.62) * 4, 0, 1)
    soft = ndimage.gaussian_filter(white, 14) * 0.8
    light = np.clip(white * 0.85 + soft, 0, 1)[..., None]
    return np.concatenate([light * np.array(color, np.float32) / 255, light * 0], axis=2)


def mask_of(kind):
    """只留一部分：左右半边按斜线分，上下是慢慢淡出。"""
    y, x = np.mgrid[0:HIGH, 0:WIDE].astype(np.float32)
    x, y = x / WIDE, y / HIGH
    split = x + (y - 0.5) * 0.22
    shapes = {
        'left': (0.497 - split) * 160, 'right': (split - 0.503) * 160,
        'upper': (0.62 - y) * 5, 'lower': (y - 0.45) * 5, 'middle': 2.4 - np.hypot(x - 0.5, (y - 0.45) * 1.2) * 5,
    }
    return np.clip(shapes[kind], 0, 1)[..., None]


def place(store, name, cx, cy, wide, more):
    """一层图：cx、cy 是取景中心，wide 是取景宽度，都按原图宽高的百分比算。

    小人和道具反过来按牌面算：cx 是它在牌面上的中线，cy 是顶边（道具是中心），wide 是它占牌面多宽。
    """
    with Image.open(store.path(name)) as picture:
        full = picture.size
    if name.startswith(('pose/', 'items/', 'props/')):
        high = WIDE * wide / 100 * full[1] / full[0] / HIGH * 100  # 它占牌面多高
        middle = cy + high / 2 if name.startswith('pose/') else cy
        cx, cy, wide = 50 + (50 - cx) * 100 / wide * (-1 if more.get('flip') else 1), 50 + (50 - middle) * 100 / high, 10000 / wide
    span = full[0] * wide / 100
    scale = WIDE / span
    turn = more.get('turn', 0)
    grow = 1 if not turn else abs(np.cos(np.radians(turn))) + abs(np.sin(np.radians(turn))) * HIGH / WIDE
    across, down = span * grow, span * HIGH / WIDE * grow
    x, y = full[0] * cx / 100, full[1] * cy / 100
    pixels = store.cut(name, (x - across / 2, y - down / 2, x + across / 2, y + down / 2), scale)
    if pixels is None:
        return None
    if more.get('flip'):
        pixels = pixels[:, ::-1]
    if more.get('upend'):
        pixels = pixels[::-1]
    if turn:
        pixels = np.clip(ndimage.rotate(pixels, turn, reshape=False, order=1), 0, 1)
    top, left = max(0, (pixels.shape[0] - HIGH) // 2), max(0, (pixels.shape[1] - WIDE) // 2)
    pixels = pixels[top:top + HIGH, left:left + WIDE]
    pixels = np.pad(pixels, ((0, HIGH - pixels.shape[0]), (0, WIDE - pixels.shape[1]), (0, 0))).copy()
    if more.get('tone'):
        pixels = recolor(pixels, more['tone'], more.get('dye', 1))
    if more.get('blur'):
        pixels = ndimage.gaussian_filter(pixels, (more['blur'], more['blur'], 0))
    if more.get('streak'):  # 横着拖出去的残影
        pixels = ndimage.uniform_filter1d(pixels, int(more['streak']), axis=1)
    pixels[..., :3] = np.clip(pixels[..., :3] * more.get('gain', 1), 0, 1)
    if more.get('keep'):
        pixels = pixels * mask_of(more['keep'])
    return pixels * more.get('alpha', 1)


def halo(pixels, color, wide=9):
    """人物背后一圈柔光，和背景分开。"""
    alpha = Image.fromarray((pixels[..., 3] * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(wide))
    glow = np.asarray(alpha).astype(np.float32)[..., None] / 255
    return glow * np.array(color, np.float32) / 255
