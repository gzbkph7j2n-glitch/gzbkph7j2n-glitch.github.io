# 栖居 · DWELL（assets/house）素材与代码来源

所有第三方素材均为 CC0（公共领域）或 MIT，可自由使用、修改、再分发。人物模型为 AI 生成（Mint.gg，CC0）。

## 3D 家具、植物、器物 —— Poly Haven（CC0 1.0）
来源 https://polyhaven.com/models ，作者见各模型页面（Poly Haven 团队及贡献者）。已用 gltf-transform 合并、降采样贴图并转 webp、Meshopt 压缩（`glb/`）：
ClassicNightstand_01、GothicBed_01、Ottoman_01、Rockingchair_01、Sofa_01、anthurium_botany_01、calathea_orbifolia_01、ceramic_vase_03、dining_chair_02、drawer_cabinet、electric_stove、fern_02、flower_gazania、mid_century_lounge_chair、modern_arm_chair_01、modern_ceiling_lamp_01、modern_coffee_table_01、ornate_mirror_01、outdoor_table_chair_set_01、planter_box_01、planter_pot_clay、potted_plant_01、potted_plant_02、potted_plant_04、shrub_02、shrub_03、side_table_01、small_wooden_table_01、standing_picture_frame_01、tea_set_01、vintage_electric_kettle、vintage_oil_lamp、watering_can_metal_01、wooden_bookshelf_worn、wooden_bowl_01、wooden_table_02。
许可：https://polyhaven.com/license （CC0）。

## 材质贴图 —— Poly Haven Textures（CC0 1.0）
`tex/`：grey_roof_tiles、herringbone_parquet、interior_tiles、leafy_grass、long_white_tiles、marble_01、oak_veneer_01、painted_plaster_wall、plastered_wall_04、precast_stone_paving、white_oak_veneer（漫反射 _d / 法线 _n / 粗糙度 _r）。
改动：缩到 512–1024px、转 webp；部分贴图做了调色（墙面灰泥提亮偏暖白、屋顶瓦压成石墨灰、草地降饱和、木地板调成浅橡木色），以统一阳光房的色调。

## 环境光 HDRI —— Poly Haven（CC0 1.0）
`env/day.*` = **meadow_2**（Greg Zaal），`env/night.*` = **rogland_clear_night**（Greg Zaal）。缩小为 1k HDR，另存 webp 作天空背景；夜景做了降曝光与偏蓝调色。

## Q 版人物外形（v4 起）—— Mint.gg 免费 3D 模型（CC0 1.0，AI 生成）
来源 https://mint.gg/free-3d-models ，Mint.gg 用 AI 生成的模型库，标注为 CC0（公共领域，可商用、可修改、无需署名；这里仍注明来源与 AI 生成）。
| 文件 | 造型 | 原模型页 |
|---|---|---|
| `chr/m_hoodie.*` | 连帽卫衣女孩 | https://mint.gg/free-3d-models/chibi-girl-in-hoodie |
| `chr/m_maid.*` | 女仆 | https://mint.gg/free-3d-models/chibi-anime-maid |
| `chr/m_boy.*` | 卫衣男孩 | https://mint.gg/free-3d-models/chibi-boy-character |
| `chr/m_cat.*` | 猫耳斗篷 | https://mint.gg/free-3d-models/chibi-anime-catgirl |
| `chr/m_magic.*` | 魔法少女 | https://mint.gg/free-3d-models/chibi-anime-magical-girl |
| `chr/m_key.*` | 雨衣挂件 | https://mint.gg/free-3d-models/chibi-anime-girl-keychain |
| `chr/m_girl2.*` | 小黄裙 | https://mint.gg/free-3d-models/cute-chibi-girl-character |
| `chr/m_boy2.*` | 背带裤男孩 | https://mint.gg/free-3d-models/cute-chibi-boy-character |

改动：减面到约 1.1–1.2 万三角；删掉女仆手里的托盘和背后的扁片、魔法少女的魔杖、挂件顶上的钥匙扣挂环（在帽顶水平切掉）、小黄裙脚下的白色底座；
自动蒙皮到下面的 KayKit 骨架（按顶点到骨段距离、头部和头发刚性跟头骨、鞋跟脚骨）；贴图降到 1024（颜色）/ 512（法线）并转 webp；Meshopt 压缩。
`m_<id>_mask.png` 是本项目生成的部位遮罩（头发/上衣/下装/鞋/瞳/皮肤/配饰），`m_<id>_t.webp` 是本项目渲染的缩略图，用于捏人页换色和选造型。
v3 的代码生成人物（`src/chars.js` 里的旋转体/发片）已被替换。

## Q 版人物骨架与动作 —— KayKit Character Pack: Adventures 1.0（Kay Lousberg，CC0 1.0）
来源 https://kaylousberg.itch.io/kaykit-adventurers ，仓库 https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0 （作者 Kay Lousberg，www.kaylousberg.com）。
许可：CC0 1.0（https://creativecommons.org/publicdomain/zero/1.0/ ）。原包 LICENSE.txt："This content is free to use in personal, educational and commercial projects."（署名非必须，这里注明作者）。
- `chr/rig.glb`：只保留原包 Rogue 角色的骨架节点（去掉了全部网格、蒙皮、贴图和 IK 控制骨），约 4 KB。运行时按每个造型的关节点把骨头摆到模型姿势再绑定。
- `chr/anim.glb`：同一包里自带的动作（Idle、Walking_A/B、Running_A、Sit_Chair_Idle/Down、Sit_Floor_Idle、Lie_Idle/Down、Interact、Use_Item、PickUp、Cheer、Unarmed_Idle），删掉 IK 控制骨轨道后重采样、Meshopt 压缩。运行时只用旋转轨道和按腿长缩放的骨盆位移，所以各造型保持原比例。

栖居设置（右上角 ···）底部有一行署名：人物模型 Mint.gg · CC0（AI 生成）/ 骨架与动作 KayKit · Kay Lousberg · CC0 / 家具·贴图·天空 Poly Haven · CC0 / three.js · MIT。

## 代码 —— three.js（MIT）
`house3d.js` 内打包了 three.js（https://github.com/mrdoob/three.js ，Copyright © 2010–2026 three.js authors，MIT License）及其 addons（GLTFLoader、Meshopt 解码、RGBELoader、SkeletonUtils、BufferGeometryUtils）。MIT 许可全文：

```
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## 自写部分
建筑（阳光房、墙、楼梯、窗框）、寻路、角色日程、人物换色着色器、界面均为本项目原创代码（`src/`）。
