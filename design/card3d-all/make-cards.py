"""一条命令做卡：下载模型，按顺序调用 make-cutout.py、make-figure.py、make-depth.py、make-people.py、make-stars.py，最后用 tools/make-thumbs.mjs 画小图（要 Node 22 和 Edge 或 Chrome）。

  pip install -r design/card3d-all/requirements.txt
  python design/card3d-all/make-cards.py                补做缺的：精一立绘、深度图、大隐藏、小图。已有的不动
  python design/card3d-all/make-cards.py --add 文件夹    登记新干员，再补做缺的（素材要求见 README 的「加新干员」）
  python design/card3d-all/make-cards.py --all          整套换了精一和精二的卡面以后，从头全部重做

模型只下载用得到的，放在 .tools/card-models/，断了再运行会接着下，下完核对校验值。
连不上 huggingface.co 时，用环境变量 HF_ENDPOINT 换成镜像的网址。
"""
import argparse
import hashlib
import importlib
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
MODELS, WORK = Path('.tools/card-models'), Path('.tools/card-work')
MEDIA = Path('public/_v024/minigames/pass/media')
LISTS = [Path('data/card-assets.json'), Path('design/card3d-all/card-assets.json')]
SAM = 'onnx-community/sam2.1-hiera-large-ONNX'
# 模型 -> 每个文件的 (仓库, 仓库里的路径, 存到哪, 大小, SHA-256)
SOURCES = {
    'people': [('skytnt/anime-seg', 'isnetis.onnx', 'isnetis.onnx', 176069933, 'f15622d853e8260172812b657053460e20806f04b9e05147d49af7bed31a6e99')],
    'depth': [('onnx-community/depth-anything-v2-small', 'onnx/model.onnx', 'depth.onnx', 99060839, 'afb6a5c28f3b6bf1618c6e43f02073ef9dfdc70e937502d51603e57b0a1df10c')],
    'sam': [
        (SAM, 'onnx/vision_encoder.onnx', 'sam2/vision_encoder.onnx', 1350487, 'ad3a8161c6bd6d8beea811300c60e20d626035feaa3c19622ace27b22e25bec8'),
        (SAM, 'onnx/vision_encoder.onnx_data', 'sam2/vision_encoder.onnx_data', 888587456, '88c501a65b6aaeac99b65a275f3f559727404283930d107d499fda8714ba7e5a'),
        (SAM, 'onnx/prompt_encoder_mask_decoder.onnx', 'sam2/prompt_encoder_mask_decoder.onnx', 213114, 'a21b3b09f6e5f5838d630d92a150914ca58f8f58b603b8f53fc32b03da982203'),
        (SAM, 'onnx/prompt_encoder_mask_decoder.onnx_data', 'sam2/prompt_encoder_mask_decoder.onnx_data', 20958208, 'bfdcd4f7ee04298a82fe1aaf1bd7b8edf544d36901e1a886f01892fb915bd63c'),
    ],
}


def download(repo, inside, name, size, digest):
    """下到 .part 再改名，所以有正式文件就说明已经核对过。"""
    target = MODELS / name
    if target.exists():
        return
    target.parent.mkdir(parents=True, exist_ok=True)
    part = target.with_name(target.name + '.part')
    url = f"{os.environ.get('HF_ENDPOINT', 'https://huggingface.co').rstrip('/')}/{repo}/resolve/main/{inside}"
    print(f'下载 {url}（{size / 1e6:.0f} MB）', flush=True)
    problem = None
    for _ in range(8):
        done = part.stat().st_size if part.exists() else 0
        if done >= size:
            break
        try:
            request = urllib.request.Request(url, headers={'Range': f'bytes={done}-', 'User-Agent': 'make-cards'})
            with urllib.request.urlopen(request, timeout=30) as reply, part.open('ab' if reply.status == 206 else 'wb') as file:
                shutil.copyfileobj(reply, file, 1 << 20)
        except (OSError, urllib.error.URLError) as error:
            problem = error
    if not part.exists() or part.stat().st_size < size:
        sys.exit(f'没下完：{problem}\n再运行一次会接着下；连不上可以用环境变量 HF_ENDPOINT 换镜像。')
    with part.open('rb') as file:
        found = hashlib.sha256()
        while block := file.read(1 << 20):
            found.update(block)
    if found.hexdigest() != digest:
        part.unlink()
        sys.exit(f'{name} 的校验值不对，已删掉。可能下载出错，也可能模型更新了，再运行一次试试。')
    part.replace(target)


def fetch(kind):
    for one in SOURCES[kind]:
        download(*one)


def run(script, *args):
    print(f'== {script}', flush=True)
    if subprocess.run([sys.executable, str(HERE / script), *map(str, args)]).returncode:
        sys.exit(f'{script} 出错停下了，改好后再运行一次，做完的不会重做。')


def load():
    operators = [(issue['number'], one) for issue in json.loads(Path('data/catalog.json').read_text('utf8')) for one in issue['operators']]
    return operators, json.loads(LISTS[0].read_text('utf8'))


def stages(one):
    return range(1, min(2, max(1, one['editions'])) + 1)


def face(asset):
    return MEDIA / 'card-faces' / Path(asset['face']).name


def add(folder):
    """把目录里有、资源表里没有的干员登记进去：编好号，在卡面上印好星星和编号，存进 media/。"""
    from PIL import Image
    operators, assets = load()
    fresh = [(number, one, stage) for number, one in operators for stage in stages(one) if f"{one['id']}:{stage}" not in assets]
    if not fresh:
        sys.exit('data/catalog.json 里没有新干员，先把 TA 写进去。')

    def find(stem, kinds, size=None):
        path = next((folder / f'{stem}{kind}' for kind in kinds if (folder / f'{stem}{kind}').exists()), None)
        if not path:
            problems.append(f"缺 {stem}{' 或 '.join(kinds)}")
        elif size and Image.open(path).size != size:
            problems.append(f'{path.name} 要 {size[0]}×{size[1]}，现在是 {Image.open(path).size}')
        return path

    # 全部查完再动手，免得登记到一半。
    problems, ready = [], []
    for number, one, stage in fresh:
        page = find(f"{one['id']}_{stage}", ('.jpg', '.png'), (700, 1400))
        art = find(f"{one['id']}_2", ('.webp',)) if stage == 2 else None
        ready.append((number, one, stage, page, art))
    if problems:
        sys.exit('\n'.join(problems))

    import numpy as np
    stars = importlib.import_module('make-stars')
    digits = stars.numerals(assets)
    left, top, right, bottom = stars.LABEL
    for number, one, stage, page, art in ready:
        serial = len(assets) + 1
        slug = re.sub('[^a-z0-9]+', '_', one['title'].lower()).strip('_')
        image = np.asarray(Image.open(page).convert('RGB')).astype(np.float32)
        stars.number(image, serial, digits)
        image = Image.fromarray(image.astype(np.uint8))
        stars.relabel(image, np.ones((bottom - top, right - left), np.uint8), one['stars'])
        kind = 'print'
        if art:
            shutil.copyfile(art, MEDIA / f"card-art/{one['id']}_2.webp")
            wide, high = Image.open(art).size
            kind = 'print' if abs(wide / high - 0.5) < 0.01 else 'full'
        assets[f"{one['id']}:{stage}"] = asset = {
            'face': f'./media/card-faces/{serial:04d}_issue-{number:02d}_{slug}_e{stage}.jpg',
            'art': f"./media/card-art/{one['id']}_{stage}.webp",
            'artKind': kind,
            'previewSerial': f'{serial:04d}',
        }
        image.save(face(asset), quality=93, subsampling=0)
        print(f"登记 {one['name']} {one['stars']} 星，编号 {serial:04d}")
    save(assets)


def save(assets):
    for path in LISTS:
        path.write_text(json.dumps(assets, ensure_ascii=False, indent=2) + '\n', 'utf8', newline='\n')


def fill():
    """看缺什么就做什么。"""
    operators, assets = load()
    for _, one in operators:
        for stage in stages(one):
            asset = assets.get(f"{one['id']}:{stage}")
            if not asset or not face(asset).exists():
                sys.exit(f"{one['name']} 的精{'一二'[stage - 1]}卡面还没有，先用 --add 登记。")
    plain = [(one, stage) for _, one in operators for stage in stages(one)]
    bare = [f"{one['id']}:1" for one, stage in plain if stage == 1 and not (MEDIA / f"card-art/{one['id']}_1.webp").exists()]
    depth = any((one['core'] or stage == 2) and not (MEDIA / f"card-depth/{one['id']}_{stage}.webp").exists() for one, stage in plain)
    six = [one['id'] for _, one in operators if (one['core'] and one['editions'] > 1 or f"{one['id']}:3" in assets)
           and any(f"{one['id']}:{stage}" not in assets or not face(assets[f"{one['id']}:{stage}"]).exists() for stage in (3, 4))]
    if bare:
        fetch('people')
        run('make-cutout.py', MODELS / 'isnetis.onnx', WORK, '--only-new')
    if bare:
        run('make-figure.py', *bare)
    if depth:
        fetch('depth')
        run('make-depth.py', MODELS / 'depth.onnx')
    if six:
        spots = importlib.import_module('make-people').SPOTS
        fix = [name for name in six if name in spots and not (WORK / f"{face(assets[f'{name}:2']).stem}.png").exists()]
        if fix:
            fetch('sam')
            run('make-people.py', MODELS / 'sam2', WORK, *fix)
        fetch('people')
        run('make-stars.py', MODELS / 'isnetis.onnx', WORK, '--only-ultimate')
    # 小图用网页里那套 3D 画法来画，仓库、图鉴和抽卡结果里用。
    subprocess.run(['node', 'tools/make-thumbs.mjs', '--only-new'], check=True)
    print('做好了。' if bare or depth or six else '都齐了，没有要补的。')


def remake():
    """卡面整套换过以后全部重做。先删掉旧的深度图和大隐藏卡面，各脚本看到没有才会重做；编号不变。"""
    for kind in SOURCES:
        fetch(kind)
    shutil.rmtree(WORK, ignore_errors=True)
    _, assets = load()
    for path in (MEDIA / 'card-depth').glob('*.webp'):
        path.unlink()
    for key, asset in assets.items():
        if key[-1] in '34':
            face(asset).unlink(missing_ok=True)
    print('== 认人物，分三份同时跑', flush=True)
    parts = [subprocess.Popen([sys.executable, str(HERE / 'make-cutout.py'), str(MODELS / 'isnetis.onnx'), str(WORK), f'{part}/3']) for part in (1, 2, 3)]
    if any([part.wait() for part in parts]):
        sys.exit('make-cutout.py 出错停下了。')
    run('make-cutout.py', MODELS / 'isnetis.onnx', WORK)
    run('make-figure.py')
    run('make-depth.py', MODELS / 'depth.onnx')
    run('make-people.py', MODELS / 'sam2', WORK)
    run('make-stars.py', MODELS / 'isnetis.onnx', WORK)
    subprocess.run(['node', 'tools/make-thumbs.mjs'], check=True)
    print(f"做好了。看一下 {WORK / 'people.png'}，人物认错的在 make-people.py 的 SPOTS 里改点；最后把 app/catalog.js 的 ART_VERSION 加 1。")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--add', metavar='文件夹', type=Path, help='登记新干员')
    parser.add_argument('--all', action='store_true', help='全部重做')
    options = parser.parse_args()
    if options.add and options.all:
        parser.error('--add 和 --all 不能一起用')
    folder = options.add and options.add.resolve()
    if folder and not folder.is_dir():
        parser.error(f'没有这个文件夹：{folder}')
    os.chdir(HERE.parents[1])
    try:
        for name in ('numpy', 'PIL', 'cv2', 'onnxruntime'):
            importlib.import_module(name)
    except ImportError as error:
        sys.exit(f'缺少 {error.name}，先运行：{sys.executable} -m pip install -r design/card3d-all/requirements.txt')
    if folder:
        add(folder)
    remake() if options.all else fill()


if __name__ == '__main__':
    main()
