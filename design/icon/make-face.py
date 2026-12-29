"""图标用的人像：从德克萨斯的精二立绘里裁出头和肩膀，放大 4 倍再抠掉背景，写成 design/icon/texas.webp。

  pip install onnxruntime numpy pillow
  下载两个模型（都在 huggingface.co）：
    放大 RekluzLabs/realesrgan_anime6b.onnx
    抠图 skytnt/anime-seg 的 isnetis.onnx
  再下载立绘 char_102_texas_2b.png（游戏内的精二原画，1024×1024），在仓库根目录运行：
  python design/icon/make-face.py char_102_texas_2b.png realesrgan_anime6b.onnx isnetis.onnx
"""
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from PIL import Image

OUT = Path('design/icon/texas.webp')
BUST = (270, 0, 760, 490)  # 头和肩膀在立绘里的位置，要够长：图标裁成圆形时底下不能露空
SIDE = 1400


def load(path):
    options = ort.SessionOptions()
    options.intra_op_num_threads = 8
    return ort.InferenceSession(path, options, providers=['CPUExecutionProvider'])


def on_white(image):
    page = Image.new('RGBA', image.size, (255, 255, 255, 255))
    page.alpha_composite(image)
    return page.convert('RGB')


def tensor(image, kind=np.float32):
    return (np.asarray(image).astype(kind) / 255).transpose(2, 0, 1)[None]


def picture(values):
    return Image.fromarray((np.clip(values, 0, 1) * 255).round().astype(np.uint8))


def enlarge(model, image):
    port = model.get_inputs()[0]
    kind = np.float16 if 'float16' in port.type else np.float32
    return picture(model.run(None, {port.name: tensor(image, kind)})[0][0].transpose(1, 2, 0))


def cut(model, image):
    """抠出人物。边上半透明的一圈带着背景色，收紧一点再羽化。"""
    small = image.resize((1024, 1024), Image.LANCZOS)
    mask = picture(model.run(None, {'img': tensor(small)})[0][0, 0]).resize(image.size, Image.BICUBIC)
    solid = np.clip((np.asarray(mask).astype(np.float32) / 255 - .62) / .3, 0, 1)
    done = image.copy()
    done.putalpha(picture(solid))
    return done


def main(art, upscaler, segmenter):
    face = on_white(Image.open(art).convert('RGBA').crop(BUST))
    done = cut(load(segmenter), enlarge(load(upscaler), face))
    done.resize((SIDE, SIDE), Image.LANCZOS).save(OUT, quality=92, method=6)


if __name__ == '__main__':
    main(*sys.argv[1:4])
