"""裁出残响远征标题用的字体：思源黑体（Noto Sans SC，OFL 许可）取 800 粗细，只留标题会用到的字。

牌名、际遇名、敌人名、阶段台词从 app/expedition/content/ 里收集，页面上的大标题写在 TITLES。
改了这些名字以后重跑一次：python design/play/make-font.py，需要 fonttools 和 brotli。
"""
import re
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
SOURCE = Path('C:/Windows/Fonts/NotoSansSC-VF.ttf')
TARGET = ROOT / 'public/_v024/minigames/pass/fonts/expedition-sc.woff2'
CONTENT = ROOT / 'app/expedition/content'
WEIGHT = 800
TITLES = '残响远征第一二三层首领完成止步于此提前收队作战胜利强敌退散倒下行商休整客串售出＋·，。：！？“”'


def wanted():
    """标题里会出现的全部字。"""
    chars = set(TITLES)
    for path in CONTENT.glob('*.js'):
        text = path.read_text(encoding='utf-8')
        for found in re.findall(r"(?:name|line): '([^']*)'", text):
            chars |= set(found)
    names = re.findall(r"name: '([^']*)'", (ROOT / 'public/_v024/minigames/pass/expedition/js/art.js').read_text(encoding='utf-8'))
    return chars | set(''.join(names))


def main():
    font = TTFont(SOURCE)
    options = subset.Options(flavor='woff2', layout_features=['kern'], hinting=False, desubroutinize=True)
    cutter = subset.Subsetter(options)
    cutter.populate(text=''.join(sorted(wanted())))
    cutter.subset(font)
    # 先裁再定粗细，整套字体定粗细要一分多钟。
    font = instancer.instantiateVariableFont(font, {'wght': WEIGHT})
    font.flavor = 'woff2'
    font.save(TARGET)
    print(f'{TARGET.name} {len(font.getGlyphOrder())} 个字形，{TARGET.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
