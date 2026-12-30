"""
首领大图：PRTS 维基上的官方剧情立绘，裁掉空边、放大到 1400 高、透明底 webp。
用法：python design/scenes/boss.py 立绘目录(文件名是首领代号) 工作目录 放大程序 输出目录(media/expedition/bosses)
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HIGH = 1400
LIMIT = 150 * 1024


def bleed(picture):
    """透明处的颜色原本是黑的，放大时会渗进边缘：先用附近的颜色填满再放大。"""
    data = np.asarray(picture).astype(np.float32)
    color, solid = data[..., :3].copy(), data[..., 3] > 200
    for _ in range(12):
        total = np.zeros_like(color)
        count = np.zeros(solid.shape, np.float32)
        for axis, step in ((0, 1), (0, -1), (1, 1), (1, -1)):
            near = np.roll(solid, step, axis)
            total += np.roll(color, step, axis) * near[..., None]
            count += near
        fresh = ~solid & (count > 0)
        color[fresh] = total[fresh] / count[fresh][:, None]
        solid = solid | fresh
    return Image.fromarray(color.astype(np.uint8))


def main():
    source, work, tool, out = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3], Path(sys.argv[4])
    small, large = work / 'boss-small', work / 'boss-large'
    for folder in (small, large):
        shutil.rmtree(folder, ignore_errors=True)
        folder.mkdir(parents=True)
    out.mkdir(parents=True, exist_ok=True)
    names = json.loads(Path(__file__).with_name('bosses.json').read_text(encoding='utf8'))
    for name in names:
        picture = Image.open(source / f'{name}.png').convert('RGBA')
        box = picture.getchannel('A').point(lambda value: 255 if value > 16 else 0).getbbox()
        picture = picture.crop(box)
        bleed(picture).save(small / f'{name}.png')
        Image.merge('RGB', [picture.getchannel('A')] * 3).save(small / f'{name}.a.png')
    subprocess.run([tool, '-i', small, '-o', large, '-n', 'realesrgan-x4plus-anime', '-s', '4', '-j', '2:2:2'],
                   check=True, capture_output=True)
    for name in names:
        color = Image.open(large / f'{name}.png').convert('RGB')
        size = (round(color.width * HIGH / color.height), HIGH)
        alpha = Image.open(large / f'{name}.a.png').convert('L').resize(size, Image.LANCZOS)
        image = color.resize(size, Image.LANCZOS)
        image.putalpha(alpha)
        path = out / f'{name}.webp'
        for quality in (86, 80, 74, 68, 60, 52, 44):
            image.save(path, quality=quality, alpha_quality=80, method=6)
            if path.stat().st_size <= LIMIT:
                break
        print(name, size, path.stat().st_size // 1024, 'KB', quality)


if __name__ == '__main__':
    main()
