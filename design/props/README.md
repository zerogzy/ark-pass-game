# 物件和自建的收藏品

房间里能动的物件，以及官方没有对应图的 45 件收藏品，都在这里建模、离线渲染成透明底图片。

- `kit.js`：材质、常用形状。`furniture.js`、`rooms-a.js`、`rooms-b.js`、`rooms-c.js` 是房间物件，`gear.js`、`keepsakes.js`、`trinkets.js` 是收藏品。
- 每件是一个函数，返回 `{ model, from, flat, frame }`：模型、从哪个方向看、要不要正对平视、固定取景。几层要叠放的用同一个 `frame`。
- `shadow.py`：讨债人的三个黑影，用官方剧情立绘的上半身压黑、勾边，不建模。用法写在文件开头。
- `official.json`：直接用官方藏品图放大的几件。

## 重做

three.js 放在仓库外的空目录：`npm install three@0.170.0 --ignore-scripts`。

```sh
node design/props/render.mjs <three目录> props <物件PNG目录>
python design/props/sheet.py <物件PNG目录> 检查.jpg
python design/props/bake.py <物件PNG目录> <藏品图目录> <工作目录> <放大程序> public/_v024/minigames/pass/media/expedition/props

node design/props/render.mjs <three目录> relics <收藏品PNG目录>
```

收藏品的 PNG 目录交给 `design/icons/bake.py` 的「模型图目录」。两个目录不要混用，`bake.py` 会把目录里的图全部输出。
