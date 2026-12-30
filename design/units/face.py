"""敌人、召唤物的静态半身图：python design/units/face.py 定格目录 输出目录

定格由 still.mjs 画好。人形的取上半身，矮的、趴着的整只都要；身子的中轴按脚底位置定，
不按外框的正中，免得举着长兵器的偏到一边。
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

SIZE = 384
# whole：整只都要的。fix：自动取景不合适的，单独写身高里取多少、横向挪多少（占取景框的几成）、从头顶往下让多少。
FIX = json.loads((Path(__file__).parent / 'face.json').read_text(encoding='utf-8'))


def head_top(alpha):
    """头顶在哪一行：长兵器、天线只有细细一条，够宽才算。"""
    rows = (alpha > 60).sum(axis=1)
    return int(np.argmax(rows > alpha.shape[1] * 0.16))


def crop(picture, root, whole, share=0.62, shift=0, drop=0):
    alpha = np.asarray(picture)[:, :, 3]
    top = head_top(alpha)
    tall = root[1] - top
    side = max(picture.height, picture.width) * 1.05 if whole else tall * share
    left = (picture.width / 2 if whole else root[0]) - side / 2 + side * shift
    above = top - side * (0.06 - drop)
    if whole:
        above = (picture.height - side) / 2
    box = [round(left), round(above), round(left + side), round(above + side)]
    return picture.crop(box).resize((SIZE, SIZE), Image.LANCZOS)


def main():
    source, target = Path(sys.argv[1]), Path(sys.argv[2])
    target.mkdir(parents=True, exist_ok=True)
    roots = json.loads((source / 'roots.json').read_text(encoding='utf-8'))
    for name, root in roots.items():
        face = crop(Image.open(source / f'{name}.png').convert('RGBA'), root, name in FIX['whole'], **FIX['fix'].get(name, {}))
        face.save(target / f'{name}.webp', quality=84, alpha_quality=80, method=6)
    total = sum(file.stat().st_size for file in target.glob('*.webp'))
    print(f'{len(roots)} 张，共 {total // 1024} KB')


main()
