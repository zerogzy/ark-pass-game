"""从放大过的精一立绘上裁玩法用的人物图，存到 media/play/。换人或改构图时改 POSTERS 和 PAIR 再运行。

首页的在 media/play/home/，只裁露得出来的部分，按屏幕倍率各出一张，页面用 play-art.js 挑；远征大厅的海报是整张的 expedition.webp。
"""
from concurrent.futures import ThreadPoolExecutor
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

# 首页上露出的部分（左上右下，按上面裁完的图）和它在 home-play.css 里的高度
HOME = {
    'duel': {'phone': ((0, 0, 765, 866), 140), 'wide': ((0, 0, 1000, 600), 165)},
    'expedition': {'phone': ((0, 0, 840, 866), 140), 'wide': ((0, 0, 1100, 600), 165)},
    'modes': {'phone': ((196, 0, 1274, 1200), 196), 'wide': ((0, 0, 1360, 1091), 300)},
}
# 屏幕倍率（和 play-art.js 里的一致）: 压缩质量。倍率越高像素越小，压得多一点也看不出
SCALES = {'phone': {2: 84, 3: 80, 4: 58}, 'wide': {1.5: 84, 2: 80, 3: 58}}


def save(art, name, height, quality, method):
    width = round(art.width * height / art.height)
    art.resize((width, height), Image.LANCZOS).save(MEDIA / f'play/{name}.webp', quality=quality, method=method)


def figure(operator):
    return Image.open(MEDIA / f'card-hd/{operator}_1.webp').convert('RGBA')


def pair():
    both = Image.new('RGBA', PAIR_SIZE)
    for operator, left in PAIR:
        art = figure(operator)
        if operator == 'char_2014_nian':
            ImageDraw.Draw(art).polygon(WIPE, fill=(0, 0, 0, 0))
        both.alpha_composite(art.crop((-left, 90, PAIR_SIZE[0] - left, 90 + PAIR_SIZE[1])))
    return both


(MEDIA / 'play/home').mkdir(parents=True, exist_ok=True)
arts = {name: figure(operator).crop(box) for name, (operator, box) in POSTERS.items()}
arts['modes'] = pair()

jobs = [(arts['expedition'], 'expedition', HEIGHT, 88, 4)]
for name, screens in HOME.items():
    for screen, (box, height) in screens.items():
        part = arts[name].crop(box)
        jobs += [(part, f'home/{name}-{screen}-{scale}x', round(height * scale), quality, 6) for scale, quality in SCALES[screen].items()]
with ThreadPoolExecutor(3) as pool:
    list(pool.map(lambda job: save(*job), jobs))
