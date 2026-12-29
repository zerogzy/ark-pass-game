"""给有特效的卡面（稀有及以上）生成深度图，3D 检视按它决定画面各处浮起多高。

深度由 Depth Anything V2 Small（Apache-2.0）离线估算，运行时不需要模型：
  pip install -r design/card3d-all/requirements.txt
  模型：https://huggingface.co/onnx-community/depth-anything-v2-small 的 onnx/model.onnx
  在仓库根目录运行：python design/card3d-all/make-depth.py model.onnx [第几份/共几份]

输出 media/card-depth/，文件名与 media/card-art/ 里的立绘相同；越亮越靠前。已经有的会跳过，要重做先删掉，
并把 app/catalog.js 的 ART_VERSION 加 1，否则浏览器会用旧缓存。
"""
import json
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageFilter

ROOT = Path('public/_v024/minigames/pass')
OUT = ROOT / 'media/card-depth'
SIZE = (196, 392)
# 下面两个数要和 pass-model.js 着色器里的一致：不动的那一层；歪到底时最前和最后错开多远（占卡面宽度，竖着减半，正好是同样多的像素）。
STILL = 0.35
REACH = 0.12 * SIZE[0]
# 相邻像素最多差多少：到 1 / REACH 时会有两处画面抢同一个像素，侧着看边缘就会扯开。
SLOPE = 0.75 / REACH


def sources():
    """立绘文件名 -> 用来估深度的图。立绘不是 1:2 的，网页改用成品卡面，这里也一样。"""
    assets = json.loads(Path('data/card-assets.json').read_text('utf8'))
    for issue in json.loads(Path('data/catalog.json').read_text('utf8')):
        for one in issue['operators']:
            for stage in range(1, min(2, max(1, one['editions'])) + 1):
                if one['core'] or stage == 2:
                    asset = assets[f"{one['id']}:{stage}"]
                    yield Path(asset['art']).name, ROOT / asset['art'], ROOT / asset['face']


def flatten(art, face):
    """返回铺在深色底上的图，和画面看得见的范围。"""
    image = Image.open(art).convert('RGBA')
    if abs(image.width / image.height - 0.5) > 0.01:
        image = Image.open(face).convert('RGBA')
    ground = Image.new('RGBA', image.size, (20, 38, 66, 255))
    ground.alpha_composite(image)
    return ground.convert('RGB'), np.asarray(image.getchannel('A').resize(SIZE, Image.BOX)) > 100


def depth_of(session, image, seen):
    pixels = np.asarray(image.resize((392, 784), Image.BICUBIC), np.float32) / 255
    pixels = (pixels - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
    near = session.run(None, {'pixel_values': pixels.transpose(2, 0, 1)[None].astype(np.float32)})[0][0]
    near = np.asarray(Image.fromarray(near).resize(SIZE, Image.BOX))
    # 底部两成是腿脚和地面，上面还压着字，算进来会把上半身的起伏压扁；透明处看不见。都不参与定远近。
    body = seen.copy()
    body[int(SIZE[1] * 0.8):] = False
    low, high = np.percentile(near[body], [2, 98])
    level = np.where(seen, np.clip((near - low) / max(high - low, 1e-6), 0, 1), 0)
    # 前景往外扩一点，人物轮廓整块移动，被拉伸的是旁边的背景。
    grown = Image.fromarray((level * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))
    return ease_down(np.asarray(grown, np.float32) / 255)


def ease_down(level):
    """人物保持原来的高度，旁边的背景从轮廓往外按最陡的坡降下去；整张压平或柔化会让立体感变弱。"""
    reach = int(np.ceil(1 / SLOPE))
    padded = np.pad(level, reach, constant_values=0)
    high, wide = level.shape
    slope = level.copy()
    for y in range(-reach, reach + 1):
        for x in range(-reach, reach + 1):
            drop = np.hypot(x, y) * SLOPE
            if 0 < drop < 1:
                np.maximum(slope, padded[reach + y:reach + y + high, reach + x:reach + x + wide] - drop, out=slope)
    # 左右和上边挨着边框的地方少错开一些，不然会露出画面外面；底边只有很矮的一截会露，不用管。
    down, across = np.mgrid[:high, :wide]
    room = 0.2 + np.minimum(np.minimum(across, wide - 1 - across), down) * SLOPE
    slope = np.clip(slope, STILL - room, STILL + room)
    return Image.fromarray((np.clip(slope, 0, 1) * 255).round().astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))


def main():
    part, total = map(int, (sys.argv[2] if len(sys.argv) > 2 else '1/1').split('/'))
    options = ort.SessionOptions()
    options.intra_op_num_threads = 4
    session = ort.InferenceSession(sys.argv[1], options)
    OUT.mkdir(parents=True, exist_ok=True)
    todo = sorted({name: (art, face) for name, art, face in sources()}.items())[part - 1::total]
    for name, (art, face) in todo:
        if not (OUT / name).exists():
            depth_of(session, *flatten(art, face)).save(OUT / name, lossless=True, method=6)  # 有损压缩会带进起伏，把压好的坡度又抬过 1
    print(f'第 {part}/{total} 份：{len(todo)} 张')


main()
