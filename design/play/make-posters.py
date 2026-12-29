"""从放大过的精一立绘上裁玩法用的人物图，存到 media/play/。换人或改构图时改 POSTERS 和 PAIR 再运行。"""
from pathlib import Path

from PIL import Image, ImageDraw

MEDIA = Path(__file__).resolve().parents[2] / 'public/_v024/minigames/pass/media'

# 首页入口和玩法海报。文件名: (干员 id, 裁切框 左上右下)，坐标按 card-hd 的 1400×2800
POSTERS = {
    'duel': ('char_003_kalts', (240, 90, 1240, 1290)),
    'expedition': ('char_113_cqbw', (200, 90, 1300, 1290)),
}
# 轮播里同框的两个人，和入口的两位不重复。(干员 id, 在画面里往右挪多少)，后写的站在前面
PAIR = [('char_263_skadi', 320), ('char_2014_nian', -100)]
PAIR_SIZE = (1360, 1200)
# 年身后的武器会挡住旁边人的脸，擦掉这一块（她自己立绘上的坐标）
WIPE = [(850, 0), (1400, 0), (1400, 1290), (990, 1290), (930, 860), (850, 660)]
HEIGHT = 960


def save(art, name):
    width = round(art.width * HEIGHT / art.height)
    art.resize((width, HEIGHT), Image.LANCZOS).save(MEDIA / f'play/{name}.webp', quality=88, method=4)


def figure(operator):
    return Image.open(MEDIA / f'card-hd/{operator}_1.webp').convert('RGBA')


(MEDIA / 'play').mkdir(exist_ok=True)
for name, (operator, box) in POSTERS.items():
    save(figure(operator).crop(box), name)

pair = Image.new('RGBA', PAIR_SIZE)
for operator, left in PAIR:
    art = figure(operator)
    if operator == 'char_2014_nian':
        ImageDraw.Draw(art).polygon(WIPE, fill=(0, 0, 0, 0))
    pair.alpha_composite(art.crop((-left, 90, PAIR_SIZE[0] - left, 90 + PAIR_SIZE[1])))
save(pair, 'modes')
