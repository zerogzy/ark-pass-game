# 收藏品、分队、芯片图标

透明底 192×192 的 webp，放在 `public/_v024/minigames/pass/media/expedition/` 的 `relics/`、`bands/`、`chips/`，文件名就是 id。

- 收藏品：`icons.json` 里写着每件对应哪张官方藏品图，两件不共用一张。般若面和防毒面具没有现成的，按 `mask.json` 的轮廓从星熊的时装立绘、敌人小人里抠。
- 分队：官方分队图案，各期颜色和做旧不一样，统一成银白加冷光。
- 芯片：`chips.py` 自己画的，每枚符号和颜色都不同。

```sh
python design/icons/bake.py <藏品图目录> <分队图目录> <立绘目录> <小人定格目录> public/_v024/minigames/pass/media/expedition
```

藏品图、立绘用 `design/cards/fetch.mjs` 取，小人定格用 `design/units/still.mjs` 画。加一件收藏品，就在 `icons.json` 里挑一张没用过的藏品图。
