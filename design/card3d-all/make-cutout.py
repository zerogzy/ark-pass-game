"""精一卡面共用一张底图。把人物从成品卡面里抠出来，做成没印字、带透明的立绘；顺便给精一、精二的卡面做缩略图。

3D 检视要把人物和底分开才能前后错开（box-art.js 的 passLayers），而精一只有成品卡面，没有单独的立绘。
人物和底的差别够大时直接相减；衣服和底一样深的地方，靠 anime-seg（Apache-2.0）认出人物来补实。都是离线用，运行时不需要。
卡面下面两成是文字栏，抠出来的人没有腿脚；随后 make-figure.py 会用官方的全身立绘换掉它，官方没有的才留着用。
一般不用单独跑，make-cards.py 会按顺序调用。
  pip install -r design/card3d-all/requirements.txt
  模型：https://huggingface.co/skytnt/anime-seg 的 isnetis.onnx
  在仓库根目录运行：python design/card3d-all/make-cutout.py isnetis.onnx 临时目录 [第几份/共几份 | --only-new]
给了份数就只认人物，结果存进临时目录，可以几份同时跑；都跑完再不带份数运行一次，认过的不会重做。
推算出来的底图存成 e1-ground.png；加上 --only-new 就直接用它，只补还没有立绘或缩略图的卡，已有的不动。

输入 media/card-faces/，输出 media/card-art/<干员>_1.webp 和 media/thumbs/<干员>_<阶段>.jpg。
换了卡面要重新生成，再跑 make-depth.py，并把 app/catalog.js 的 ART_VERSION 加 1。
"""
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort
from PIL import Image

MEDIA = Path('public/_v024/minigames/pass/media')
WIDE, TALL = 700, 1400
# 印在画面上的字和边框，抠图时要去掉：左上小字、右上期号、左侧竖字、品质标。(左, 上, 右, 下)
TYPE = [(32, 32, 160, 52), (518, 32, 668, 52), (17, 306, 46, 562), (570, 68, 670, 120)]
EDGE = 24  # 边框和它旁边的压缩噪点占的宽度
GROUND = Path('design/card3d-all/e1-ground.png')  # 推算好的底图，透明通道记着哪里可信
PANEL = (1057, 1104)  # 底部文字栏从这里开始压暗，到这里完全盖住


def cards():
    """精一和精二的卡。大隐藏由 make-stars.py 管，缩略图也在那里做。"""
    assets = json.loads(Path('data/card-assets.json').read_text('utf8'))
    return [(*key.split(':'), MEDIA / 'card-faces' / Path(asset['face']).name) for key, asset in assets.items() if key[-1] in '12']


def read(path):
    return np.asarray(Image.open(path).convert('RGB'))


def picture(path):
    """精二卡面 path 的整幅画面，从头到卡底都没有字（取自立绘）。立绘不是 1:2 的和卡面对不上，只有卡面上文字栏以上的一段。"""
    name = next(name for name, stage, face in cards() if face == path)
    art = Image.open(MEDIA / f'card-art/{name}_2.webp').convert('RGB')
    return np.asarray(art.resize((WIDE, TALL), Image.LANCZOS)) if abs(art.width / art.height - 0.5) < 0.01 else read(path)[:PANEL[1]]


def find_people(model, faces, folder, look=lambda path: read(path)[:PANEL[1]]):
    """认出每张卡面里的人物，存成灰度图。look 取要认的画面：不给就是卡面上文字栏以上的一段，给 picture 就从头认到卡底。"""
    folder.mkdir(parents=True, exist_ok=True)
    options = ort.SessionOptions()
    options.intra_op_num_threads = 4
    session, size = None, 1024
    for path in faces:
        target = folder / f'{path.stem}.png'
        if target.exists():
            continue
        session = session or ort.InferenceSession(model, options)
        image = look(path)
        high = len(image)
        across = round(WIDE * size / high)
        left = (size - across) // 2
        page = np.zeros((size, size, 3), np.float32)
        page[:, left:left + across] = cv2.resize(image.astype(np.float32) / 255, (across, size), interpolation=cv2.INTER_AREA)
        mask = session.run(None, {'img': page.transpose(2, 0, 1)[None]})[0][0, 0][:, left:left + across]
        Image.fromarray((np.clip(cv2.resize(mask, (WIDE, high)), 0, 1) * 255).astype(np.uint8)).save(target)


def person(folder, path):
    mask = np.asarray(Image.open(folder / f'{path.stem}.png')).astype(np.float32) / 255
    return np.pad(mask, ((0, TALL - len(mask)), (0, 0)))


def ground(faces, folder):
    """共用的底：每个像素取没有人物的那些卡面里最常见的颜色；个个都有人物的地方用四周补平。返回底图和哪里可信。"""
    with ThreadPoolExecutor(8) as pool:
        stack = np.stack(list(pool.map(read, faces)))
        busy = np.stack(list(pool.map(lambda path: cv2.dilate(person(folder, path), np.ones((15, 15), np.uint8)) > 0.05, faces)))

    def strip(top):
        part = stack[:, top:top + 50]
        flat = (part.astype(np.uint16).sum(3) // 6).astype(np.int64).reshape(len(part), -1)
        free = ~busy[:, top:top + 50].reshape(len(part), -1)
        pixels = np.arange(flat.shape[1])
        count = np.zeros((flat.shape[1], 130), np.uint16)
        for level, open_ in zip(flat, free):
            count[pixels, level + 1] += open_
        dense = count[:, 1:-1] + count[:, :-2] + count[:, 2:]
        near = (np.abs(flat - dense.argmax(1)) <= 1) & free
        total = (part.reshape(len(part), -1, 3) * near[..., None]).sum(0) / np.maximum(near.sum(0), 1)[:, None]
        return total.reshape(-1, WIDE, 3), dense.max(1).reshape(-1, WIDE)

    with ThreadPoolExecutor(6) as pool:
        parts = list(pool.map(strip, range(0, TALL, 50)))
    base = np.concatenate([part[0] for part in parts]).astype(np.float32)
    trust = np.concatenate([part[1] for part in parts]) >= 6
    weight, known = trust.astype(np.float32), trust.copy()
    for size in (3, 7, 15, 31, 61, 121):
        around = cv2.GaussianBlur(weight, (0, 0), size)
        mean = cv2.GaussianBlur(base * weight[..., None], (0, 0), size) / np.maximum(around, 1e-6)[..., None]
        ready = ~known & (around > 0.05)
        base[ready] = mean[ready]
        known |= ready
    return base, trust


def spots():
    """有字的地方。"""
    mask = np.zeros((TALL, WIDE), np.uint8)
    for left, top, right, bottom in TYPE:
        mask[top:bottom, left:right] = 255
    return mask


def cutout(face, body, base, trust):
    image = face.astype(np.float32)
    off = np.abs(cv2.GaussianBlur(image, (0, 0), 0.8) - cv2.GaussianBlur(base, (0, 0), 0.8)).max(2)
    # 和底一样的地方是透明的；底是推算出来的地方，只信模型认的人物。
    near = cv2.dilate((body > 0.3).astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
    # 卡面右边缘的渐变有深浅两种，差几个色阶，那一条放宽一点。
    off -= np.clip((np.arange(WIDE) - 630) / 40, 0, 1) * 9
    unsure = ~trust & ~near
    off[unsure] = 0
    # 有字的地方笔画边缘总有一点差别，先滤掉细线再判断，不然会留下淡淡的字影。
    typed = spots() > 0
    off[typed] = np.maximum(cv2.medianBlur(off.clip(0, 255).astype(np.uint8), 11).astype(np.float32) - 8, 0)[typed]
    alpha = np.clip((off - 5) / 11, 0, 1)
    solid = cv2.morphologyEx((off > 9).astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    # 只留成片的，零星的压缩噪点去掉。
    count, label, stats, _ = cv2.connectedComponentsWithStats(solid)
    keep = np.isin(label, [n for n in range(1, count) if stats[n, cv2.CC_STAT_AREA] > 60])
    alpha *= cv2.dilate(keep.astype(np.uint8), np.ones((5, 5), np.uint8))
    # 人物身上和底色相近的深色块会被当成透明，四面围住的小洞补实；没把握的地方只要被围住，多大都补。
    count, label, stats, _ = cv2.connectedComponentsWithStats(1 - keep.astype(np.uint8), connectivity=4)
    holes = np.isin(label, [n for n in range(1, count) if stats[n, cv2.CC_STAT_AREA] < 900 or unsure[label == n].mean() > 0.4]).astype(np.float32)
    alpha = np.maximum(alpha, np.maximum(cv2.GaussianBlur(holes, (0, 0), 0.8) * holes, np.clip(body * 1.25 - 0.2, 0, 1)))
    seam = cv2.dilate(unsure.astype(np.uint8), np.ones((15, 15), np.uint8)) > 0
    alpha[seam] = cv2.morphologyEx(alpha, cv2.MORPH_CLOSE, np.ones((13, 13), np.uint8))[seam]
    color = np.where(alpha[..., None] > 0.08, (image - base * (1 - alpha[..., None])) / np.maximum(alpha, 0.08)[..., None], image)
    color = np.clip(color, 0, 255).astype(np.uint8)
    solid = (alpha * 255).astype(np.uint8)

    # 字盖住的地方用四周的画面补上；字比底亮，先找出笔画再补，不整块糊掉。
    lift = image.mean(2) - cv2.medianBlur(face, 15).astype(np.float32).mean(2)
    strokes = cv2.dilate(((np.abs(lift) > 5) & (spots() > 0)).astype(np.uint8), np.ones((5, 5), np.uint8))
    color, solid = cv2.inpaint(color, strokes, 4, cv2.INPAINT_TELEA), cv2.inpaint(solid, strokes, 4, cv2.INPAINT_TELEA)
    # 边框底下用里侧的画面往外延。
    inner = (slice(EDGE, TALL), slice(EDGE, WIDE - EDGE))
    color = cv2.copyMakeBorder(color[inner], EDGE, 0, EDGE, EDGE, cv2.BORDER_REFLECT)
    solid = cv2.copyMakeBorder(solid[inner], EDGE, 0, EDGE, EDGE, cv2.BORDER_REFLECT)
    fade = np.clip((PANEL[1] - np.arange(TALL)) / (PANEL[1] - PANEL[0]), 0, 1)
    return np.dstack([color, (solid * fade[:, None]).astype(np.uint8)])


def main():
    model, folder = sys.argv[1], Path(sys.argv[2])
    every, only_new = cards(), '--only-new' in sys.argv
    if only_new:
        every = [(name, stage, path) for name, stage, path in every
                 if not (MEDIA / f'thumbs/{name}_{stage}.jpg').exists() or stage == '1' and not (MEDIA / f'card-art/{name}_1.webp').exists()]
    faces = [path for _, stage, path in every if stage == '1']
    if len(sys.argv) > 3 and not only_new:
        part, total = map(int, sys.argv[3].split('/'))
        find_people(model, faces[part - 1::total], folder)
        return
    find_people(model, faces, folder)
    if only_new:
        saved = np.asarray(Image.open(GROUND))
        base, trust = saved[..., :3].astype(np.float32), saved[..., 3] > 0
    else:
        base, trust = ground(faces, folder)
        Image.fromarray(np.dstack([base.round(), trust * 255]).clip(0, 255).astype(np.uint8), 'RGBA').save(GROUND, optimize=True)

    def make(card):
        name, stage, path = card
        Image.open(path).convert('RGB').resize((180, 360), Image.LANCZOS).save(MEDIA / f'thumbs/{name}_{stage}.jpg', quality=88)
        if stage == '1':
            Image.fromarray(cutout(read(path), person(folder, path), base, trust), 'RGBA').save(MEDIA / f'card-art/{name}_1.webp', quality=88, method=4)

    with ThreadPoolExecutor(8) as pool:
        print(f'{len(list(pool.map(make, every)))} 张')


if __name__ == '__main__':
    main()
