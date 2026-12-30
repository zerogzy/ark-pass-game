"""
收藏品、分队、芯片图标：裁到内容、统一大小、转成透明底 webp。
用法：python design/icons/bake.py 藏品图目录 分队图目录 立绘目录 小人定格目录 模型图目录 输出目录 [只做这几件收藏品，逗号隔开]
输出目录是 media/expedition。对照表在 icons.json，mask.json 是要抠图的几件；芯片是 chips.py 画的。
model/ 开头的官方没有，是 design/props 渲染的；touch 是在官方图上改色、加划痕。
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

from chips import GLYPHS, chip
from touch import touch

SIDE = 192
MASKS = json.loads(Path(__file__).with_name('mask.json').read_text(encoding='utf8'))


def fit(picture, room):
    """裁掉空边再放进方框。小图不放大，免得发虚。"""
    solid = picture.getchannel('A').point(lambda value: 255 if value > 24 else 0)
    picture = picture.crop(solid.getbbox())
    scale = min(room / max(picture.size), 1.3)
    size = [max(1, round(side * scale)) for side in picture.size]
    picture = picture.resize(size, Image.LANCZOS)
    board = Image.new('RGBA', (SIDE, SIDE))
    board.paste(picture, ((SIDE - size[0]) // 2, (SIDE - size[1]) // 2))
    return board


def relic(path):
    picture = Image.open(path).convert('RGBA')
    data = np.asarray(picture).astype(float)
    # 官方图偏暗，放在深色卡面上要提一点亮度
    data[..., :3] = 255 * (data[..., :3] / 255) ** 0.82
    return fit(Image.fromarray(data.astype('uint8'), 'RGBA'), SIDE - 10)


def model(path):
    """渲染图比官方图亮而平：加一点对比，下半边压暗。"""
    data = np.asarray(Image.open(path).convert('RGBA')).astype(float)
    color = data[..., :3] / 255
    grey = color.mean(axis=2, keepdims=True)
    color = grey + (color - grey) * 0.92
    color = color ** 1.18 * np.linspace(1.08, 0.82, color.shape[0])[:, None, None]
    data[..., :3] = np.clip(color, 0, 1) * 255
    return fit(Image.fromarray(data.astype('uint8'), 'RGBA'), SIDE - 10)


def cutout(rule, folders):
    """按轮廓从立绘或小人定格里抠出一件东西。轮廓是百分比；trim 表示先裁掉四周空边再量。"""
    kind, name = rule['from'].split('/')
    art = Image.open(folders[kind] / name).convert('RGBA')
    if rule.get('trim'):
        art = art.crop(art.getbbox())
    shape = Image.new('L', art.size)
    points = [(x * art.width / 100, y * art.height / 100) for x, y in rule['outline']]
    ImageDraw.Draw(shape).polygon(points, fill=255)
    shape = shape.filter(ImageFilter.GaussianBlur(1))
    art.putalpha(ImageChops.darker(shape, art.getchannel('A')))
    return fit(art, SIDE - 10)


def band(path):
    """各期分队图案颜色、做旧程度不同：只取亮的部分当形状，统一成银白加冷光。"""
    data = np.asarray(Image.open(path).convert('RGBA')).astype(float) / 255
    light = data[..., :3].max(axis=2) * data[..., 3]
    peak = np.percentile(light[light > 0.2], 80)
    shape = np.clip((light / peak - 0.42) / 0.3, 0, 1)
    fall = np.linspace(1, 0.78, shape.shape[0])[:, None, None]
    body = np.array([238, 244, 255]) * fall * np.ones((*shape.shape, 1))
    icon = fit(Image.fromarray(np.dstack([body, shape * 255]).astype('uint8'), 'RGBA'), SIDE - 34)
    glow = Image.new('RGBA', icon.size, (110, 176, 255, 0))
    glow.putalpha(icon.getchannel('A').filter(ImageFilter.GaussianBlur(7)).point(lambda value: int(value * 0.6)))
    return Image.alpha_composite(glow, icon)


def main():
    items, bands, arts, poses, models, out = map(Path, sys.argv[1:7])
    folders = {'art': arts, 'pose': poses}
    table = json.loads(Path(__file__).with_name('icons.json').read_text(encoding='utf8'))
    if len(sys.argv) > 7:
        # 只补几件时不动别的图
        table = {'relics': {name: table['relics'][name] for name in sys.argv[7].split(',')}, 'bands': {}, 'touch': table['touch']}
    jobs = {'relics': {}, 'bands': {}, 'chips': {}}
    for name, source in table['relics'].items():
        rule = MASKS.get(source)
        if source.startswith('model/'):
            icon = model(models / f'{source[6:]}.png')
        else:
            icon = cutout(rule, folders) if rule else relic(items / f'{source}.png')
        jobs['relics'][name] = touch(icon, table['touch'][name]) if name in table['touch'] else icon
    for name, source in table['bands'].items():
        jobs['bands'][name] = band(next(bands.glob(f'*{source}.png')))
    for name in GLYPHS if len(sys.argv) <= 7 else []:
        jobs['chips'][name] = chip(name).resize((SIDE, SIDE), Image.LANCZOS)
    for kind, icons in jobs.items():
        folder = out / kind
        folder.mkdir(parents=True, exist_ok=True)
        for stale in folder.glob('*.webp'):
            if len(sys.argv) <= 7 and stale.stem not in icons:
                stale.unlink()
        for name, icon in icons.items():
            icon.save(folder / f'{name}.webp', quality=86, method=6)
        print(kind, len(icons), '个', sum(f.stat().st_size for f in folder.glob('*.webp')) // 1024, 'KB')


if __name__ == '__main__':
    main()
