"""
场景底图：官方剧情背景 → 1920×1080 的 webp。
用法：python design/scenes/bake.py 背景目录 工作目录 放大程序 输出目录(media/expedition/scenes)

白字压在右侧和下方，所以整体压暗，右侧和下方再压一层，直到那里最亮的地方也托得住白字。
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SIZE = (1920, 1080)
LIMIT = 120 * 1024
# 白字要 4.5 倍对比，底色的亮度不能超过这个数（按网页无障碍标准的相对亮度算）
CEILING = 0.18


def enlarge(names, source, work, tool):
    large = work / 'large'
    large.mkdir(parents=True, exist_ok=True)
    left = [name for name in names if not (large / f'{name}.png').exists()]
    if not left:
        return large
    queue = work / 'queue'
    shutil.rmtree(queue, ignore_errors=True)
    queue.mkdir()
    for name in left:
        shutil.copy(source / f'{name}.png', queue / f'{name}.png')
    subprocess.run([tool, '-i', queue, '-o', large, '-n', 'realesrgan-x4plus-anime', '-s', '4', '-j', '2:2:2'],
                   check=True, capture_output=True)
    return large


def light(color):
    """sRGB 换成相对亮度。"""
    linear = np.where(color <= 0.04045, color / 12.92, ((color + 0.055) / 1.055) ** 2.4)
    return linear @ np.array([0.2126, 0.7152, 0.0722])


def shade(picture):
    color = np.asarray(picture).astype(np.float32) / 255
    high, wide = color.shape[:2]
    # 原图明暗差别很大：先拉到差不多的亮度，再叠右侧和下方的暗部
    color *= min(1.25, 0.34 / max(color.mean(), 0.01))
    across = np.linspace(0, 1, wide)[None, :]
    down = np.linspace(0, 1, high)[:, None]
    right = np.clip((across - 0.35) / 0.4, 0, 1)
    low = np.clip((down - 0.5) / 0.35, 0, 1)
    cover = 1 - (1 - 0.42 * right) * (1 - 0.5 * low)
    color = np.clip(color, 0, 1) * (1 - cover[..., None])
    zone = np.maximum(right, low)
    bright = light(color)
    over = np.clip(CEILING / np.maximum(bright, 1e-4), 0, 1) ** (1 / 2.2)
    # 只压超标的亮点，按区域过渡，边界不留痕
    color *= (1 - zone * (1 - over))[..., None]
    return Image.fromarray((np.clip(color, 0, 1) * 255).astype(np.uint8))


def save(picture, path):
    for soft in (0, 0.6, 1.0):
        image = picture.filter(ImageFilter.GaussianBlur(soft)) if soft else picture
        for quality in (80, 72, 64, 56, 48):
            image.save(path, quality=quality, method=6)
            if path.stat().st_size <= LIMIT:
                return quality, soft
    raise SystemExit(f'{path.name} 压不到 120 KB')


def main():
    source, work, tool, out = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3], Path(sys.argv[4])
    out.mkdir(parents=True, exist_ok=True)
    scenes = json.loads(Path(__file__).with_name('scenes.json').read_text(encoding='utf8'))['scenes']
    large = enlarge(scenes.values(), source, work, tool)
    for name, origin in scenes.items():
        picture = Image.open(large / f'{origin}.png').convert('RGB').resize(SIZE, Image.LANCZOS)
        path = out / f'{name}.webp'
        note = save(shade(picture), path)
        print(name, path.stat().st_size // 1024, 'KB', *note)


if __name__ == '__main__':
    main()
