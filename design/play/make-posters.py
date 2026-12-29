"""从放大过的精一立绘上裁玩法海报用的半身图，存到 media/play/。换人或改构图时改 POSTERS 再运行。"""
from pathlib import Path

from PIL import Image

MEDIA = Path(__file__).resolve().parents[2] / 'public/_v024/minigames/pass/media'

# 首页入口用玩法同名的两张，轮播用 -slide 的两张，免得同一个人上下出现两次。
# 文件名: (干员 id, 裁切框 左上右下)，坐标按 card-hd 的 1400×2800
POSTERS = {
    'duel': ('char_003_kalts', (240, 90, 1240, 1290)),
    'expedition': ('char_113_cqbw', (200, 90, 1300, 1290)),
    'duel-slide': ('char_010_chen', (260, 90, 1360, 1290)),
    'expedition-slide': ('char_4087_ines', (180, 90, 1280, 1290)),
}
HEIGHT = 960

(MEDIA / 'play').mkdir(exist_ok=True)
for name, (operator, box) in POSTERS.items():
    art = Image.open(MEDIA / f'card-hd/{operator}_1.webp').convert('RGBA').crop(box)
    width = round(art.width * HEIGHT / art.height)
    art.resize((width, HEIGHT), Image.LANCZOS).save(MEDIA / f'play/{name}.webp', quality=88, method=6)
