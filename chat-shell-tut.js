/* 聊天外壳 · 美化页「代码解读教程」数据（列表 / 朋友圈 / 通讯录 / 我的）
   由 chat-shell.js 的 pBeautify 读取 window.CCS_TUT 渲染；没有这个文件时退回旧的 4 句说明。
   类名全部对照 chat-shell.js 的 rList / rMoments / rContacts / rMe 与 chat-shell.css 核对过。
   tree：[缩进层级, 选择器, 说明]；vars：[变量, 默认值, 说明]；ex：{t 效果, css, n:[[属性, 解读]]}；pits：[标题, 说明] */
(function(){
'use strict';
const L='#ccsShell .ccs-page[data-p="list"]',M='#ccsShell .ccs-page[data-p="moments"]',C='#ccsShell .ccs-page[data-p="contacts"]',ME='#ccsShell .ccs-page[data-p="me"]';

/* 四页共用的变量（定义在 #ccsShell 上，夜间模式由 #phoneViewport.night-mode #ccsShell 整组换掉） */
const VARS=[
 ['--bg','#f3f3f0 / 夜 #0d0e0d','页面底色，也用在未读气泡的字色'],
 ['--card','#fbfbf9 / 夜 #171817','卡片、框、按钮的底色'],
 ['--card2','#efefeb / 夜 #1f201f','没有头像图时头像的底色、按下去的颜色'],
 ['--ink','#161616 / 夜 #ebebe7','主文字色（名字、标题）'],
 ['--ink2','#5b5b57 / 夜 #a6a6a1','次文字色（消息预览、简介）'],
 ['--ink3','#9a9a95 / 夜 #686864','最淡的字（时间、英文副行、页脚）'],
 ['--line','rgba(22,22,22,.13)','框和按钮的细描边'],
 ['--hair','rgba(22,22,22,.075)','行与行之间更细的分隔线'],
 ['--acc','#1c1c1e / 夜 #e5e5ea','强调色：底栏选中小圆点、英文副行左边那条竖线、搜索高亮'],
 ['--glass','rgba(250,250,248,.74)','底栏和圆按钮的半透明底（配合 backdrop-filter 出磨砂）'],
 ['--cn','-apple-system,"PingFang SC",…','中文正文字体'],
 ['--cnserif','"Noto Serif SC","Songti SC",…','中文衬线体（没图时头像里的首字）'],
 ['--serif','"Cormorant Garamond",…','英文衬线体（英文副行、页脚斜体）'],
 ['--script','"Great Vibes",…','花体（列表页大标题）']];

const PITS=[
 ['选择器一定要带页面前缀','四页的自定义 CSS 最后会拼在同一个 &lt;style&gt; 里同时生效。只写 <code>.ccs-av{…}</code> 会把四页加上弹窗里的头像全改掉；写成 <code>#ccsShell .ccs-page[data-p="这一页"] .ccs-av{…}</code> 才只改这一页。'],
 ['写了没反应：优先级不够','原样式在 chat-shell.css 里，它排在你的 CSS 后面加载，所以「一样强」的选择器会输给它。解决办法按顺序试：① 前面加上 <code>#phoneViewport</code>，写成 <code>#phoneViewport #ccsShell .ccs-page[data-p="…"] …</code>，多一个 id 基本就赢了；② 还不行再在那一个属性后面加 <code>!important</code>。'],
 ['!important 什么时候必须加','三种情况：① 改整页的 background（上面的「背景颜色 / 背景图片」选项是带 !important 写进去的）；② 按钮的 font-size、background、border（原样式本身带 !important，比如 .ccs-btn、.ccs-mini、.ccs-btabs）；③ 和一行行内 style 抢，比如左滑「美化这一行」设置过的行。其余情况先别加，加多了以后自己也改不动。'],
 ['夜间模式要单独写一份','夜间时 #phoneViewport 上会多一个 <code>night-mode</code> 类，原样式用 <code>#phoneViewport.night-mode #ccsShell{--bg:…;--ink:…}</code> 换掉整组颜色。你在页面上写死的颜色（比如 <code>--card:#fff</code>）夜里不会自己变，需要再写一条 <code>#phoneViewport.night-mode #ccsShell .ccs-page[data-p="…"]{…}</code> 改回深色。'],
 ['改了 --ink 文字没变色','文字颜色是在 #ccsShell 上用 color:var(--ink) 算好往下继承的，你在 .ccs-page 上改 --ink，用到 var(--ink) 的地方会变，但靠继承的文字不会。同一条规则里再加一句 <code>color:var(--ink);</code> 就都跟上了。'],
 ['图片链接','<code>url("https://…")</code> 两边加引号；链接必须是 https、能直接打开图片本身（不是网页）。图床防盗链的图在这里会是空白。本地图片不要转 base64 塞进 CSS，太大会挤爆存储，用上面「背景图片 → 选择」上传。'],
 ['字体与 @import','<code>@import</code> 在这里不生效（它必须写在样式表最开头，而你的 CSS 是接在后面的）。要用网络字体，写 <code>@font-face{font-family:"名字";src:url("https://….woff2")}</code>，再在 font-family 里用这个名字；手机上本来就有的字体（PingFang SC、Songti SC 等）直接写名字就行。'],
 ['改坏了怎么恢复','清空上面的输入框再点「应用 CSS」就是去掉全部自定义；或者点页面最下面「恢复默认美化」，只清这一页的背景、开关和 CSS，不会动聊天和资料。也可以每段末尾加 <code>/* */</code> 把整段注释掉试差别。'],
 ['怎么找到某个东西的类名','先看上面「结构」那一节；还找不到，在电脑浏览器打开小手机，对着那个东西右键 →「检查」，高亮的那一行 class="…" 里就是类名，前面写个点 . 就能当选择器。']];

window.CCS_TUT={
vars:VARS,pits:PITS,
list:{
 intro:'列表页 = 页头 + 搜索框 + 「置顶 / 普通」两个圆角框，框里每一行是一个聊天。下面的类名都能直接写进选择器。',
 tree:[
  [0,'#ccsShell','整个聊天外壳；头像形状、英文副行等开关以 data-avl / data-en / data-script 属性写在它上面'],
  [1,'.ccs-main','四个页面轮流放进这里'],
  [2,'.ccs-page.ccs-scroll[data-p="list"]','列表整页（可滚动），「背景图片 / 背景颜色」铺在这里'],
  [3,'header.ccs-hd','页头一整行'],
  [4,'.ccs-circ','左边返回、右边 ＋ 两个圆按钮'],
  [4,'.ccs-ttl > i / small','花体英文大标题 / 下面一行中文小字'],
  [3,'label.ccs-search > input / em','搜索框 / 右边拉丁小字 Quaere'],
  [3,'#ccsListBody','置顶区和普通区都在这里面'],
  [4,'.ccs-sec > span / em','分节标题「I · 置顶」/ 右边拉丁小字'],
  [4,'.ccs-box','置顶框、普通框（圆角卡片，透明度由 --box-a 控制）'],
  [5,'.ccs-sw','一行的外层，负责左滑；滑开时多一个 .open'],
  [6,'.ccs-acts > button[data-sw]','左滑露出来的四个按钮：clear / skin / pin / hide'],
  [6,'.ccs-row','一行聊天本体；单独美化过的行多一个 .skinned'],
  [7,'.ccs-av','头像；有图时图片是它的背景，没图时里面是 b（名字首字）'],
  [7,'.ccs-rm','头像右边的文字区'],
  [8,'.ccs-r1 > b / em.ccs-blk / time','名字 / 「已拉黑」小标 / 时间'],
  [8,'.ccs-r2 > p / i.ccs-un','最后一条消息 / 未读数气泡'],
  [8,'.ccs-r3','英文副行（左边那条竖线是 border-left）'],
  [4,'button.ccs-hidlink','「已隐藏 N 个聊天」入口'],
  [3,'p.ccs-foot','页底一行斜体小字'],
  [1,'nav.ccs-tabbar > button(.on)','底部四个标签（四页共用，不在 .ccs-page 里面）']],
 vars:[['--box-a','0.86','框和行的不透明度，0 全透明 – 1 不透明；上面「框的透明度」滑块改的就是它']],
 ex:[
  {t:'整页换成渐变底色，两个框变成半透明磨砂',css:
`${L}{
  background:linear-gradient(160deg,#e9e7e1,#c9cec6)!important;
}
${L} .ccs-box{
  background:rgba(255,255,255,.35);
  backdrop-filter:blur(16px) saturate(1.4);
  -webkit-backdrop-filter:blur(16px) saturate(1.4);
  border-color:transparent;
}
${L} .ccs-row{ background:color-mix(in srgb,var(--card) 25%,transparent); }
${L} .ccs-sw:not(.open) .ccs-acts{ opacity:0; }`,
   n:[['background:linear-gradient(160deg,…)','整页背景换成斜向渐变：160deg 是方向，后面两个颜色是起点和终点。带 !important 是因为「背景颜色」选项也是带 !important 写的'],
    ['.ccs-box 的 background:rgba(255,255,255,.35)','框本身的底色：白色、35% 不透明。最后一个数调大更白、调小更透'],
    ['已经设了背景图片？','第一段整页渐变会把图片盖掉（background 简写会把背景图一起重置），这时只复制从 .ccs-box 开始的后三段'],
    ['backdrop-filter:blur(16px) saturate(1.4)','把框「后面」的内容模糊 16px、颜色饱和度提到 1.4 倍，这就是磨砂。数字越大越糊；背景是纯色时看不出来，换成图片最明显'],
    ['-webkit-backdrop-filter','同一句再写一遍给 iPhone 的 Safari，不写的话 iPhone 上没有磨砂'],
    ['border-color:transparent','把框的细描边藏掉，只剩磨砂'],
    ['.ccs-row 的 color-mix(in srgb,var(--card) 25%,transparent)','每一行原本是不透明的（为了盖住左滑按钮），会把框的磨砂挡住。这里把行的底色改成「25% 卡片色 + 75% 透明」，行就透了；用 var(--card) 夜里会自动变深。别图省事把 --bg 改成 transparent，未读数的字色用的就是 --bg，会跟着消失'],
    ['.ccs-sw:not(.open) .ccs-acts{opacity:0}','行透明以后，后面的左滑按钮会露出来，所以没滑开时把它们藏起来；滑开（.open）后照常显示']]},
  {t:'框和头像改圆角',css:
`${L} .ccs-box{ border-radius:30px; }
#phoneViewport ${L} .ccs-row .ccs-av{
  border-radius:14px;
}`,
   n:[['border-radius:30px','圆角半径。0 是直角，数越大越圆；框高度的一半以上就成了胶囊形'],
    ['#phoneViewport 前缀','「头像形状」选项（拱门 / 方形）的原样式是 #ccsShell[data-avl=…] .ccs-page[data-p="list"] .ccs-row .ccs-av，和不加前缀的写法一样强，而原样式排在后面会赢。前面多一个 #phoneViewport 就压过它'],
    ['border-radius:14px','头像 46px 见方，14px 是圆角方块；23px（宽的一半）就是正圆']]},
  {t:'未读数气泡换颜色（以及聊天页的对话气泡）',css:
`${L} .ccs-un{
  background:#b4342f;
  color:#fff;
  border-radius:6px;
}
/* 对话页的气泡不在 #ccsShell 里，选择器从 .scv 开始 */
#phoneViewport .scv[data-bub="ink"]{
  --me:#4a3f35; --met:#fff;
  --th:#efe9df; --tht:#2a2a2a;
}`,
   n:[['.ccs-un background / color','未读数小气泡的底色和数字颜色，默认是 --ink 底、--bg 字（黑底白字）'],
    ['border-radius:6px','默认 9px（高度 18px 的一半）是胶囊；改小变成小方块'],
    ['.scv[data-bub="ink"]','对话页的气泡由 chat-convo 画，最外层是 .scv，data-bub 是对话设置里选的气泡样式：ink 墨色（默认）/ moss / pale / line。这段只改默认的 ink'],
    ['--me / --met','自己发的气泡底色 / 字色'],
    ['--th / --tht','对方气泡底色 / 字色。#phoneViewport 前缀让它在夜间也保持这组颜色；想夜里另配，再写一条 #phoneViewport.night-mode .scv[data-bub="ink"]{…}']]},
  {t:'名字换衬线字体、调字号',css:
`${L} .ccs-r1 b{
  font-family:"Songti SC","Noto Serif SC",serif;
  font-size:17px;
  font-weight:600;
}
${L} .ccs-r2 p{ font-size:12px; letter-spacing:.04em; }`,
   n:[['font-family','按顺序找字体：先找宋体（苹果），没有就找 Noto Serif SC，再没有就用系统衬线体。名字里有空格要加引号'],
    ['font-size:17px','名字字号，默认 15.5px'],
    ['font-weight:600','粗细：400 常规、500 中等、600 半粗、700 粗。字体本身没有这一档时会就近取'],
    ['.ccs-r2 p','名字下面那行消息预览；letter-spacing 是字间距，.04em 等于字号的 4%']]},
  {t:'头像加一圈描边，并带一点阴影',css:
`#phoneViewport ${L} .ccs-row .ccs-av{
  box-shadow:0 0 0 2px var(--card),
             0 0 0 3.5px var(--ink3),
             0 4px 10px rgba(0,0,0,.12);
}`,
   n:[['box-shadow 可以叠几层，用逗号隔开','从里到外画'],
    ['0 0 0 2px var(--card)','前两个 0 是横纵偏移，第三个 0 是模糊，2px 是向外扩：这一层画出一圈 2px 的卡片色「留白」'],
    ['0 0 0 3.5px var(--ink3)','再外面一圈灰线，比上一层多 1.5px，所以看到的线就是 1.5px 粗。想要彩色描边就把 var(--ink3) 换成颜色值'],
    ['0 4px 10px rgba(0,0,0,.12)','往下偏 4px、模糊 10px、12% 黑：一层很淡的投影。不要投影就删掉这一行和上一行末尾的逗号']]},
  {t:'隐藏英文副行的竖线、页脚和搜索框右边的拉丁字',css:
`${L} .ccs-r3{ border-left:0; padding-left:0; }
${L} .ccs-foot,
${L} .ccs-search em{ display:none; }`,
   n:[['border-left:0; padding-left:0','去掉英文副行左边的竖线和它留的空。整行都不要的话用上面的「显示英文副行」开关'],
    ['用逗号把两个选择器写在一起','它们共用后面那组属性'],
    ['display:none','元素直接不画、也不占位置。只想看不见但保留位置用 visibility:hidden']]},
  {t:'夜间模式单独配色（只影响列表页）',css:
`#phoneViewport.night-mode ${L}{
  --card:#1b1d22;
  --ink:#e6e8ee;
  --ink2:#9aa0ab;
  --acc:#8fa3c8;
  color:var(--ink);
}`,
   n:[['#phoneViewport.night-mode','夜间模式时这个类才存在，所以整段只在夜里生效；注意 #phoneViewport 和 .night-mode 中间没有空格（同一个元素）'],
    ['--card','框和行的底色换成偏蓝的深灰'],
    ['--ink / --ink2','名字、消息预览的字色'],
    ['--acc','英文副行竖线、底栏选中点的强调色'],
    ['color:var(--ink)','这句不能省：名字的颜色是在 #ccsShell 上按旧的 --ink 算好再传下来的，只改变量它不会变，要在这一页重新声明一次。白天想配色就把第一行的 .night-mode 去掉']]},
  {t:'未读数轻轻呼吸（轻量动画）',css:
`@keyframes ccsBreath{
  0%,100%{ transform:scale(1); }
  50%{ transform:scale(1.15); }
}
${L} .ccs-un{ animation:ccsBreath 2.4s ease-in-out infinite; }
@media (prefers-reduced-motion:reduce){
  ${L} .ccs-un{ animation:none; }
}`,
   n:[['@keyframes ccsBreath','定义一个叫 ccsBreath 的动画：开始和结束是原大小，中间放大到 1.15 倍。名字自己起，不和别的重复就行'],
    ['animation:ccsBreath 2.4s ease-in-out infinite','用这个动画，一轮 2.4 秒，缓入缓出，无限循环。数字调小就呼吸得更快'],
    ['prefers-reduced-motion','手机设置里开了「减弱动态效果」的话不播。只动 transform / opacity 不会卡，别对整页做动画']]}]
},
moments:{
 intro:'朋友圈做成了 X 个人主页的样子：顶部横幅 + 资料区 + 分栏 + 帖子流。帖子区背景铺在 .ccs-x-body 上，而不是 .ccs-page 上。',
 tree:[
  [0,'#ccsShell','外壳；选了强调色时带 data-xacc="1"，关掉查看数时 data-xv="0"'],
  [1,'.ccs-main','页面容器'],
  [2,'.ccs-page.ccs-scroll.ccs-x[data-p="moments"]','朋友圈整页；白天这里被原样式强制成白底（见常见坑）'],
  [3,'.ccs-x-body','帖子区整块，「帖子区背景」铺在这里'],
  [4,'.ccs-xban','顶部横幅；没设图时里面是 i.ccs-xban-art 默认纹样'],
  [5,'.ccs-xbb.l / .ccs-xbb-r > .ccs-xbb','左上返回 / 右上搜索和更多（圆形磨砂按钮）'],
  [4,'.ccs-xpro','资料区'],
  [5,'.ccs-xavw > .ccs-av.xl','压在横幅上的大头像（78px）；外面一圈页面底色的环是 .ccs-xavw'],
  [5,'button.ccs-xedit','「编辑个人资料」按钮'],
  [5,'h2 / p.ccs-xhandle / p.ccs-xbio','名字 / @账号 / 简介'],
  [5,'.ccs-xmeta > span(.lk)','位置、链接、加入时间'],
  [5,'.ccs-xff > span > b','正在关注 / 关注者'],
  [4,'nav.ccs-xtabs > button(.on) > span','帖子 / 回复 / 亮点 / 文章 / 媒体 / 喜欢 分栏'],
  [4,'.ccs-xfeed','帖子流'],
  [5,'article.ccs-xp','一条帖子（详情页里是 .ccs-xp.big）'],
  [6,'.ccs-xpin','「已置顶」小字'],
  [6,'.ccs-xrow > .ccs-av.x','左边头像'],
  [6,'.ccs-xrow > .ccs-xc','右边内容'],
  [7,'.ccs-xh > b / span / .ccs-xmore','名字 / @账号 · 时间 / 三个点'],
  [7,'.ccs-xt (> em)','正文；#话题 包在 em 里'],
  [7,'.ccs-xm.n1 … .n4 > span','配图，n 后面是图片张数'],
  [7,'.ccs-xa > button[data-x]','操作栏：reply / repost / like / views，点过的带 .rp / .lk'],
  [2,'button.ccs-fab','右下角发帖按钮（和 .ccs-page 并列，不在页面里面）']],
 vars:[['--xa','var(--ink)','强调色：点赞转帖链接话题的颜色；只有选了「强调色」（data-xacc="1"）时才用它'],
  ['--lk','#b4234a / 夜 #f0597f','点过赞的心形颜色（没选强调色时）'],
  ['--rp','#1c1c1e / 夜 #e5e5ea','转帖过的颜色（没选强调色时）']],
 ex:[
  {t:'帖子区换成浅米色，每条帖子做成磨砂卡片',css:
`${M} .ccs-x-body{ background:#efebe4!important; }
${M} .ccs-xfeed{ padding:8px 10px; }
${M} .ccs-xp{
  margin-bottom:8px;
  border:0;
  border-radius:18px;
  background:rgba(255,255,255,.55);
  backdrop-filter:blur(12px);
  -webkit-backdrop-filter:blur(12px);
}`,
   n:[['.ccs-x-body 的 background … !important','朋友圈白天的白底是 #phoneViewport:not(.night-mode) #ccsShell .ccs-page.ccs-x 强制的，改 .ccs-page 很难赢，所以改里面的 .ccs-x-body。带 !important 是为了压过「帖子区背景」选项'],
    ['.ccs-xfeed{padding:8px 10px}','帖子流四周留白，卡片之间才看得出间隔'],
    ['border:0','原来每条帖子底下有一条分隔线（border-bottom），做成卡片就不要了'],
    ['border-radius:18px','卡片圆角'],
    ['background:rgba(255,255,255,.55) + backdrop-filter','半透明白 + 模糊后面的内容 = 磨砂；帖子区背景是图片时效果最明显']]},
  {t:'点赞、转帖、链接统一换成一个颜色',css:
`#phoneViewport #ccsShell{ --lk:#8a2b2b; --rp:#2f5d4a; }
${M} .ccs-xmeta .lk,
${M} .ccs-xt em{ color:#2f5d4a; }`,
   n:[['--lk / --rp','点过赞的心、转帖过的箭头分别用这两个变量。变量写在 #ccsShell 上，帖子详情页（不在 .ccs-page 里）也会一起变'],
    ['#phoneViewport 前缀','夜间模式会用 #phoneViewport.night-mode #ccsShell 重设 --lk / --rp；加了前缀两者一样强，你的写在前面就会输。想夜里也保持，就把第一行复制一份，前缀换成 #phoneViewport.night-mode'],
    ['.ccs-xmeta .lk / .ccs-xt em','资料区的链接、正文里的 #话题。也可以直接用上面的「强调色」选项，它改的是 --xa']]},
  {t:'正文字号调大，行距放松',css:
`${M} .ccs-xt{
  font-size:16.5px;
  line-height:1.6;
  letter-spacing:.02em;
}
${M} .ccs-xh b{ font-family:"Songti SC","Noto Serif SC",serif; }`,
   n:[['font-size:16.5px','正文字号，默认 15px'],
    ['line-height:1.6','行高 = 字号 × 1.6，默认 1.36。中文长段落 1.6–1.8 比较舒服'],
    ['letter-spacing:.02em','字间距，正数变松、负数变紧'],
    ['.ccs-xh b','帖子上方的名字，这里换成宋体']]},
  {t:'头像改成圆角方块，大头像加一圈白边',css:
`${M} .ccs-av.x{ border-radius:10px; }
${M} .ccs-xavw{ border-radius:22px; }
${M} .ccs-av.xl{
  border-radius:20px;
  box-shadow:0 0 0 3px #fff;
}`,
   n:[['.ccs-av.x','帖子左边 40px 的小头像'],
    ['.ccs-xavw','大头像外面那一圈底色（压在横幅上的那个圈），要跟着改成方的，不然会露出圆角'],
    ['.ccs-av.xl 的 box-shadow:0 0 0 3px #fff','向外扩 3px 的白边。夜间想换成黑边见「常见坑」里夜间那条']]},
  {t:'隐藏查看数和「亮点」「文章」两个分栏',css:
`${M} .ccs-xa [data-x="views"]{ display:none; }
${M} .ccs-xtabs [data-xt="highlights"],
${M} .ccs-xtabs [data-xt="articles"]{ display:none; }`,
   n:[['[data-x="views"]','中括号是属性选择器：选 data-x 等于 views 的按钮。查看数也可以直接用上面的开关'],
    ['[data-xt="…"]','分栏按钮的 data-xt 依次是 posts / replies / highlights / articles / media / likes，想藏哪个写哪个']]},
  {t:'顶部横幅加高，底部渐隐',css:
`${M} .ccs-xban{
  height:calc(var(--top) + 150px);
}
${M} .ccs-xban::after{
  content:"";
  position:absolute; inset:auto 0 0 0; height:60px;
  background:linear-gradient(transparent,rgba(0,0,0,.25));
}`,
   n:[['height:calc(var(--top) + 150px)','横幅高度 = 状态栏高度（--top）+ 150px，默认 + 96px'],
    ['::after','在横幅里多画一层，不用改 HTML。content:"" 不能省，否则不显示'],
    ['inset:auto 0 0 0; height:60px','贴着底边、左右撑满、高 60px'],
    ['linear-gradient(transparent, rgba(0,0,0,.25))','从透明到 25% 黑，横幅下沿就有一层渐暗']]},
  {t:'夜间模式：帖子卡片换深色',css:
`#phoneViewport.night-mode ${M} .ccs-x-body{ background:#121212!important; }
#phoneViewport.night-mode ${M} .ccs-xp{
  background:rgba(255,255,255,.06);
  border-color:rgba(255,255,255,.08);
}`,
   n:[['#phoneViewport.night-mode','只在夜间生效。和第 1 段配合用：白天米色卡片，夜里深色卡片'],
    ['rgba(255,255,255,.06)','夜里用很淡的白叠在黑底上当卡片色，比直接写深灰更自然']]},
  {t:'发帖按钮轻微浮动（轻量动画）',css:
`@keyframes ccsFloat{
  0%,100%{ translate:0 0; }
  50%{ translate:0 -4px; }
}
#ccsShell .ccs-main:has(${M.replace('#ccsShell ','')}) .ccs-fab{
  animation:ccsFloat 3s ease-in-out infinite;
}`,
   n:[['.ccs-fab 不在 .ccs-page 里面','所以不能写成 .ccs-page[data-p="moments"] .ccs-fab。这里用 .ccs-main:has(…) 表示「里面正放着朋友圈页的 .ccs-main」'],
    ['translate:0 -4px','向上移 4px。用单独的 translate 属性而不是 transform，不会把元素原有的 transform 覆盖掉'],
    ['3s ease-in-out infinite','一轮 3 秒、缓入缓出、一直循环']]}]
},
contacts:{
 intro:'通讯录是简洁列表：顶栏、大标题、搜索、我的名片、分组分段，然后是联系人列表；好友多于 8 位时按拼音首字母分节。',
 tree:[
  [0,'#ccsShell','外壳；头像形状 data-cs="circle|square"，副行开关 data-csub="0|1"'],
  [1,'.ccs-main','页面容器'],
  [2,'.ccs-page.ccs-scroll.ccs-ctp[data-p="contacts"]','通讯录整页，「背景图片 / 背景颜色」铺在这里'],
  [3,'.ccs-ct-top','顶栏'],
  [4,'button.ccs-ct-ib','返回 / 分组 / ＋ 三个圆按钮'],
  [4,'span.ccs-ct-mini','顶栏中间的小标题「通讯录」，默认透明（opacity:0）看不见'],
  [3,'h1.ccs-ct-h','大标题「通讯录」'],
  [3,'label.ccs-ct-q > input','搜索框'],
  [3,'button.ccs-ct-me','我的名片'],
  [4,'.ccs-av.ctme','我的头像'],
  [4,'.ccs-ctm > b / small','我的名字 / 「我的名片」'],
  [3,'.ccs-ct-seg > button(.on) > i','分组分段（全部 / 各分组 / 未分组），i 是人数'],
  [3,'.ccs-ct-list','联系人列表'],
  [4,'.ccs-ctl','字母分节标题 A / B / …（人多时才有）'],
  [4,'.ccs-ctg','一组联系人'],
  [5,'button.ccs-ctr','一位联系人'],
  [6,'.ccs-av.ct','头像（42px）'],
  [6,'.ccs-ctm > b (> em)','名字；后面的 em 是「当前」「已隐藏」「已拉黑」小标'],
  [6,'.ccs-ctm > small','副行：身份或简介'],
  [3,'p.ccs-ct-foot','「N 位联系人」'],
  [2,'nav.ccs-ct-idx > button','右侧字母索引（和 .ccs-page 并列）']],
 vars:[],
 ex:[
  {t:'整页磨砂底，联系人列表放进一张圆角卡片',css:
`${C}{
  background:linear-gradient(180deg,#eef0ec,#dfe3dd)!important;
}
${C} .ccs-ct-list{
  padding:6px;
  border-radius:22px;
  background:rgba(255,255,255,.5);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
}`,
   n:[['整页 background … !important','带 !important 是为了压过「背景颜色 / 背景图片」选项'],
    ['.ccs-ct-list 的 padding:6px','卡片内边距，联系人不贴边'],
    ['background:rgba(255,255,255,.5)','50% 白；最后一个数越小越透'],
    ['backdrop-filter:blur(14px)','模糊卡片后面的背景，背景是图片时最明显；-webkit- 那行给 iPhone']]},
  {t:'头像改成圆角方块并加细描边',css:
`#phoneViewport ${C} .ccs-av.ct{
  border-radius:12px;
  box-shadow:0 0 0 1px var(--line);
}`,
   n:[['#phoneViewport 前缀','「头像形状」选方形时原样式是 #ccsShell[data-cs="square"] .ccs-av.ct，加前缀保证你写的圆角说了算'],
    ['border-radius:12px','42px 的头像，12px 是圆角方块，21px 是正圆'],
    ['box-shadow:0 0 0 1px var(--line)','外扩 1px 的描边，用 --line 变量夜里会自动变浅色']]},
  {t:'名字换字体字号，副行变淡变小',css:
`${C} .ccs-ctr .ccs-ctm b{
  font:600 17px/1.3 "Songti SC","Noto Serif SC",serif;
}
${C} .ccs-ctr .ccs-ctm small{ font-size:11px; opacity:.7; }`,
   n:[['font:600 17px/1.3 …','简写：粗细 字号/行高 字体，一次写全。原样式也是用 font 简写的，所以这里也用简写才能整组盖掉'],
    ['opacity:.7','整体 70% 不透明，比改颜色省事，夜间也通用']]},
  {t:'选中的分组分段换成深色胶囊',css:
`${C} .ccs-ct-seg button.on{
  background:var(--ink)!important;
  color:var(--bg)!important;
  border-radius:14px;
}
${C} .ccs-ct-seg button.on i{ color:inherit; opacity:.6; }`,
   n:[['button.on','分段里当前选中的那个按钮带 .on'],
    ['var(--ink) / var(--bg)','用变量而不是写死黑白，夜间会自动反过来（浅底深字）'],
    ['!important','夜间时原样式用 #phoneViewport.night-mode #ccsShell .ccs-ct-seg button.on 设底色，比你的选择器强，所以底色和字色加 !important，白天夜里都按变量走'],
    ['i{color:inherit}','人数跟着按钮字色走，再调淡一点']]},
  {t:'隐藏大标题和「N 位联系人」，把顶栏小标题常驻',css:
`${C} .ccs-ct-h,
${C} .ccs-ct-foot{ display:none; }
${C} .ccs-ct-mini{ opacity:1; }`,
   n:[['.ccs-ct-h / .ccs-ct-foot','大标题和底部计数，display:none 直接不画'],
    ['.ccs-ct-mini','顶栏中间的小标题，原样式是 opacity:0（完全透明），改成 1 就显示出来，正好替代被藏掉的大标题']]},
  {t:'字母分节标题做成小标签',css:
`${C} .ccs-ctl{
  display:inline-block;
  margin:12px 0 4px 8px;
  padding:3px 8px;
  border-radius:8px;
  background:color-mix(in srgb,var(--ink) 8%,transparent);
  font:500 11px/1.4 ui-monospace,Menlo,monospace;
}`,
   n:[['display:inline-block','默认分节标题占一整行，改成只有字那么宽，才像标签'],
    ['margin / padding','margin 是标签外面的空（上 右 下 左），padding 是标签里面字到边的空'],
    ['color-mix(in srgb,var(--ink) 8%,transparent)','把主文字色调到 8% 浓度当底色：白天浅灰、夜里深灰，不用分开写'],
    ['ui-monospace,Menlo,monospace','等宽字体']]},
  {t:'夜间模式：整页换成蓝黑',css:
`#phoneViewport.night-mode ${C}{
  background:#0f1218!important;
  --ink:#e4e8f0;
  --ink3:#6b7383;
  color:var(--ink);
}`,
   n:[['#phoneViewport.night-mode','只在夜间生效'],
    ['--ink / --ink3','在页面上重设变量，只影响通讯录这一页的字色'],
    ['color:var(--ink)','让没单独设颜色、靠继承的文字也换成新的 --ink（原因见「常见坑」第 5 条）']]},
  {t:'点联系人时轻轻缩一下（轻量动画）',css:
`${C} .ccs-ctr{ transition:transform .15s ease; }
${C} .ccs-ctr:active{ transform:scale(.97); }`,
   n:[['transition:transform .15s ease','transform 变化时用 0.15 秒过渡，不写就是一下跳过去'],
    [':active','手指按住的那一刻；scale(.97) 缩到 97%，松手弹回']]}]
},
me:{
 intro:'「我的」做成了 Instagram 个人主页：头部、头像和数字、简介、按钮、精选圆圈、九宫格，最下面是钱包 / 表情包等分类框。',
 tree:[
  [0,'#ccsShell','外壳；头像描边 data-ring="grey|green|none"'],
  [1,'.ccs-main','页面容器'],
  [2,'.ccs-page.ccs-scroll.ccs-ig[data-p="me"]','「我的」整页，「我的页背景」铺在这里'],
  [3,'header.ccs-igh','顶栏'],
  [4,'button.ccs-ighb','返回 / 发帖 / 菜单 三个按钮'],
  [4,'b + .ccs-i.sm','微信号和小箭头'],
  [3,'.ccs-igtop','头像和数字那一行'],
  [4,'.ccs-igav > .ccs-av.ig','头像外环（描边就在这）/ 82px 头像'],
  [4,'.ccs-igst > .ccs-ign','名字'],
  [4,'.ccs-igst > .ccs-igc > span > b','帖子 / 粉丝 / 关注 三个数字'],
  [3,'.ccs-igbio > p(.cat / .lk / .wx)','分类标签 / 简介 / 链接 / 微信号'],
  [3,'.ccs-igbtn > button(.sq)','编辑主页 / 分享主页 / 加人小方按钮'],
  [3,'.ccs-ighl > button > span / em','精选圆圈（钱包、表情包…）/ 下面的字；最后一个 span.new 是「新建」'],
  [3,'nav.ccs-igtabs > button(.on)','九宫格上方三个图标分栏'],
  [3,'.ccs-iggrid > button(.tx)','九宫格；纯文字帖子带 .tx'],
  [3,'.ccs-sec.me > span / em','「分类」小标题'],
  [3,'.ccs-boxes > button.ccs-catbox','分类框（两列）'],
  [4,'span.ic / b / i / small','图标 / 中文名 / 拉丁小字 / 下面一行说明'],
  [3,'p.ccs-foot','页底斜体小字']],
 vars:[],
 ex:[
  {t:'整页铺背景，分类框改成磨砂',css:
`${ME}{
  background:linear-gradient(170deg,#ece9e3,#d8dbd5)!important;
}
${ME} .ccs-catbox{
  border-color:transparent;
  background:rgba(255,255,255,.45);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
}`,
   n:[['整页 background … !important','压过「背景颜色 / 我的页背景」选项'],
    ['.ccs-catbox','最下面每一个分类框'],
    ['rgba(255,255,255,.45) + backdrop-filter','半透明 + 模糊后面 = 磨砂']]},
  {t:'头像描边换成双圈',css:
`#phoneViewport ${ME} .ccs-igav{
  padding:4px;
  box-shadow:0 0 0 1.5px var(--ink),
             0 0 0 5px var(--bg),
             0 0 0 6px var(--ink3);
}`,
   n:[['.ccs-igav','头像外面那一层；描边是它的 box-shadow 画的。#phoneViewport 前缀用来压过「头像描边」选项'],
    ['padding:4px','头像和第一圈之间留 4px 空'],
    ['三层 box-shadow','1.5px 深色线 → 到 5px 用页面底色「留白」→ 再到 6px 一圈灰线，看起来就是两圈']]},
  {t:'精选圆圈改成圆角方块',css:
`${ME} .ccs-ighl span{
  border-radius:18px;
  border:0;
  box-shadow:inset 0 0 0 100px var(--card);
}
${ME} .ccs-ighl em{ font-size:11px; }`,
   n:[['.ccs-ighl span','每个精选的圆圈本体，64px'],
    ['border-radius:18px','从正圆变成圆角方块'],
    ['inset 0 0 0 100px var(--card)','原来的 inset 阴影有两层（一圈留白 + 填色），这里只留填色那层，就去掉了内侧那圈'],
    ['em','圆圈下面的文字']]},
  {t:'名字和数字换字体',css:
`${ME} .ccs-ign{
  font:600 18px/1.3 "Songti SC","Noto Serif SC",serif;
}
${ME} .ccs-igc b{ font-family:ui-monospace,Menlo,monospace; }`,
   n:[['.ccs-ign','头像右边的名字'],
    ['.ccs-igc b','帖子 / 粉丝 / 关注 的数字，等宽字体让数字对齐']]},
  {t:'九宫格加间距、做圆角',css:
`${ME} .ccs-iggrid{ gap:4px; padding:0 4px; }
${ME} .ccs-iggrid > button{ border-radius:10px; overflow:hidden; }`,
   n:[['gap:4px','格子之间的缝，默认 1.5px'],
    ['padding:0 4px','左右各留 4px，边上也有缝'],
    ['overflow:hidden','让图片跟着圆角裁掉']]},
  {t:'隐藏分享主页按钮和页底小字',css:
`${ME} .ccs-igbtn [data-share],
${ME} .ccs-foot{ display:none; }`,
   n:[['[data-share]','「分享主页」按钮的属性名；编辑主页是 [data-edit]，加人是 [data-addp]'],
    ['display:none','不画；剩下的按钮会自动拉宽填满']]},
  {t:'夜间模式：分类框换深色',css:
`#phoneViewport.night-mode ${ME} .ccs-catbox{
  background:rgba(255,255,255,.05);
  border-color:rgba(255,255,255,.08);
}`,
   n:[['#phoneViewport.night-mode','只在夜间生效；和第 1 段一起用，白天磨砂白、夜里深色'],
    ['rgba(255,255,255,.05)','黑底上叠 5% 白当卡片色']]},
  {t:'分类框按下时上浮（轻量动画）',css:
`${ME} .ccs-catbox{ transition:transform .2s ease, box-shadow .2s ease; }
${ME} .ccs-catbox:active{
  transform:translateY(-2px);
  box-shadow:0 6px 16px rgba(0,0,0,.1);
}`,
   n:[['transition 写两个属性','位移和阴影都用 0.2 秒过渡，用逗号隔开'],
    ['translateY(-2px)','向上 2px；配合阴影看起来像被托起来']]}]
}};
})();
