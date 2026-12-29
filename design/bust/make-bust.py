"""给全体干员做半身像，写到 media/bust/<干员id>_<阶段>.webp，384×512。对弈的棋子和远征的手牌都用它。

精一是透明底；精二铺满，背景镂空的地方垫成品卡的深蓝底。画面从放大两倍的高清立绘（media/card-hd）上直接裁，不经过小图。
裁哪一块：先用 align.py 把官方小队卡的半身像对到立绘上，再按脸的位置和大小把所有人调到差不多。
  python -m venv .tools/bust-venv
  .tools/bust-venv/Scripts/python -m pip install -r design/bust/requirements.txt
  在仓库根目录运行：.tools/bust-venv/Scripts/python design/bust/make-bust.py [干员id_阶段 …]
不给名字就只补缺的；给了名字就重做那几张。--sheet <目录> 另外拼出带名字的总览图。

对位结果记在 spots.json，有记录的不再下载、不再对位。看着不对的在 fixes.json 里改：
face 改脸的 [x, y, 宽]（半身像 180×360 里的像素），box 直接给裁切框 [左, 上, 宽]（按立绘宽 700 算）；
above 是官方全身原图在立绘上的 [缩放, x, y]，立绘把耳朵切在画布外的，用原图补上那一截。
"""
import argparse
import io
import json
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

from align import CASCADE, CASCADE_URL, WIDE, download, fetch, locate, whole

HERE = Path(__file__).parent
MEDIA = Path('public/_v024/minigames/pass/media')
SPOTS = HERE / 'spots.json'
GROUND = Path('design/card3d-all/e1-ground.png')
FIXES = HERE / 'fixes.json'
SIZE = (384, 512)
RATIO = SIZE[1] / SIZE[0]
FACE = 0.52  # 脸占画面宽的比例
SPAN = (198, 230)  # 裁切框最窄、最宽是多少（半身像里的像素），脸认得偏大偏小时兜住
EYE = 0.43  # 脸的中心在画面高的什么位置
CROWN = 6  # 裁切框的上沿不低于半身像的这一行，耳朵和角才不会被切
USUAL_FACE = [91, 143, 110]  # 找不到脸时用的位置，是全体的中位数
QUALITY = range(80, 65, -4)  # 从高往低试，第一个不超过 HEAVY 的就用它
HEAVY = 45 * 1024  # 单张最多多少字节
WORKERS = 10
PAGE = 96  # 总览图每页多少张


def roster():
    """要做的全部半身像 {干员id_阶段: 名字}，按目录的顺序。"""
    issues = json.loads(Path('data/catalog.json').read_text('utf8'))
    return {f"{one['id']}_{stage}": one['name']
            for issue in issues for one in issue['operators'] for stage in range(1, one['editions'] + 1)}


def read(path):
    """读 JSON，没有就当空的。"""
    return json.loads(path.read_text('utf8')) if path.exists() else {}


def survey(keys, spots):
    """把还没对过位的对好，记进 spots.json。"""
    missing = [key for key in keys if key not in spots]
    if not missing:
        return
    download(CASCADE_URL, CASCADE)
    with ThreadPoolExecutor(12) as pool:
        list(pool.map(fetch, missing))
    with ProcessPoolExecutor(WORKERS) as pool:
        spots.update(zip(missing, pool.map(locate, missing, chunksize=4)))
    lines = ',\n'.join(f'{json.dumps(key)}: {json.dumps(spots[key])}' for key in sorted(spots))
    SPOTS.write_text(f'{{\n{lines}\n}}\n', 'utf8')


def frame(key, spot, fix):
    """裁切框 (左, 上, 宽)，按立绘宽 700 算。对不上又没有手动给框的返回 None。"""
    if 'box' in fix:
        left, top, wide = fix['box']
    elif spot['place']:
        scale, x, y = spot['place']
        across, down, width = fix.get('face') or spot['face'] or USUAL_FACE
        span = min(SPAN[1], max(SPAN[0], width / FACE))
        rise = min(down - EYE * span * RATIO, CROWN)
        left, top, wide = x + (across - span / 2) * scale, y + rise * scale, span * scale
    else:
        return None
    wide = min(wide, WIDE)
    left = min(max(left, 0), WIDE - wide)
    # 精二的背景要铺满，不能伸到画外；精一头顶是透明的，伸出去也看不出来。
    if key.endswith('_2'):
        top = max(top, 0)
    return left, top, wide


def ground():
    """精二的底：成品卡面的深蓝底，取上面一截再模糊掉纹理。多数精二立绘的背景是镂空的，要垫上它才铺得满。"""
    page = Image.open(GROUND).convert('RGB')
    page = page.crop((0, 0, page.width, round(page.width * RATIO))).resize(SIZE, Image.LANCZOS)
    return page.filter(ImageFilter.GaussianBlur(16)).convert('RGBA')


def extend(bust, key, box, above):
    """把官方原图垫在裁好的半身像下面，只有立绘画布以外的地方才露得出来。"""
    left, top, wide = box
    scale, x, y = above
    ratio = SIZE[0] / wide
    art = whole(key).convert('RGBa')
    # transform 要的是反过来的对应：成品上的一点落在原图的哪里。
    step = 1 / (ratio * scale)
    move = (step, 0, (left - x) / scale, 0, step, (top - y) / scale)
    under = art.transform(SIZE, Image.AFFINE, move, Image.BICUBIC).convert('RGBA')
    edge = round(-top * ratio) + 2  # 多伸两行，盖住接缝处半透明的边
    under.paste((0, 0, 0, 0), (0, edge, *SIZE))
    return Image.alpha_composite(under, bust)


def cut(key, box, above=None):
    """按裁切框从高清立绘上裁一张存好。先乘上透明度再缩小，边上才不会发白发黑。"""
    art = Image.open(MEDIA / 'card-hd' / f'{key}.webp').convert('RGBA')
    unit = art.width / WIDE
    left, top, wide = (value * unit for value in box)
    outer = tuple(round(value) for value in (left, top, left + wide, top + wide * RATIO))
    bust = art.crop(outer).convert('RGBa').resize(SIZE, Image.LANCZOS).convert('RGBA')
    if above:
        bust = extend(bust, key, box, above)
    if key.endswith('_2'):
        bust = Image.alpha_composite(ground(), bust).convert('RGB')
    for quality in QUALITY:
        data = io.BytesIO()
        # method 不用 6：体积只小几个百分点，时间要多几十倍。
        bust.save(data, 'WEBP', quality=quality, method=4)
        if data.tell() <= HEAVY:
            break
    # 写完再改名，断在半路不会留下坏图，重跑时才补得上。
    part = MEDIA / 'bust' / f'{key}.part'
    part.write_bytes(data.getvalue())
    part.replace(part.with_suffix('.webp'))


def sheet(names, path):
    """把一页成品拼成带名字的总览图，给人逐张检查用。"""
    font = ImageFont.truetype('msyh.ttc', 15)
    board = Image.new('RGB', (16 * 150, 6 * 224), (84, 128, 110))
    pen = ImageDraw.Draw(board)
    for place, (key, name) in enumerate(names):
        x, y = place % 16 * 150, place // 16 * 224
        bust = Image.open(MEDIA / 'bust' / f'{key}.webp').convert('RGBA').resize((147, 196), Image.LANCZOS)
        board.paste(bust, (x, y), bust)
        pen.text((x + 2, y + 199), f"{name} {key.split('_')[1]}_{key[-1]}", 'white', font)
    board.save(path, compress_level=1)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('keys', nargs='*')
    parser.add_argument('--sheet', type=Path)
    options = parser.parse_args()
    names, fixes, spots = roster(), read(FIXES), read(SPOTS)
    (MEDIA / 'bust').mkdir(exist_ok=True)
    keys = options.keys or [key for key in names if not (MEDIA / 'bust' / f'{key}.webp').exists()]
    survey(keys, spots)
    boxes = {key: frame(key, spots[key], fixes.get(key, {})) for key in keys}
    ready = [key for key in keys if boxes[key]]
    above = [fixes.get(key, {}).get('above') for key in ready]
    with ProcessPoolExecutor(WORKERS) as pool:
        list(pool.map(cut, ready, [boxes[key] for key in ready], above, chunksize=4))
    print('\n'.join([*(f'{key} 对不上，要在 fixes.json 里给 box' for key in keys if not boxes[key]), f'做好 {len(ready)} 张']))
    if options.sheet:
        options.sheet.mkdir(parents=True, exist_ok=True)
        pages = [list(names.items())[start:start + PAGE] for start in range(0, len(names), PAGE)]
        paths = [options.sheet / f'bust-{number}.png' for number in range(1, len(pages) + 1)]
        with ProcessPoolExecutor(WORKERS) as pool:
            list(pool.map(sheet, pages, paths))


if __name__ == '__main__':
    main()
