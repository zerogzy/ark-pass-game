"""入场画面的大标题：把“缘缘庄”“通行证”转成矢量轮廓，写进 public/_v024/minigames/pass/intro-title.js。

字体是思源黑体（Noto Sans SC，OFL 许可，见 fonts/OFL.txt）的可变字体，取最粗的一档，往右斜 8 度。
  pip install fonttools
  从 https://fonts.google.com/noto/specimen/Noto+Sans+SC 下载 NotoSansSC[wght].ttf，在仓库根目录运行：
  python design/icon/make-title.py NotoSansSC[wght].ttf
"""
import math
import sys
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

OUT = Path('public/_v024/minigames/pass/intro-title.js')
LEAN = math.tan(math.radians(8))


def outline(font, text, tight):
    """一行字的轮廓，左下角在原点，y 朝下，字高 1000；tight 是字距收紧多少。返回路径和总宽。"""
    glyphs, names = font.getGlyphSet(), font.getBestCmap()
    scale, at = 1000 / font['head'].unitsPerEm, 0
    pen = SVGPathPen(glyphs, lambda value: f'{value:.0f}')
    for letter in text:
        name = names[ord(letter)]
        glyphs[name].draw(TransformPen(pen, (scale, 0, LEAN * scale, -scale, at, 0)))
        at += font['hmtx'][name][0] * scale - tight
    return pen.getCommands(), round(at + tight)


def main():
    font = TTFont(sys.argv[1])
    instantiateVariableFont(font, {'wght': 900}, inplace=True)
    lines = ['// 入场画面大标题的矢量轮廓，由 design/icon/make-title.py 生成，不要手改。字高 1000，y 朝下，基线在 0。']
    for key, text, tight in (('BIG', '缘缘庄', 34), ('SMALL', '通行证', 0)):
        path, wide = outline(font, text, tight)
        lines.append(f"/** {text} */\nexport const {key} = {{ wide: {wide}, path: '{path}' }};")
    OUT.write_text('\n\n'.join(lines) + '\n', encoding='utf8', newline='\n')
    print(f'{OUT}：{OUT.stat().st_size} 字节')


if __name__ == '__main__':
    main()
