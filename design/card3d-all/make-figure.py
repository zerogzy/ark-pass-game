"""用官方的全身立绘换掉从卡面里抠的精一立绘，人物从头到脚都有，画面才能一直铺到卡底。

成品卡面的下面两成是文字栏，make-cutout.py 只抠得到膝盖上下。官方的立绘是透明底、全身的，和卡面上的人物是同一张，
只是缩放和位置不同：按特征点对到卡面上，算出缩放和平移，再照着摆好。对完误差在半个像素以内。
一般不用单独跑，make-cards.py 会按顺序调用，排在 make-cutout.py 之后、make-depth.py 之前。
  pip install -r design/card3d-all/requirements.txt
  在仓库根目录运行：python design/card3d-all/make-figure.py [干员 id:阶段 …]，不给就把精一全部重做

原图下载到 .tools/card-source/，下过的不再下。官方没有或者对不上的，保留 make-cutout.py 抠的那张。
精二本来就画到卡底，只有立绘不是 1:2 的才需要用它对一遍。换了立绘要重做深度图，并把 app/catalog.js 的 ART_VERSION 加 1。
"""
import io
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

MEDIA = Path('public/_v024/minigames/pass/media')
SOURCE = Path('.tools/card-source')
# 游戏里的干员立绘。连不上时用环境变量 ARK_ART_HOST 换成镜像的网址。
HOST = 'https://raw.githubusercontent.com/yuanyan3060/ArknightsGameResource/main/skin'
WIDE, TALL = 700, 1400
SEEN = 1050  # 卡面上从这一行往下渐渐变成文字栏，不拿来对位置
GROUND = (20, 38, 66)  # 精一卡面底色的大概颜色，垫在透明的地方


def fetch(name, stage):
    """官方立绘的本地路径，没有就下载；官方也没有时返回 None。"""
    target = SOURCE / f'{name}_{stage}.png'
    if target.exists():
        return target
    host = os.environ.get('ARK_ART_HOST', HOST).rstrip('/')
    for kind in (f'{name}_{stage}b.png', f'{name}_{stage}.png'):
        for _ in range(3):
            try:
                request = urllib.request.Request(f'{host}/{urllib.parse.quote(kind)}', headers={'User-Agent': 'make-cards'})
                data = urllib.request.urlopen(request, timeout=60).read()
                Image.open(io.BytesIO(data)).verify()
                target.write_bytes(data)
                return target
            except urllib.error.HTTPError as error:
                if error.code == 404:
                    break
            except (OSError, urllib.error.URLError):
                pass
    return None


def place(image, face):
    """image（RGBA）在卡面 face 上的缩放和平移 (scale, x, y)，对不上返回 None。"""
    alpha = image[..., 3:] / 255
    flat = (image[..., :3] * alpha + np.array(GROUND) * (1 - alpha)).astype(np.uint8)
    sift = cv2.SIFT_create(6000)
    spots, looks = sift.detectAndCompute(cv2.cvtColor(flat, cv2.COLOR_RGB2GRAY), (image[..., 3] > 100).astype(np.uint8))
    seats, marks = sift.detectAndCompute(cv2.cvtColor(face[:SEEN], cv2.COLOR_RGB2GRAY), None)
    pairs = cv2.FlannBasedMatcher({'algorithm': 1, 'trees': 5}, {'checks': 64}).knnMatch(looks, marks, k=2)
    good = [one for one, other in pairs if one.distance < 0.75 * other.distance]
    if len(good) < 40:
        return None
    here = np.float32([spots[one.queryIdx].pt for one in good]) + 0.5
    there = np.float32([seats[one.trainIdx].pt for one in good]) + 0.5
    turn, inside = cv2.estimateAffinePartial2D(here, there, ransacReprojThreshold=1.5, maxIters=5000, confidence=0.999)
    if turn is None or inside.sum() < 40 or abs(np.degrees(np.arctan2(turn[1, 0], turn[0, 0]))) > 0.15:
        return None
    # 卡面上只缩放和平移过，不转：用对得上的点再按最小二乘算一次。
    here, there = here[inside[:, 0] > 0], there[inside[:, 0] > 0]
    middle, center = here.mean(0), there.mean(0)
    scale = ((here - middle) * (there - center)).sum() / ((here - middle) ** 2).sum()
    shift = center - scale * middle
    if np.median(np.linalg.norm(here * scale + shift - there, axis=1)) > 0.8:
        return None
    return float(scale), float(shift[0]), float(shift[1])


def lay(image, scale, x, y):
    """按缩放和平移摆到卡面大小的透明画布上。先乘上透明度再缩放，边上才不会带进底色。"""
    layer = image.astype(np.float32) / 255
    layer[..., :3] *= layer[..., 3:]
    if scale < 1:
        high, wide = layer.shape[:2]
        size = (round(wide * scale), round(high * scale))
        layer = cv2.resize(layer, size, interpolation=cv2.INTER_AREA)
        across, down = scale * wide / size[0], scale * high / size[1]
    else:
        across = down = scale
    # 像素中心在半格上，warpAffine 的坐标从像素中心算起。
    move = np.float32([[across, 0, x + (across - 1) / 2], [0, down, y + (down - 1) / 2]])
    page = cv2.warpAffine(layer, move, (WIDE, TALL), flags=cv2.INTER_CUBIC, borderValue=(0, 0, 0, 0)).clip(0, 1)
    page[..., :3] = np.minimum(1, page[..., :3] / np.maximum(page[..., 3:], 1 / 255))
    return Image.fromarray((page * 255).round().astype(np.uint8), 'RGBA')


def main():
    os.environ.setdefault('OPENCV_LOG_LEVEL', 'ERROR')
    cv2.setNumThreads(2)
    SOURCE.mkdir(parents=True, exist_ok=True)
    assets = json.loads(Path('data/card-assets.json').read_text('utf8'))
    wanted = sys.argv[1:] or [key for key in assets if key.endswith(':1')]
    with ThreadPoolExecutor(12) as pool:
        found = dict(zip(wanted, pool.map(lambda key: fetch(*key.split(':')), wanted)))

    def make(key):
        if not found[key]:
            return f'{key} 官方没有立绘'
        image = np.asarray(Image.open(found[key]).convert('RGBA'))
        spot = place(image, np.asarray(Image.open(MEDIA / 'card-faces' / Path(assets[key]['face']).name).convert('RGB')))
        if not spot:
            return f'{key} 和卡面对不上'
        lay(image, *spot).save(MEDIA / 'card-art' / f"{key.replace(':', '_')}.webp", quality=90, method=4)
        return None

    with ThreadPoolExecutor(5) as pool:
        left = [problem for problem in pool.map(make, wanted) if problem]
    print('\n'.join([*left, f'{len(wanted) - len(left)} 张换成了官方全身立绘，{len(left)} 张保留原来的']))


if __name__ == '__main__':
    main()
