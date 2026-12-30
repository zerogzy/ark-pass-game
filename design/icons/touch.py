"""在官方藏品图上的小改动：换颜色，或添几笔划痕、红圈。坐标按 192 见方的成图写。"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

TINTS = {'red': (1.7, 0.32, 0.3), 'black': (0.52, 0.52, 0.62), 'yellow': (1.15, 0.92, 0.25)}
STROKES = {
    'slash': [((62, 52), (132, 146), (196, 20, 28), 7), ((128, 48), (70, 142), (196, 20, 28), 7)],
    'scratch': [((52, 60), (142, 118), (236, 240, 246), 3), ((60, 58), (132, 108), (236, 240, 246), 1)],
}


def tint(icon, scale):
    data = np.asarray(icon).astype(float)
    grey = data[..., :3].mean(axis=2, keepdims=True)
    data[..., :3] = np.clip(grey * np.array(scale), 0, 255)
    return Image.fromarray(data.astype('uint8'), 'RGBA')


def touch(icon, kind):
    if kind in TINTS:
        return tint(icon, TINTS[kind])
    layer = Image.new('RGBA', (icon.width * 4, icon.height * 4))
    pen = ImageDraw.Draw(layer)
    for start, end, color, wide in STROKES.get(kind, []):
        pen.line([(x * 4, y * 4) for x, y in (start, end)], fill=(*color, 240), width=wide * 4)
    if kind == 'circle':
        pen.ellipse([340, 330, 500, 450], outline=(206, 24, 30, 240), width=18)
    layer = layer.filter(ImageFilter.GaussianBlur(2)).resize(icon.size, Image.LANCZOS)
    # 只画在东西上，不画到空白处
    alpha = np.minimum(np.asarray(layer.getchannel('A')), np.asarray(icon.getchannel('A')))
    layer.putalpha(Image.fromarray(alpha))
    return Image.alpha_composite(icon, layer)
