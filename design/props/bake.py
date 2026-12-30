"""
房间物件：渲染好的 PNG → 512 见方的透明底 webp；official.json 里的几件用官方藏品图放大。
用法：python design/props/bake.py 物件PNG目录 藏品图目录 工作目录 放大程序 输出目录(media/expedition/props)
同一件东西的几张图、几层镜头相同，不裁边，舞台换图和叠放时不会跳。
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image

SIDE = 512


def official(names, items, work, tool):
    """颜色和透明分开放大，边缘才不发黑。"""
    small, large = work / 'props-small', work / 'props-large'
    for folder in (small, large):
        shutil.rmtree(folder, ignore_errors=True)
        folder.mkdir(parents=True)
    for name, origin in names.items():
        picture = Image.open(items / f'{origin}.png').convert('RGBA')
        picture.convert('RGB').save(small / f'{name}.png')
        Image.merge('RGB', [picture.getchannel('A')] * 3).save(small / f'{name}.a.png')
    subprocess.run([tool, '-i', small, '-o', large, '-n', 'realesrgan-x4plus-anime', '-s', '4'], check=True, capture_output=True)
    for name in names:
        color = Image.open(large / f'{name}.png').convert('RGB')
        color.putalpha(Image.open(large / f'{name}.a.png').convert('L'))
        data = np.asarray(color).astype(float)
        # 官方图偏暗，和收藏品图标一样提一点亮度
        data[..., :3] = 255 * (data[..., :3] / 255) ** 0.82
        color = Image.fromarray(data.astype('uint8'), 'RGBA')
        color = color.crop(color.getchannel('A').point(lambda value: 255 if value > 24 else 0).getbbox())
        color.thumbnail((SIDE - 20, SIDE - 20), Image.LANCZOS)
        board = Image.new('RGBA', (SIDE, SIDE))
        board.paste(color, ((SIDE - color.width) // 2, (SIDE - color.height) // 2))
        yield name, board


def rendered(source):
    for path in sorted(source.glob('*.png')):
        picture = Image.open(path).convert('RGBA')
        if path.stem == 'card_back':
            # 牌背按牌面的 3:4 出图，四周不留空
            yield path.stem, picture.crop(picture.getbbox()).resize((600, 800), Image.LANCZOS)
        else:
            yield path.stem, picture.resize((SIDE, SIDE), Image.LANCZOS)


def main():
    source, items, work, tool, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3]), sys.argv[4], Path(sys.argv[5])
    out.mkdir(parents=True, exist_ok=True)
    names = json.loads(Path(__file__).with_name('official.json').read_text(encoding='utf8'))
    total = 0
    for name, picture in [*rendered(source), *official(names, items, work, tool)]:
        picture.save(out / f'{name}.webp', quality=88, method=4)
        total += (out / f'{name}.webp').stat().st_size
    print(len(list(out.glob('*.webp'))), '件', total // 1024, 'KB')


if __name__ == '__main__':
    main()
