"""
房间物件：渲染好的 PNG → 512 见方的透明底 webp。
用法：python design/props/bake.py PNG目录 输出目录(media/expedition/props)
同一件东西的几张图镜头相同，不裁边，舞台换图时不会跳。
"""
import sys
from pathlib import Path

from PIL import Image

SIDE = 512
NAMES = [
    'chest_closed', 'chest_open', 'chest_burst', 'gavel', 'gavel_block', 'wheel', 'wheel_pointer',
    'dice_1', 'dice_2', 'dice_3', 'dice_4', 'dice_5', 'dice_6', 'safe_closed', 'safe_open', 'cup', 'cup_ball', 'card_back',
]

source, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
for name in NAMES:
    picture = Image.open(source / f'{name}.png').convert('RGBA')
    if name == 'card_back':
        # 牌背按牌面的 3:4 出图，四周不留空
        picture = picture.crop(picture.getbbox()).resize((600, 800), Image.LANCZOS)
    else:
        picture = picture.resize((SIDE, SIDE), Image.LANCZOS)
    picture.save(out / f'{name}.webp', quality=88, method=6)
print(len(NAMES), '件', sum((out / f'{name}.webp').stat().st_size for name in NAMES) // 1024, 'KB')
