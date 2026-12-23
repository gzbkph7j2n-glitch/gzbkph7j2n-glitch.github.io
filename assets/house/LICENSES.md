# 栖居 · DWELL（assets/house）素材与代码来源

所有第三方素材均为 CC0（公共领域）或 MIT，可自由使用、修改、再分发。

## 3D 家具、植物、器物 —— Poly Haven（CC0 1.0）
来源 https://polyhaven.com/models ，作者见各模型页面（Poly Haven 团队及贡献者）。已用 gltf-transform 合并、降采样贴图并转 webp、Meshopt 压缩（`glb/`）：
ClassicNightstand_01、GothicBed_01、Ottoman_01、Rockingchair_01、Sofa_01、anthurium_botany_01、calathea_orbifolia_01、ceramic_vase_03、dining_chair_02、drawer_cabinet、electric_stove、fern_02、flower_gazania、mid_century_lounge_chair、modern_arm_chair_01、modern_ceiling_lamp_01、modern_coffee_table_01、ornate_mirror_01、outdoor_table_chair_set_01、planter_box_01、planter_pot_clay、potted_plant_01、potted_plant_02、potted_plant_04、shrub_02、shrub_03、side_table_01、small_wooden_table_01、standing_picture_frame_01、tea_set_01、vintage_electric_kettle、vintage_oil_lamp、watering_can_metal_01、wooden_bookshelf_worn、wooden_bowl_01、wooden_table_02。
许可：https://polyhaven.com/license （CC0）。

## 材质贴图 —— Poly Haven Textures（CC0 1.0）
`tex/`：grey_roof_tiles、herringbone_parquet、interior_tiles、leafy_grass、long_white_tiles、marble_01、oak_veneer_01、painted_plaster_wall、plastered_wall_04、precast_stone_paving、white_oak_veneer（漫反射 _d / 法线 _n / 粗糙度 _r）。
改动：缩到 512–1024px、转 webp；部分贴图做了调色（墙面灰泥提亮偏暖白、屋顶瓦压成石墨灰、草地降饱和、木地板调成浅橡木色），以统一阳光房的色调。

## 环境光 HDRI —— Poly Haven（CC0 1.0）
`env/day.*` = **meadow_2**（Greg Zaal），`env/night.*` = **rogland_clear_night**（Greg Zaal）。缩小为 1k HDR，另存 webp 作天空背景；夜景做了降曝光与偏蓝调色。

## 角色 —— Quaternius（CC0 1.0）
- **Universal Base Characters**（https://quaternius.com/packs/universalbasecharacters.html ）：男女基础人体、发型、五官。
- **Modular Character Outfits – Fantasy**（https://quaternius.com/packs/modularcharacteroutfitsfantasy.html ）：上衣/下装/鞋子模块（`chr/wardrobe.glb`）。改动：为了更像日常服装，运行时把原贴图转成灰度（保留布纹褶皱）再染成现代中性色（燕麦白、雾灰、炭灰、藏青、驼色、牛仔蓝、卡其等），并隐藏明显的奇幻部件（披肩、护腕、护膝）。
- **Universal Animation Library** 1 与 2（https://quaternius.com/packs/universalanimationlibrary.html ）：走、站、坐、躺、拿取、挥手等动作，重定向到基础人体骨骼后合并为 `chr/anim.glb`。
许可：CC0（https://quaternius.com 各页面注明 "CC0 / Public Domain"）。

## 代码 —— three.js（MIT）
`house3d.js` 内打包了 three.js（https://github.com/mrdoob/three.js ，Copyright © 2010–2026 three.js authors，MIT License）及其 addons（GLTFLoader、Meshopt 解码、RGBELoader、SkeletonUtils）。MIT 许可全文：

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
建筑（阳光房、墙、楼梯、窗框）、寻路、角色日程、界面均为本项目原创代码（`src/`）。
