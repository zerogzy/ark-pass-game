"""把官方半身像对到我们的立绘上，再在半身像里找脸。make-bust.py 用它定裁切框，一般不用单独跑。

官方小队卡的半身像（180×360）和立绘是同一张画，构图也是官方调好的，对上以后就知道该裁立绘的哪一块。
坐标都按立绘宽 700 算；半身像里的坐标就是它自己的像素。
"""
import os
import urllib.parse
import urllib.request
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ART = Path('public/_v024/minigames/pass/media/card-art')
SOURCE = Path('.tools/bust-portrait')
CASCADE = Path('.tools/animeface.xml')
# 连不上时用环境变量 ARK_PORTRAIT_HOST 换成镜像的网址。
HOST = 'https://raw.githubusercontent.com/yuanyan3060/ArknightsGameResource/main/portrait'
SKIN = HOST.replace('/portrait', '/skin')
CASCADE_URL = 'https://raw.githubusercontent.com/nagadomi/lbpcascade_animeface/master/lbpcascade_animeface.xml'
WIDE = 700
LOOK = 0.75  # 对位时立绘缩到这么大，和半身像差不多大，特征最容易对上，也快
HEART = (91, 143)  # 半身像里脸通常在的位置
GROUND = (20, 38, 66)  # 垫在透明的地方


def download(url, target):
    """下载到 target，下过的不再下。写完再改名，断在半路不会留下坏文件。"""
    if target.exists():
        return
    target.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={'User-Agent': 'make-bust'})
    part = target.with_suffix('.part')
    part.write_bytes(urllib.request.urlopen(request, timeout=60).read())
    part.replace(target)


def fetch(key):
    """下载一张官方半身像。"""
    host = os.environ.get('ARK_PORTRAIT_HOST', HOST).rstrip('/')
    download(f'{host}/{urllib.parse.quote(key)}.png', SOURCE / f'{key}.png')


def whole(key):
    """官方的全身原图（RGBA），用来补立绘画布外面的部分。和 design/card3d-all/make-figure.py 共用下载目录。"""
    path = Path('.tools/card-source') / f'{key}.png'
    download(f'{SKIN}/{urllib.parse.quote(key)}b.png', path)
    return Image.open(path).convert('RGBA')


def gray(image):
    """RGBA 垫上底色后的灰度图。"""
    alpha = image[..., 3:] / 255
    flat = (image[..., :3] * alpha + np.array(GROUND) * (1 - alpha)).astype(np.uint8)
    return cv2.cvtColor(flat, cv2.COLOR_RGB2GRAY)


def place(portrait, art):
    """半身像在立绘上的缩放和平移 (scale, x, y)，对不上返回 None。

有几张官方把画转过角度，我们裁的时候不转，所以平移以脸所在的 HEART 为准算，保证脸的位置是对的。
    """
    sift = cv2.SIFT_create(3000)
    spots, looks = sift.detectAndCompute(gray(portrait), (portrait[..., 3] > 200).astype(np.uint8))
    seats, marks = sift.detectAndCompute(gray(art), None)
    if looks is None or marks is None or len(looks) < 2 or len(marks) < 2:
        return None
    pairs = cv2.BFMatcher().knnMatch(looks, marks, k=2)
    good = [one for one, other in pairs if one.distance < 0.78 * other.distance]
    if len(good) < 20:
        return None
    here = np.float32([spots[one.queryIdx].pt for one in good])
    there = np.float32([seats[one.trainIdx].pt for one in good]) / LOOK
    turn, inside = cv2.estimateAffinePartial2D(here, there, ransacReprojThreshold=2.5, maxIters=4000)
    if turn is None or inside.sum() < 20:
        return None
    scale = np.hypot(turn[0, 0], turn[1, 0])
    x, y = turn @ (*HEART, 1) - scale * np.array(HEART)
    return [round(float(value), 3) for value in (scale, x, y)]


def find_face(portrait):
    """半身像里脸的中心和宽度 [x, y, 宽]，找不到返回 None。脸总在上半截靠中间，别处的误报不算。"""
    big = cv2.equalizeHist(cv2.resize(gray(portrait), None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC))
    faces = cv2.CascadeClassifier(str(CASCADE)).detectMultiScale(big, 1.05, 3, minSize=(70, 70))
    spots = [[(x + w / 2) / 2, (y + h / 2) / 2, w / 2] for x, y, w, h in faces]
    spots = [one for one in spots if 45 < one[0] < 135 and 70 < one[1] < 200]
    if not spots:
        return None
    return [round(float(value), 1) for value in max(spots, key=lambda one: one[2])]


def locate(key):
    """一张半身像的对位和脸：{'place': [scale, x, y] 或 None, 'face': [x, y, 宽] 或 None}。"""
    cv2.setNumThreads(1)
    portrait = np.asarray(Image.open(SOURCE / f'{key}.png').convert('RGBA'))
    size = (round(WIDE * LOOK), round(WIDE * 2 * LOOK))
    art = np.asarray(Image.open(ART / f'{key}.webp').convert('RGBA').resize(size, Image.LANCZOS))
    return {'place': place(portrait, art), 'face': find_face(portrait)}
