# 郁闭层 · Canopy

本版基于 xiaoshouji-src-6afb4a9。开屏、登录和账户数据结构沿用原版。新版只替换自定义桌面第二页，调整两页的鱼群效果。

## 使用

从项目根目录运行 `python3 -m http.server 8000`，在浏览器打开 `http://localhost:8000/index.html`。原站部署时保留完整目录结构。进入桌面后左滑，或轻触底部第二个圆点。曾经手动切到基础桌面时，可打开 `index.html?desk=new` 重新启用自定义桌面。

- 第二页为点阵羽翼：左侧一只由约四千个光点组成的翅膀，缓慢呼吸闪烁。手指按住拖动会拨开光点，松开回弹；轻点翅膀或应用名会有涟漪扩散。
- 右侧沿弧线排列一组应用：消息、查手机、相册、日记、论坛、商城、应用，引线指向羽翼。无分组标签。
- 底栏（水线 + 磨砂底栏）在两页都显示。右上角月亮或太阳切换昼夜。用箭头、底部左圆点或在右侧菜单区向右滑返回首页。

## 维护

- 主入口为 `index.html`。鱼群深度、透光、模糊与靠近应用时的衰减见 `fishClarity`、`measureFishZones` 和 `drawFish`。每条鱼都有独立的基础深度和缓慢起伏的游动轨迹。
- `assets/canopy/canopy.js` 定义分组、锚点和手势，`canopy.css` 定义排版。内置 Cormorant Garamond 字体及授权文本。
- 羽翼在 `canopy.js` 的 `buildWing` 中程序化生成：先在离屏画布上画四层羽毛，再按方格采样成点，`frame` 中做弹簧与排斥物理。第一页显示时暂停绘制。旧的三维文件（renderer.js、botany.js、worker.js、occlusion.js、day/night.webp）已不再加载，仅保留在仓库中。
