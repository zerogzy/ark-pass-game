"""「我的 → 卡片画质 → AI 超分」用的高清立绘：把 media/card-art/ 每张立绘用 Real-ESRGAN 的动漫模型放大 4 倍，再缩到卡面的 2 倍（1400×2800），写到 media/card-hd/ 同名文件。

  pip install numpy pillow spandrel torch（torch 要选带 CUDA 的版本，用处理器跑会非常慢）
  模型：https://github.com/xinntao/Real-ESRGAN 的 Releases 里的 RealESRGAN_x4plus_anime_6B.pth（BSD-3-Clause）
  在仓库根目录运行：python design/card3d-all/make-hd.py RealESRGAN_x4plus_anime_6B.pth [文件名开头 …]

已经有的会跳过，中断了接着跑就行。全部约几百 MB，不进仓库（.gitignore），部署时单独传到服务器；没有这些图时，「AI 超分」和「高清」显示的一样。
"""
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import torch
from PIL import Image
from spandrel import ModelLoader
from torch.nn import functional as F

MEDIA = Path('public/_v024/minigames/pass/media')
WIDE, HIGH = 1400, 2800
TILE, EDGE = 256, 16  # 一次放大一小块，四周多带一圈，拼起来看不出接缝
DEVICE = 'cuda' if torch.cuda.is_available() else 'cpu'
KIND = torch.float16 if DEVICE == 'cuda' else torch.float32


def enlarge(model, image):
    """image 是 1×3×高×宽、0–1，返回放大 4 倍再缩到卡面两倍的。整块一个颜色的不用算。"""
    high, wide = image.shape[2:]
    padded = F.pad(image, (EDGE, EDGE + -wide % TILE, EDGE, EDGE + -high % TILE), 'reflect').to(KIND)
    out = torch.empty((1, 3, high * 4, wide * 4), device=DEVICE)
    for top in range(0, high, TILE):
        for left in range(0, wide, TILE):
            block = padded[:, :, top:top + TILE + EDGE * 2, left:left + TILE + EDGE * 2]
            room = out[:, :, top * 4:(top + TILE) * 4, left * 4:(left + TILE) * 4]
            if (block == block[:, :, :1, :1]).all():
                room[:] = block[:, :, :1, :1]
                continue
            done = model(block)[:, :, EDGE * 4:, EDGE * 4:]
            room.copy_(done[:, :, :room.shape[2], :room.shape[3]])
    return F.interpolate(out, (HIGH, WIDE), mode='bicubic', antialias=True).clamp(0, 1)


def fill(color, alpha):
    """透明的地方没有颜色，放大后边上会渗出黑线：先把旁边的颜色一层层铺过去，越远越糊。"""
    result, covered = color * alpha, alpha
    size = color.shape[2:]
    for step in range(1, 8):
        small = (size[0] >> step, size[1] >> step)
        spread, weight = [F.interpolate(F.interpolate(layer, small, mode='area'), size, mode='bilinear') for layer in (color * alpha, alpha)]
        near = (weight > 1e-3).float()
        result = result + (1 - covered) * near * spread / weight.clamp(min=1e-3)
        covered = torch.maximum(covered, near)
    return result.clamp(0, 1)


@torch.inference_mode()
def fine(model, image):
    pixels = torch.from_numpy(image).to(DEVICE).permute(2, 0, 1)[None].float() / 255
    color, alpha = pixels[:, :3], pixels[:, 3:]
    if alpha.min() > 0.99:
        done = enlarge(model, color)
    else:
        done = torch.cat([enlarge(model, fill(color, alpha)), enlarge(model, alpha.expand_as(color)).mean(1, True)], 1)
    return (done[0] * 255).round().byte().permute(1, 2, 0).cpu().numpy()


def save(pixels, path):
    # 先写临时文件再改名，中途停掉不会留下半张图。
    part = path.with_suffix('.part')
    Image.fromarray(pixels).save(part, 'WEBP', quality=84, method=4)
    part.replace(path)


def main(path, *names):
    out = MEDIA / 'card-hd'
    out.mkdir(exist_ok=True)
    files = [file for file in sorted((MEDIA / 'card-art').glob('*.webp'))
             if not (out / file.name).exists() and (not names or file.name.startswith(names))]
    if not files:
        return print('都做好了。')
    model = ModelLoader().load_from_file(path).model.eval().to(DEVICE, KIND)
    start = time.time()
    with ThreadPoolExecutor(6) as pool:
        read = lambda file: np.array(Image.open(file).convert('RGBA'))
        for at in range(0, len(files), 16):
            batch = files[at:at + 16]
            jobs = [pool.submit(save, fine(model, image), out / file.name) for file, image in zip(batch, pool.map(read, batch))]
            [job.result() for job in jobs]
            print(f'{at + len(batch)}/{len(files)}，{time.time() - start:.0f} 秒', flush=True)


if __name__ == '__main__':
    main(*sys.argv[1:])
