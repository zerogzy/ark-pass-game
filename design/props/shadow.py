"""
讨债人的黑影：官方剧情立绘取上半身，压成近乎全黑，右上方勾一道暖光。
用法：python design/props/shadow.py 立绘目录 输出目录(media/expedition/props)
三张脚下齐平、一样大，直接并排摆。
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SIDE = 512
# 名字: (PRTS 上的剧情立绘, 从头顶往下取多少)
PEOPLE = {
    'shadow_hat': ('avg_npc_1555_1_1', 0.5),
    'shadow_big': ('avg_npc_176', 0.56),
    'shadow_fur': ('avg_npc_685_1-1_1', 0.5),
}
WARM = np.array([255, 176, 104], np.float32)


def shade(path, share):
    picture = Image.open(path).convert('RGBA')
    picture = picture.crop(picture.getchannel('A').point(lambda value: 255 if value > 40 else 0).getbbox())
    picture = picture.crop((0, 0, picture.width, round(picture.height * share)))
    scale = min((SIDE - 8) / picture.height, (SIDE - 8) / picture.width)
    picture = picture.resize([round(edge * scale) for edge in picture.size], Image.LANCZOS)
    board = Image.new('RGBA', (SIDE, SIDE))
    board.paste(picture, ((SIDE - picture.width) // 2, SIDE - picture.height))
    data = np.asarray(board).astype(np.float32)
    alpha = data[..., 3] / 255
    # 往左下挪一点的自己盖不住的那一条，就是右上边缘
    edge = np.clip(alpha - np.roll(np.roll(alpha, -5, 1), 4, 0), 0, 1)
    soft = np.asarray(Image.fromarray((edge * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.4))).astype(np.float32) / 255
    wide = np.asarray(Image.fromarray((edge * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(9))).astype(np.float32) / 255
    light = (data[..., :3] @ np.array([0.299, 0.587, 0.114], np.float32)) / 255
    # 留一点点原画的明暗，衣领和五官隐约看得见
    color = np.array([13, 14, 20], np.float32) + light[..., None] * np.array([26, 24, 30], np.float32)
    color += WARM * (soft * 0.95 + wide * 0.4)[..., None]
    # 下边淡出，不留一刀切的边
    fade = np.clip((SIDE - np.arange(SIDE)) / 70, 0, 1)[:, None]
    return Image.fromarray(np.dstack([np.clip(color, 0, 255), alpha * fade * 255]).astype('uint8'), 'RGBA')


def main():
    source, out = Path(sys.argv[1]), Path(sys.argv[2])
    for name, (origin, share) in PEOPLE.items():
        path = out / f'{name}.webp'
        shade(source / f'{origin}.png', share).save(path, quality=88, method=4)
        print(name, path.stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main()
