# Stratum Clausum 应用 SDK（window.SC）

「应用」只放**其他用户自己做的小应用**。一个应用就是一个网页：单个 `.html` 文件，或者一个 `.zip`（根目录有 `index.html` 和 `manifest.json`）。装好后可以在应用详情里「导出为应用卡片」，得到一张普通 PNG，别人在「应用 › 从文件安装」选这张图就能装上。

示例：[`docs/sample-app.html`](sample-app.html)（掷骰子，用到存储、角色名单和 AI）。

---

## 1. 清单（manifest）

### 单文件 HTML

在 `<head>` 里放一段 JSON：

```html
<script type="application/sc-manifest+json">
{
  "id": "yourname.whitenoise",
  "name": "白噪音",
  "author": "你的名字",
  "version": "1.0",
  "description": "雨声、海浪、篝火，睡前听。",
  "icon": "data:image/png;base64,....",
  "permissions": ["characters", "ai"]
}
</script>
```

没写清单时会退而求其次：`<title>` 当名字，`<meta name="author">`、`<meta name="description">`、`<meta name="sc-version">`、`<meta name="sc-permissions" content="ai,characters">`，`<link rel="icon" href="data:...">` 当图标。

### ZIP

```
my-app.zip
├── index.html
├── manifest.json      ← 同上面的 JSON，icon 可以写相对路径，比如 "icon.png"
├── icon.png
├── style.css
└── main.js
```

安装时会把 `index.html` 引用的 CSS / JS 内联、图片音频等换成 `data:`，所以只能用相对路径引用 zip 里的文件。解压后上限 12 MB，打包后的 HTML 上限 4 MB。

| 字段 | 说明 |
|---|---|
| `id` | 可选，建议「作者.应用名」。同 id 重装视为更新，保留数据 |
| `name` | 名字，最多 24 字 |
| `author` | 作者 |
| `version` | 版本号 |
| `description` | 简介，最多 400 字 |
| `icon` | 图标，`data:image/...`（zip 里可写相对路径）。会缩成 120×120 |
| `permissions` | 要用的权限，见下表 |

### 权限

| 权限 | 能做什么 |
|---|---|
| `storage` | 默认就有：每个应用独立的存储，最多 256 KB |
| `user` | `SC.getUser()`：用户的昵称和头像 |
| `characters` | `SC.listCharacters()`：角色的名字、头像和基本资料（不含人设、记忆与聊天记录） |
| `ai` | `SC.callAI()`：用用户自己填的聊天 API 发请求。**会消耗用户的额度**，第一次调用时会弹窗问用户，用户可以随时在应用详情里关掉 |

安装前会给用户看名字、作者、版本、简介和全部权限。没声明的权限调用会直接失败；不认识的权限不会授予。

---

## 2. 运行环境

- 应用在手机里全屏打开，跑在 `sandbox="allow-scripts allow-forms"` 的 iframe 里（`srcdoc`），源是 `null`：**拿不到** 这台手机的 `localStorage`、cookie、聊天记录、世界书、API 密钥，也不能弹窗、不能跳走主页面。请用 `SC.storage` 存数据。
- 顶栏有「‹ 返回」、应用名和「···」（重新加载 / 分享为卡片 / 应用详情 / 卸载）。页面不用自己画返回按钮。
- 夜间模式：`<html data-sc-theme="dark|light">` 会在启动时设好，切换时自动更新；也可以 `SC.on('theme', ({night}) => …)`。
- 链接应用（粘贴网址安装的）直接加载对方网站，很多网站禁止被内嵌，这时请用「···› 在浏览器中打开」。

---

## 3. API

页面加载时就有 `window.SC`。除 `on` 外都返回 Promise，出错时 reject 一个 `Error`（`message` 是中文原因）。

```js
await SC.getUser()
// → { name: '小满', avatar: 'data:...' | '' }            需要 user

await SC.listCharacters()
// → [{ id, name, avatar, tag, gender?, age?, birthday?, height?, city?, mbti?, relation? }]   需要 characters

await SC.storage.get('key')        // → 值，或 null
await SC.storage.set('key', value) // value 需可 JSON 化；整个应用合计 ≤ 256 KB
await SC.storage.remove('key')
await SC.storage.keys()            // → ['key', …]

SC.toast('已保存')                  // 手机顶部轻提示，最多 80 字

SC.openApp('chat')
// 打开自带 App：chat forum archive shop peek worldbook sms takeout map todo calc fortune focus ledger apps
// 或者另一个已安装应用的 id / manifest.id

const text = await SC.callAI(
  [{ role: 'system', content: '你是…' }, { role: 'user', content: '…' }],
  { temperature: 0.8 }
)                                   // 需要 ai；最多 40 条、合计 32000 字；同一时间只能有一次调用

await SC.env()
// → { night: false, app: { id, name, version }, permissions: [...], aiGranted: false }

SC.close()                          // 关掉自己，回到「应用」
SC.on('theme', ({ night }) => {})
```

不在 Stratum Clausum 里打开时 `window.SC` 不存在，建议写 `if (typeof SC === 'undefined')` 做兜底。

---

## 4. 应用卡片（分享）

应用详情或运行中的「···」里点「导出为应用卡片」，会下载一张 PNG。图片本身能在任何地方看；数据放在 PNG 的 `tEXt` 块里，keyword 为 `sclausum`，内容是 `SC1:z:` + base64(deflate(JSON))（或 `SC1:j:` + base64(JSON)）：

```json
{ "format": "sclausum-card", "v": 1, "kind": "app", "app": "Stratum Clausum", "created": "…",
  "data": { "manifest": { … }, "html": "<!doctype html>…" } }
```

链接应用的 `data` 里是 `url` 而不是 `html`。

---

## 5. 存在哪

- 应用列表与权限：`appData.partitionsData.userApps`
- 应用自己的存储：`appData.partitionsData.userAppData[应用 id]`
- 应用源码：浏览器 IndexedDB `sc-user-apps`（HTML 可能很大，放不进 localStorage）。清理网站数据会丢失源码，需要重新安装；导出的卡片可以当备份。
