"""把 draw-art.py 画的图抠掉浅灰底，裁到主体、统一大小，存成农庄用的 webp。

  pip install onnxruntime numpy pillow
  模型：https://huggingface.co/onnx-community/BiRefNet-ONNX 的 onnx/model_fp16.onnx（MIT）
  在仓库根目录运行：python design/farm/cut-art.py model_fp16.onnx 图片目录

图片目录里每种留一张，文件名是“子目录-名字.png”，写到 public/_v024/minigames/pass/farm/assets/art/子目录/名字.webp。
"""
import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageFilter

OUT = Path('public/_v024/minigames/pass/farm/assets/art')
FISH = ('carp', 'perch', 'koi')
SIDE = 320  # 界面里最大约 104 像素，三倍屏正好够
MEAN, SPREAD = np.array([0.485, 0.456, 0.406]), np.array([0.229, 0.224, 0.225])


def load(path):
    options = ort.SessionOptions()
    options.log_severity_level = 3
    return ort.InferenceSession(path, options, providers=ort.get_available_providers())


def matte(model, image):
    """每个点属于主体的程度，0–1。"""
    port = model.get_inputs()[0]
    kind = np.float16 if 'float16' in port.type else np.float32
    small = np.asarray(image.resize((1024, 1024), Image.BICUBIC)) / 255
    result = model.run(None, {port.name: ((small - MEAN) / SPREAD).transpose(2, 0, 1)[None].astype(kind)})[-1][0, 0].astype(np.float32)
    if result.min() < 0 or result.max() > 1:
        result = 1 / (1 + np.exp(-result))
    return np.asarray(Image.fromarray(result).resize(image.size, Image.BICUBIC)).clip(0, 1)


def peel(image, alpha):
    """边上半透明的点里混着浅灰底，按透明度把底色减掉。"""
    pixels = np.asarray(image).astype(np.float32)
    outside = Image.fromarray((alpha < 0.02).astype(np.uint8) * 255).filter(ImageFilter.MinFilter(5))
    ground = np.median(pixels[np.asarray(outside) > 0], axis=0)
    solid = np.maximum(alpha, 0.05)[..., None]
    return ((pixels - (1 - solid) * ground) / solid).clip(0, 255)


def frame(picture, planted):
    """裁到主体再放进正方形：植株和牲畜踩在底边上，食材和鱼居中。"""
    left, top, right, bottom = picture.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    subject = picture.crop((left, top, right, bottom))
    room = SIDE - 8
    scale = min(room / subject.width, room / subject.height)
    subject = subject.resize((round(subject.width * scale), round(subject.height * scale)), Image.LANCZOS)
    page = Image.new('RGBA', (SIDE, SIDE))
    x = (SIDE - subject.width) // 2
    page.paste(subject, (x, SIDE - 4 - subject.height if planted else (SIDE - subject.height) // 2))
    return page


def main(path, folder):
    model = load(path)
    for file in sorted(Path(folder).glob('*.png')):
        kind, name = file.stem.split('-', 1)
        image = Image.open(file).convert('RGB')
        alpha = ((matte(model, image) - 0.08) / 0.84).clip(0, 1)
        cut = Image.fromarray(np.dstack([peel(image, alpha), alpha * 255]).round().astype(np.uint8))
        target = OUT / kind / f'{name}.webp'
        target.parent.mkdir(parents=True, exist_ok=True)
        frame(cut, kind != 'ingredients' and name not in FISH).save(target, quality=88, method=6)
        print(target.name, f'{target.stat().st_size / 1024:.0f} KB')


if __name__ == '__main__':
    main(*sys.argv[1:3])
