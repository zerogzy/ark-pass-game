"""贴图：只留用到的部件，离线放大到够高分屏用，重新排紧，存成 webp。

官方贴图里一位干员只有两百来像素高，直接放到手机上是糊的，所以先用 Real-ESRGAN 的动漫模型放大四倍再缩到目标尺寸。
用法：python design/units/texture.py <工作目录> <realesrgan-ncnn-vulkan 程序>
读 <工作目录>/<编号>.regions.json，写同名的 .webp 和 .atlas.json。已经放大过的不重做。
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

SCALE = 3.4  # 170 像素高、4 倍屏约需 680 像素，原图约 200
PAD = 4
QUALITY = 80
ALPHA = 55  # 透明度压得狠，体积能小一半
SOFT_ALPHA = 80  # 有柔光的模型不能这么压，会出现一圈圈的色阶


def straight(image):
    """拆成颜色和透明度。预乘过的先除回来；透明处的颜色取最近的不透明像素，放大和缩小时边缘才不会发黑发白。"""
    pixels = np.asarray(image.convert("RGBA")).astype(np.float32)
    rgb, alpha = pixels[..., :3], pixels[..., 3]
    if (rgb.max(axis=2) <= alpha + 2).mean() > 0.999:
        rgb = np.clip(rgb * 255 / np.maximum(alpha, 1)[..., None], 0, 255)
    solid = alpha > 40
    near = ndimage.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    filled = rgb[near[0], near[1]]
    # 半透明的光效保留自己的颜色，只有几乎看不见的地方才用邻居的。
    keep = np.clip((alpha - 4) / 36, 0, 1)[..., None]
    return (rgb * keep + filled * (1 - keep)).astype(np.uint8), alpha.astype(np.uint8)


def enlarge(work, tool, jobs):
    """整批丢给放大程序，一次装载模型。"""
    small, large = work / "small", work / "large"
    small.mkdir(exist_ok=True)
    large.mkdir(exist_ok=True)
    fresh = 0
    for name, job in jobs.items():
        if (large / f"{name}.a.png").exists() and (large / f"{name}.rgb.png").exists():
            continue
        rgb, alpha = straight(Image.open(job["png"]))
        Image.fromarray(rgb).save(small / f"{name}.rgb.png")
        Image.fromarray(np.repeat(alpha[..., None], 3, axis=2)).save(small / f"{name}.a.png")
        fresh += 1
    if not fresh:
        return
    subprocess.run([tool, "-i", str(small), "-o", str(large), "-n", "realesrgan-x4plus-anime", "-s", "4", "-j", "2:2:4"],
                   check=True, capture_output=True, cwd=Path(tool).parent)
    for file in small.iterdir():
        file.unlink()


def arrange(sizes, width):
    """从高到矮一个个放到天际线最低的位置，返回各自的左上角和总高。"""
    line = [(0, 0, width)]
    spots = {}
    for i, (w, h) in sorted(enumerate(sizes), key=lambda one: (-one[1][1], -one[1][0])):
        best = None
        for k, (x, _, _) in enumerate(line):
            if x + w > width:
                break
            top = max(y for sx, y, sw in line if sx < x + w and sx + sw > x)
            if best is None or (top, x) < best:
                best = (top, x)
        if best is None:
            return None, 0
        top, x = best
        spots[i] = (x, top)
        fresh = [(x, top + h, w)]
        for sx, y, sw in line:
            if sx < x:
                fresh.append((sx, y, min(sw, x - sx)))
            if sx + sw > x + w:
                left = max(sx, x + w)
                fresh.append((left, y, sx + sw - left))
        line = sorted(one for one in fresh if one[2] > 0)
    return spots, max(y for _, y, _ in line)


def soft(piece):
    """这块是不是柔光：大半面积都是半透明。"""
    alpha = np.asarray(piece.getchannel("A"))
    seen = (alpha > 5).sum()
    return seen > 3000 and ((alpha > 5) & (alpha < 215)).sum() > seen * 0.4


def pack(work, name, job):
    size = Image.open(job["png"]).size
    big = np.dstack([
        np.asarray(Image.open(work / "large" / f"{name}.rgb.png").convert("RGB")),
        np.asarray(Image.open(work / "large" / f"{name}.a.png").convert("L")),
    ])
    pieces = []
    for x, y, w, h in job["regions"]:
        piece = Image.fromarray(big[y * 4:(y + h) * 4, x * 4:(x + w) * 4])
        wide, high = max(2, round(w * SCALE)), max(2, round(h * SCALE))
        color = piece.convert("RGB").resize((wide, high), Image.LANCZOS)
        color.putalpha(piece.getchannel("A").resize((wide, high), Image.LANCZOS))
        pieces.append(color)
    sizes = [(piece.width + PAD * 2, piece.height + PAD * 2) for piece in pieces]
    tries = []
    for width in range(512, 2049, 128):
        spots, height = arrange(sizes, width)
        if spots and height <= 2048:
            tries.append((width * height, width, height, spots))
    if not tries:
        raise SystemExit(f"{name} 的部件太多，2048 见方放不下")
    _, width, height, spots = min(tries, key=lambda one: one[0])
    height = (height + 7) // 8 * 8
    sheet = Image.new("RGBA", (width, height))
    for i, piece in enumerate(pieces):
        sheet.paste(piece, (spots[i][0] + PAD, spots[i][1] + PAD))
    color, alpha = straight(sheet)
    # 放大会在透明处留下看不见的杂点，抹平以后透明通道能小一半。
    alpha = np.where(alpha < 6, 0, np.where(alpha > 248, 255, alpha)).astype(np.uint8)
    Image.fromarray(np.dstack([color, alpha])).save(work / f"{name}.webp", quality=QUALITY,
                                                     alpha_quality=SOFT_ALPHA if any(map(soft, pieces)) else ALPHA, method=6, exact=True)
    out = {
        "from": size, "size": [width, height],
        "spots": [{"x": x, "y": y, "k": SCALE, "left": spots[i][0] + PAD, "top": spots[i][1] + PAD}
                  for i, (x, y, w, h) in enumerate(job["regions"])],
    }
    (work / f"{name}.atlas.json").write_text(json.dumps(out))
    return width, height, (work / f"{name}.webp").stat().st_size


def stale(work, name):
    """部件清单没变就不重做；改了上面的参数时，把工作目录里的 .atlas.json 删掉重跑。"""
    made = work / f"{name}.atlas.json"
    return not made.exists() or made.stat().st_mtime < (work / f"{name}.regions.json").stat().st_mtime


def main():
    from concurrent.futures import ProcessPoolExecutor

    work, tool = Path(sys.argv[1]), sys.argv[2]
    jobs = {file.name.removesuffix(".regions.json"): json.loads(file.read_text()) for file in sorted(work.glob("*.regions.json"))}
    jobs = {name: job for name, job in jobs.items() if stale(work, name)}
    enlarge(work, tool, jobs)
    with ProcessPoolExecutor(8) as pool:
        for name, (width, height, size) in zip(jobs, pool.map(pack, [work] * len(jobs), jobs, jobs.values())):
            print(f"{name}  {width}×{height}  {size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
