"""
作战背景：官方剧情背景压暗、降对比、染成这一层的主色，地平线放在 55% 高处。
用法：python design/scenes/field.py 背景目录 工作目录 放大程序 输出目录(media/expedition/fields) [只做这几张，逗号隔开]

小人、血条、意图都画在它上面，所以宁可平一点：远处留得住轮廓，人站的那一带不许有亮斑。
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

from bake import SIZE, enlarge, save

HORIZON = 0.55
# 成图里最暗和最亮的地方
DEEP, BRIGHT = 0.05, 0.34


def frame(picture, horizon):
    """裁出 16:9 的一块，让原图的地平线落在 55% 高处，尽量少裁。"""
    wide, high = picture.size
    share = min(1, horizon / HORIZON, (1 - horizon) / (1 - HORIZON))
    tall = high * share
    top = high * horizon - tall * HORIZON
    span = tall * SIZE[0] / SIZE[1]
    left = (wide - span) / 2
    return picture.crop([round(edge) for edge in (left, top, left + span, top + tall)]).resize(SIZE, Image.LANCZOS)


def grade(picture, tone):
    # 退到人后面：轻轻虚一点，顺带去掉放大留下的毛刺
    color = np.asarray(picture.filter(ImageFilter.GaussianBlur(2.2))).astype(np.float32) / 255
    light = color @ np.array([0.299, 0.587, 0.114], np.float32)
    low, top = np.percentile(light, [2, 98])
    level = np.clip((light - low) / (top - low), 0, 1)
    # 亮部收得比暗部多，天光和火光才不会比小人抢眼
    level = DEEP + (BRIGHT - DEEP) * level ** 0.85
    tint = np.array([int(tone[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
    tint = tint / (tint @ np.array([0.299, 0.587, 0.114], np.float32))
    own = color / np.maximum(light, 0.02)[..., None]
    mixed = level[..., None] * (0.42 * np.clip(own, 0, 2.2) + 0.58 * tint)
    down = np.linspace(0, 1, SIZE[1])[:, None, None]
    # 地面往下越来越暗，手牌和按钮压在那里
    mixed *= 1 - 0.55 * np.clip((down - HORIZON) / (1 - HORIZON), 0, 1) ** 1.2
    return Image.fromarray((np.clip(mixed, 0, 1) * 255).astype(np.uint8))


def main():
    source, work, tool, out = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3], Path(sys.argv[4])
    out.mkdir(parents=True, exist_ok=True)
    fields = json.loads(Path(__file__).with_name('fields.json').read_text(encoding='utf8'))
    if len(sys.argv) > 5:
        fields = {name: fields[name] for name in sys.argv[5].split(',')}
    large = enlarge([field['from'] for field in fields.values()], source, work, tool)
    for name, field in fields.items():
        picture = frame(Image.open(large / f"{field['from']}.png").convert('RGB'), field['horizon'])
        path = out / f'{name}.webp'
        note = save(grade(picture, field['tone']), path)
        print(name, path.stat().st_size // 1024, 'KB', *note)


if __name__ == '__main__':
    main()
