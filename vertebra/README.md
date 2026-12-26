# 预设 · 脊骨显影 1.2

内置白咪饭《如果你懂得我 2.0》的两份预设：年下版（97 条自定义规则）和年上版（87 条自定义规则），各含 21 个系统占位项和 9 个原始分组。保留原始顺序、备注、参数与默认状态，条目可分别开关，分组也可单独暂停。

点顶部预设名（如「如果你懂得我 2.0 · 年下版 ⌄」）打开「内置预设」，点另一份即可切换。两份预设各自保存开关、分组与页码，互不影响；下次打开会回到上次使用的那份。分组目录和「预设与导出」里也有「切换预设」入口。

## 直接使用

解压后，在小手机的「应用 → 从文件安装」中选择根目录的 `index.html`。也可以用浏览器打开这个文件。所有运行素材已经内嵌，使用时无需启动服务器。

点名称放大对应骨节，再点一次看原文。点方框切换条目，上下滑动翻页。左上角切换分组，右下角打开可搜索的全量列表。导出在「内置预设 → 预设与导出」里，导出的是当前那份预设。

小手机通过 SC.storage 保存选择，独立浏览器使用本地存储。两处不共享数据。安装包使用内置默认值，不含个人使用记录。此应用独立管理预设，未接入聊天提示词。

## 修改和构建

保留目录结构，用 Python 3 在本目录执行以下命令。构建只使用标准库，会覆盖根目录的 `index.html`。

```sh
python3 build.py
```

| 文件 | 用途 |
| --- | --- |
| src/template.html | 页面结构与打包占位符 |
| src/style.css | 布局、日夜配色与不同屏宽适配 |
| src/logic.js | 条目、分组、检索、读写和导出 |
| src/draw.js | 骨节绘制、局部放大、翻页与开关反馈 |
| src/app.json | 小手机应用信息和权限 |
| data/nianxia.nuopreset.json | 年下版完整原始预设 |
| data/nianshang.nuopreset.json | 年上版完整原始预设 |
| assets/ | 骨节图集、应用图标、字体子集与字体许可 |
| tools/ | 可选的骨节图集和图标生成源码 |
| tests/ | 开关与手势回归测试 |

两份预设的差异集中在 logic.js 顶部的 PRESETS：存储键、第 4 组名称（年下活人感 / 年上活人感）、按块序号的简称（两份的块序号不同）和导出文件名。如再加预设，在 PRESETS 里加一项、在模板加一个 JSON 数据块，并在 tests/switches.cjs 的 EXPECT 里写明分组条目数。预设正文和备注会随安装文件一起分发。

## 测试

在项目根目录用 Node.js 执行。开关测试无需安装依赖，对两份预设分别核对嵌入数据、分组结构与简称，逐条切换（年下版 118 个、年上版 108 个条目），检查默认状态完整恢复，并确认两份预设的存储互不串改。

```sh
node tests/switches.cjs
```

手势测试使用简化的单格图集和模拟触控事件，检查静置、长按、横拖、点按放大、开关反馈及翻页。可选依赖见 package.json。

```sh
npm install
node tests/gestures.cjs
```

## 可选的素材重绘

日常修改不用重绘。要改变骨节造型，可在安装上述 Node.js 依赖并具备支持 OpenMP 的 g++ 后，在项目根目录按下面的命令生成图集与图标。生成结果先写入 tools 目录，确认后再复制到 assets 并重新构建。

```sh
cd tools
mkdir -p tiles seq
g++ -std=gnu++17 -O3 -ffast-math -fopenmp atlas.cpp -o atlas
./atlas
node assemble.cjs
g++ -std=gnu++17 -O3 -ffast-math -fopenmp model.cpp -o model
./model 0 1 1
node logo.cjs
cp x.webp app-icon.png ../assets/
cd ..
python3 build.py
```

## 在小手机岛屿（第三页）里

仓库里这个目录直接作为第三页岛 12 号「预设 VERTEBRA」打开：`vertebra/index.html?embed=phone&theme=day|night`。embed 模式下左上角多一个磨砂返回键，点它会 `postMessage('vertebra:close')` 回到岛；启动完成会发 `vertebra:ready`。岛上同源 iframe 用浏览器本地存储保存选择（与「冒险」相同），和「从文件安装」的副本不共享数据。
