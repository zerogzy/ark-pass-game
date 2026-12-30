# 远征牌面图

每张牌一张竖图，放在 `public/_v024/minigames/pass/media/expedition/cards/<牌 id>.webp`，600×800（复杂的降到 552 或 504 宽），单张不超过 40 KB，打开到哪张才下载哪张。

手牌条只显示牌面 7%–50% 高的一条横带（大约 70×40 点），所以脸、武器、技能标志都压在上半张。

## 怎么做一张

配方在 `recipes/<干员>.json`，一行一张：`{"kind": "attack|skill|power", "layers": [从后往前]}`。攻击是红底斜纹，技巧是青蓝底横线，持续是金紫底圆环。

| 图层 | 写法 |
|---|---|
| 立绘、插图、背景、技能图标 | `["art/名", 中心横 %, 中心纵 %, 取景宽 %, 选项]`，按原图百分比 |
| 小人定格 | `["pose/名", 牌面中线 %, 头顶 %, 占牌宽 %, 选项]` |
| 官方藏品图 | `["items/名", 中心横 %, 中心纵 %, 占牌宽 %, 选项]` |
| 光效 | `["fx:slash", {参数}]`，全部光效在 `effects.py` |

选项有 `halo`（描边光）、`flip`、`turn`、`tone` 加 `dye`（染色）、`blur`、`streak`、`keep`（只留一边）、`alpha`、`glyph`（技能图标当发光标志）。

立绘的短名在 `arts.json`，小人定格的任务单在 `poses.json`。

## 重做

素材、放大工具、Python 环境都放在仓库外面。Python 要 numpy、Pillow、scipy；放大用 Real-ESRGAN 的 `realesrgan-ncnn-vulkan`。

```sh
node design/cards/fetch.mjs <素材目录>
node design/units/still.mjs design/cards/poses.json <工作目录>/pose
python design/cards/bake.py <素材目录> <工作目录> <放大程序> public/_v024/minigames/pass/media/expedition/cards [牌 id 开头 …]
node design/cards/check.mjs
```

`bake.py` 只重做配方变过的牌。`check.mjs` 按真牌表对图：缺图、多图、超重都会报。加了新牌，就在对应的配方里加一行再跑一遍。

## 约束

- 同一位干员的牌不能有两张看起来差不多；技能牌要露出那个技能的标志或动作；联动牌两个人都要入画。
- 剧情插图里认不准是谁的不用，免得把别人画成这位干员。
- 泳装时装只取脸和场景。

## 窄条焦点

手机横屏时手牌只露一条 2.4:1 的横幅。每张该露哪一段写在 `expedition/js/card-focus.js` 的 `FOCUS` 里：数字是横条中线在牌面高度的百分之几，主体太小时写成 `[焦点, 放大倍数]`；和默认的 30 差不到 1 的不写。

加牌或重做牌面后，把牌按这个比例裁一遍看看：脸、武器或主体的中心应该落在横条里。
