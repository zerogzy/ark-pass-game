# 远征小人

残响远征作战画面里的小人，用官方战斗模型（默认服装、正面）离线烘焙，网页里不放 Spine 运行库。成品在 `public/_v024/minigames/pass/media/units/`，播放代码在 `expedition/js/units/`。

## 来源

- 干员、召唤物：PRTS 维基的模型站 `torappu.prts.wiki`。
- 敌人：GitHub 上的 [Ark-Models](https://github.com/isHarryh/Ark-Models)，经 jsdelivr 下载。
- 素材版权归上海鹰角网络所有，只作非商业同人用途。

## 加一个小人

1. 在 `roster.json` 里加一行：干员 `operators`，召唤物 `tokens`，敌人 `enemies`。
2. 动画名不标准的，在 `moves.json` 的 `units` 里写对照。动画名写错会直接报错，并列出这个模型有哪些动画。
3. 依次运行下面四条。缓存、工作目录和第三方工具都放在仓库外，没变的部分不会重做。

```bash
node design/units/fetch.mjs <缓存目录> <models_data.json>
node design/units/bake.mjs regions <缓存目录> <工作目录> <spine-core.js>
python design/units/texture.py <工作目录> <realesrgan-ncnn-vulkan 程序>
node design/units/bake.mjs pack <缓存目录> <工作目录> <spine-core.js>
```

需要另外准备，不提交：

- `models_data.json`：Ark-Models 仓库根目录的模型清单。
- `spine-core.js`：spine-runtimes 3.8 分支的 `spine-ts/build/spine-core.js`，只在离线时读模型用。
- Real-ESRGAN 的 ncnn 版（v0.2.5.0），用它自带的 `realesrgan-x4plus-anime` 模型。
- Python 的 Pillow、numpy、scipy。

## 静态半身图

```sh
node design/units/still.mjs design/units/faces.json <定格目录>
python design/units/face.py <定格目录> public/_v024/minigames/pass/media/units/face
```

`still.mjs` 开一个无头浏览器，用游戏里同一套代码把小人的某一刻画成透明底 PNG，牌面图里的动作定格也用它。`face.json` 里写哪些要整只、哪些要单独调取景。

## 动作对照怎么写

`moves.json` 里 `rule` 是各类小人的默认写法，`units` 是单独指定的，`longest` 是每种动作最长几秒（超了整体加快），`hits` 是手写的命中时刻（官方动画里没有攻击事件时用）。

一个动作可以由几段接成：`"Skill_Begin Skill_Loop*1.5 Attack@0.2-0.6"` 表示先放起手，再以 1.5 倍速放循环，最后只取攻击动画的 0.2 到 0.6 秒。带 2、3 的（`idle2`、`attack3`）是换架势以后用的，`turn`、`turn3` 是换过去的过渡。

## 为什么存骨骼，不存每帧的顶点

原计划是每帧存一遍网格顶点。试下来，存骨骼的局部变换再减成关键点，画面一样，体积只有几分之一：大多数骨骼只有转角在变，一个数就够；按转角插值，挥得快的时候手脚也不会缩短。所以采样能用满 30 帧，命中的那一帧不会漏掉。网页里要多算一次骨骼相乘，全场十来个小人也很轻。

官方贴图里一位干员只有约 200 像素高，直接放到手机上是糊的，所以贴图先放大四倍再缩到 3.4 倍，部件重新排紧。

## 文件格式

`<编号>.bin`：两个长度（各 4 字节，小端），然后是压缩过的动作数据，最后是贴图 WebP。动作数据的写法在 `encode.mjs`，读法在 `expedition/js/units/model.js`，要一起改并把两边的版本号加一。
