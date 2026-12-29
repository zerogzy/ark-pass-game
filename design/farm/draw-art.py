"""画农庄的作物、动物、鱼和收成。写法统一：同一句画风 + 每样东西的描述，换描述或加新作物都在这里改。

用 Z-Image-Turbo（Apache-2.0）离线画，运行时不需要，16 GB 显存每张约 10 秒：
  pip install torch diffusers transformers accelerate gguf
  模型：https://huggingface.co/Tongyi-MAI/Z-Image-Turbo 整个下载；transformer 可以换成 GGUF 量化版省显存
  在仓库根目录运行：python design/farm/draw-art.py 模型目录 出图目录 每种几张 [名字开头 …]

出图是浅灰底的 PNG，文件名“子目录-名字-第几张.png”。每种挑一张，去掉最后的“-第几张”，交给 cut-art.py 抠图。
"""
import gc
import sys
from pathlib import Path

import torch
from diffusers import GGUFQuantizationConfig, ZImagePipeline, ZImageTransformer2DModel

SIDE, KIND = 640, torch.bfloat16
STYLE = (
    'Premium mobile game item icon, semi-realistic hand-painted 3D render, rich saturated natural colors, crisp clean details, '
    'soft studio light from the upper left, gentle rim light, three-quarter view from slightly above, '
    'single subject centered and fully visible with margin, plain flat light gray background, no text, no watermark, no border. '
)
SOIL = 'growing out of a small round mound of dark brown tilled soil with a few tiny pebbles'
STAND = 'standing, full body, side three-quarter view, gentle eyes'
SWIM = 'whole body, side view, body gently curved as if swimming'

# 作物 -> (收成, 没熟的植株, 熟了的植株)
CROPS = {
    'nuomi': (
        'a rustic wooden bowl heaped with glossy pearly white glutinous rice grains, one green-golden rice ear leaning on it',
        'young green rice seedlings, a tuft of slender upright grass-like leaves',
        'a lush clump of glutinous rice with drooping ears full of plump creamy white grains, green leaves',
    ),
    'tomato': (
        'three ripe glossy red tomatoes with green stems, one tiny water drop',
        'a young tomato plant with jagged green leaves tied to a short wooden stake, small yellow flowers, no fruit',
        'a bushy tomato plant tied to a short wooden stake, covered with big ripe red tomatoes',
    ),
    'cane': (
        'a neat bundle of freshly cut thick green sugarcane segments tied with straw rope, juicy pale cut ends',
        'young sugarcane shoots, short stems with long arching green leaves',
        'tall thick purple-green jointed sugarcane stalks with long arching leaves on top',
    ),
    'corn': (
        'two ears of golden yellow corn with fresh green husks peeled back',
        'a young corn plant with broad arching green leaves, no ears',
        'a tall corn plant with broad green leaves, golden tassel and two fat ripe golden corn cobs showing kernels',
    ),
    'potato': (
        'a small pile of four clean golden brown potatoes, one cut in half showing pale yellow flesh',
        'a young potato plant with rounded dark green leaves',
        'a bushy potato plant with small white-purple flowers, several big golden potatoes exposed in the soil at its base',
    ),
    'gourd': (
        'a pale jade-white oval winter melon and one round thick slice showing white flesh and seeds',
        'a young melon vine with big lobed green leaves and curly tendrils, one yellow flower',
        'a winter melon plant, short vine with big lobed green leaves, two plump pale jade-white oval melons lying at its foot',
    ),
    'chili': (
        'five glossy bright red chili peppers with green stems, bundled together',
        'a young chili pepper plant with pointed green leaves and tiny white flowers, no fruit',
        'a bushy chili pepper plant covered with many glossy bright red upright chili peppers',
    ),
    'rice': (
        'a thick sheaf of golden wheat-like rice ears tied with a straw rope, grains gleaming like polished amber stone',
        'young golden-green rice shoots, slender upright leaves',
        'a lush clump of rice with heavy drooping glowing golden ears, grains gleaming like polished amber stone',
    ),
    'ginseng': (
        'a precious ginseng root with human-like legs and fine rootlets, crowned with translucent jade green leaves and a cluster of red berries',
        'a small ginseng plant with five-fingered translucent jade green leaves',
        'a ginseng plant with translucent jade green five-fingered leaves and a cluster of bright red berries, the thick pale root partly '
        'exposed in the soil',
    ),
}
# 产物、动物、鱼和两张公用的田
OTHERS = {
    'plots-sprout': f'a tiny fresh green sprout with two round leaves, {SOIL}',
    'plots-soil': 'a small low round mound of dark brown tilled soil with a few tiny pebbles around it, seen from the side, bare, no plants',
    'ingredients-egg': 'three fresh brown speckled chicken eggs in a small straw nest',
    'ingredients-milk': 'a glass bottle of fresh white milk with a cork, a small splash of milk at its foot',
    'ingredients-wool': 'a big fluffy pile of raw cream white wool fleece with one round ball of cream yarn in front, no animal',
    'ingredients-honey': 'a round glass jar of glowing golden honey with a wooden honey dipper dripping honey, a piece of honeycomb',
    'ingredients-scale': 'two thick fresh fish fillets with silver-blue scaly skin and pale pink flesh',
    'ingredients-pearl': 'an open oyster shell with one large luminous white pearl and two small pearls inside, iridescent mother-of-pearl',
    'creatures-hen': f'a cute chubby barred Plymouth Rock hen, round fluffy body with black and white striped feathers, red comb, big eyes, {STAND}',
    'creatures-cow': f'a cute Holstein dairy cow with black and white patches, pink nose, small horns and a brass bell on a red collar, {STAND}',
    'creatures-sheep': f'a cute white sheep with thick fluffy curly wool, cream face and drooping ears, {STAND}',
    'creatures-bee': 'a rustic wooden beehive box with a small roof, golden honeycomb visible, honey dripping, three cute honey bees flying around it',
    'creatures-carp': f'a lively grass carp fish with olive green shimmering scales and pale belly, {SWIM}, flowing fins',
    'creatures-perch': f'a lively river perch fish with blue-gray body, dark vertical stripes, spiny dorsal fin and orange-red lower fins, {SWIM}',
    'creatures-koi': f'a graceful koi fish with white body and vivid red-orange and black patches, long flowing translucent fins, swimming horizontally to the left, {SWIM}',
}


def jobs():
    for name, (crop, young, ripe) in CROPS.items():
        yield f'ingredients-{name}', crop
        yield f'plots-{name}-young', f'{young}, {SOIL}'
        yield f'plots-{name}-ripe', f'{ripe}, {SOIL}'
    yield from OTHERS.items()


def read(folder, words):
    """先把描述算成画图模型认的数，算完就把文字模型放掉：它和画图模型同时留在内存里要二十多 GB。"""
    pipe = ZImagePipeline.from_pretrained(folder, torch_dtype=KIND, transformer=None, vae=None).to('cuda')
    with torch.inference_mode():
        meanings = {name: pipe.encode_prompt(f'{STYLE}{text}.', do_classifier_free_guidance=False)[0] for name, text in words.items()}
    del pipe
    gc.collect()
    torch.cuda.empty_cache()
    return meanings


def load(folder):
    folder = Path(folder)
    small = next(folder.glob('*.gguf'), None)
    parts = {}
    if small:
        config = GGUFQuantizationConfig(compute_dtype=KIND)
        parts['transformer'] = ZImageTransformer2DModel.from_single_file(
            str(small), quantization_config=config, config=str(folder / 'transformer'), torch_dtype=KIND)
    return ZImagePipeline.from_pretrained(str(folder), torch_dtype=KIND, text_encoder=None, tokenizer=None, **parts).to('cuda')


def main(models, out, count, *only):
    out = Path(out)
    out.mkdir(parents=True, exist_ok=True)
    todo = [(name, index, words) for name, words in jobs() for index in range(int(count))
            if (not only or name.startswith(only)) and not (out / f'{name}-{index}.png').exists()]
    if not todo:
        return
    meanings = read(models, {name: words for name, _, words in todo})
    pipe = load(models)
    for name, index, _ in todo:
        file = out / f'{name}-{index}.png'
        seed = torch.Generator('cuda').manual_seed(1000 + index * 77)
        pipe(prompt_embeds=meanings[name], height=SIDE, width=SIDE, num_inference_steps=9, guidance_scale=0.0, generator=seed).images[0].save(file)
        print(file.name, flush=True)


if __name__ == '__main__':
    main(*sys.argv[1:])
