"""把渲染好的 PNG 拼成一张检查图。用法：python design/props/sheet.py PNG目录 输出.jpg"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

SIDE = 190
WIDE = 10
files = sorted(Path(sys.argv[1]).glob('*.png'))
board = Image.new('RGB', (WIDE * SIDE, -(-len(files) // WIDE) * (SIDE + 14)), (30, 36, 48))
pen = ImageDraw.Draw(board)
for index, path in enumerate(files):
    left, top = index % WIDE * SIDE, index // WIDE * (SIDE + 14)
    picture = Image.open(path).convert('RGBA').resize((SIDE - 6, SIDE - 6), Image.LANCZOS)
    pen.text((left + 3, top), path.stem, fill='white')
    board.paste(picture, (left + 3, top + 13), picture)
board.save(sys.argv[2], quality=90)
