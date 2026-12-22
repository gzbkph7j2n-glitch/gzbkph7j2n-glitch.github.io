# 小屋（assets/cottage）素材与代码来源

## 代码结构参考 —— Birthday Café Template（MIT）

`src/cottage3d.src.js` 的剖面房间、点物件镜头飞近、站点与「下一站」的做法，以及 `stations.js` 里 7 个站点的交互（吹蜡烛、拍立得贴纸、撕卡套翻小卡、扭蛋刮券、胶卷、留言墙、封蜡信）参考了
[cesiqoo814-png/birthday-cafe-template](https://github.com/cesiqoo814-png/birthday-cafe-template)（MIT）。原许可证全文：

```
MIT License

Copyright (c) 2026 cesiqoo814-png and Birthday Café Template contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## three.js（MIT）

`cottage3d.js` 是用 esbuild 打包的 `src/cottage3d.src.js`，内含 three.js r170 及其 GLTFLoader、RoomEnvironment、meshopt 解码器（MIT，© 2010-2024 three.js authors；meshoptimizer © Arseny Kapoulkine，MIT）。
重新打包：在装有 `three@0.170.0` 与 `esbuild` 的目录里运行
`NODE_PATH=./node_modules npx esbuild assets/cottage/src/cottage3d.src.js --bundle --minify --format=esm --target=es2020 --legal-comments=inline --outfile=assets/cottage/cottage3d.js`

## 模型 —— Poly Haven（CC0 1.0）

`glb/` 里的 27 个模型取自 [Poly Haven](https://polyhaven.com)，以 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 发布（[授权说明](https://polyhaven.com/license)）。
这里用的是 1k glTF 经 gltf-transform 压缩的版本（meshopt 几何、WebP 贴图缩到 512/256px，部分植物合集按子物体拆开摆放，沙发与抱枕在场景里换成亚麻色）。

| 文件 | 原始页面 |
| --- | --- |
| `ArmChair_01.glb` | [ArmChair_01](https://polyhaven.com/a/ArmChair_01) |
| `ClassicNightstand_01.glb` | [ClassicNightstand_01](https://polyhaven.com/a/ClassicNightstand_01) |
| `Rockingchair_01.glb` | [Rockingchair_01](https://polyhaven.com/a/Rockingchair_01) |
| `anthurium_botany_01.glb` | [anthurium_botany_01](https://polyhaven.com/a/anthurium_botany_01) |
| `calathea_orbifolia_01.glb` | [calathea_orbifolia_01](https://polyhaven.com/a/calathea_orbifolia_01) |
| `ceramic_vase_03.glb` | [ceramic_vase_03](https://polyhaven.com/a/ceramic_vase_03) |
| `coffee_table_round_01.glb` | [coffee_table_round_01](https://polyhaven.com/a/coffee_table_round_01) |
| `fern_02.glb` | [fern_02](https://polyhaven.com/a/fern_02) |
| `hanging_picture_frame_01.glb` | [hanging_picture_frame_01](https://polyhaven.com/a/hanging_picture_frame_01) |
| `pachira_aquatica_01.glb` | [pachira_aquatica_01](https://polyhaven.com/a/pachira_aquatica_01) |
| `planter_box_01.glb` | [planter_box_01](https://polyhaven.com/a/planter_box_01) |
| `planter_pot_clay.glb` | [planter_pot_clay](https://polyhaven.com/a/planter_pot_clay) |
| `potted_plant_01.glb` | [potted_plant_01](https://polyhaven.com/a/potted_plant_01) |
| `potted_plant_02.glb` | [potted_plant_02](https://polyhaven.com/a/potted_plant_02) |
| `potted_plant_04.glb` | [potted_plant_04](https://polyhaven.com/a/potted_plant_04) |
| `round_wooden_table_02.glb` | [round_wooden_table_02](https://polyhaven.com/a/round_wooden_table_02) |
| `shrub_03.glb` | [shrub_03](https://polyhaven.com/a/shrub_03) |
| `shrub_sorrel_01.glb` | [shrub_sorrel_01](https://polyhaven.com/a/shrub_sorrel_01) |
| `side_table_01.glb` | [side_table_01](https://polyhaven.com/a/side_table_01) |
| `sofa_03.glb` | [sofa_03](https://polyhaven.com/a/sofa_03) |
| `throw_pillows_01.glb` | [throw_pillows_01](https://polyhaven.com/a/throw_pillows_01) |
| `vintage_day_bed.glb` | [vintage_day_bed](https://polyhaven.com/a/vintage_day_bed) |
| `vintage_oil_lamp.glb` | [vintage_oil_lamp](https://polyhaven.com/a/vintage_oil_lamp) |
| `wicker_basket_01.glb` | [wicker_basket_01](https://polyhaven.com/a/wicker_basket_01) |
| `wooden_bookshelf_worn.glb` | [wooden_bookshelf_worn](https://polyhaven.com/a/wooden_bookshelf_worn) |
| `wooden_lantern_01.glb` | [wooden_lantern_01](https://polyhaven.com/a/wooden_lantern_01) |
| `wooden_stool_02.glb` | [wooden_stool_02](https://polyhaven.com/a/wooden_stool_02) |

房子本身（墙、窗、楼梯、屋顶、地台）、常春藤与吊盆的叶子、草丛、站点占位物（蛋糕、相机、小卡、扭蛋机、胶卷、便签墙、信箱）和所有贴图都是代码画出来的，随本仓库一起发布。

## 手写体 —— 霞鹜文楷屏幕阅读版（SIL OFL 1.1）

`fonts/wenkai.woff2` 是 [LXGW WenKai Screen](https://github.com/lxgw/LxgwWenKai-Screen)（© LXGW、The Klee Project Authors）的常用字子集（约 4200 字，取自 birthday-cafe-template 附带的子集），
以 SIL Open Font License 1.1 发布，许可全文见 `fonts/OFL-LXGW-WenKai-Screen.txt`。用在便签、信、小卡背面、券名和屋里便签/插牌的字上，打开小屋时才下载。

站点里的蛋糕、相机、扭蛋机、信箱、贴纸、胶卷暗盒都是 SVG/CSS 画的，随本仓库一起发布。

## 信箱照片 —— Unsplash（Unsplash License）

站点 07 信箱用的是真实照片，不是 AI 生成图。两张都以 [Unsplash License](https://unsplash.com/license) 发布（可免费商用、可修改，不要求署名，这里仍注明作者）。

| 文件 | 来源 | 作者 | 怎么处理的 |
| --- | --- | --- | --- |
| `img/mailbox-body.webp` `img/mailbox-door.webp` `img/mailbox-inside.webp` `img/mailbox-flag.webp` `img/mailbox-bracket.webp` | [A weathered U.S. mailbox with a red flag](https://unsplash.com/photos/a-weathered-us-mailbox-with-a-red-flag-tymCDkkgj5k) | [Alex Shuper](https://unsplash.com/@alexshuperart) | 抠掉背景（底部木桩渐隐），拆成箱体 / 前门 / 小旗 / 旗座四层，小旗原位置按瓦楞纹逐行补齐；原照片名牌上的字已模糊掉，改由页面叠一张写角色名的小纸签；`inside` 是按门的轮廓画的箱内阴影（不是照片） |
| `img/mailbox3d-front.webp` `img/mailbox3d-side.webp` `img/mailbox3d-flag.webp` | 同上 | Alex Shuper | 3D 信箱的贴图：前门正面、从侧面拉平做成可平铺的瓦楞纹、抠出的红旗 |
| `img/mailbox3d-post.webp` | [Black US mailbox on a wooden post in tall grass](https://unsplash.com/photos/black-us-mailbox-on-a-wooden-post-in-tall-grass-8cm8L8Q9ZqM) | [Fachrizal Maulana](https://unsplash.com/@fachrizalm) | 只取了木柱那一段做 3D 木柱贴图 |

3D 信箱的形体（拱顶箱身、前门、可转的小旗、木柱、托板）仍在 `src/cottage3d.src.js` 里用代码搭，贴图全部来自上面的照片。
没有用现成的扫描 glb：找到的手工 PBR 信箱（plaggy 的 CC0 Mailbox，Sketchfab / Sellfy）都要登录或邮件领取才能下载；能直接下载的几个「CC0 信箱」页面（mint.gg、3dassets.dev 等）注明是 AI 生成的，按要求不用。
