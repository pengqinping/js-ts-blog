# JS·TS 深入系列 · 博客成品包

13 篇 JavaScript / TypeScript 源码学习博客（进阶源码向 + 面试向），每篇含封面与正文图示，已按微信公众号发布规范制作。

## 目录结构

```text
js-ts-blog/
├── 00-导读-知识地图与学习方法.md      # 全系列导航 + 四层知识地图
├── 01-执行上下文与调用栈.md           # 提升与 TDZ / 调用栈
├── 02-事件循环与宏微任务.md           # 浏览器 + Node libuv 双视角
├── 03-闭包的底层实现与内存模型.md     # [[Environment]] / GC / 泄漏判定
├── 04-原型链与继承.md                 # 手写 new/instanceof / class 编译产物
├── 05-this绑定与手写call-apply-bind.md
├── 06-手写Promise源码.md              # Promises/A+ 逐行实现
├── 07-async-await与生成器原理.md      # generator / co / _asyncToGenerator
├── 08-手写高频工具函数.md             # 防抖节流/深拷贝/柯里化/compose/EventEmitter
├── 09-TS类型系统与工具类型源码.md     # 收窄 / 条件类型 / lib.es5.d.ts 源码
├── 10-类型体操方法论.md               # 递归 / 元组 / infer / 模板字面量
├── 11-TS编译器架构.md                 # tsc 五阶段 / tsconfig 精要
├── 12-面试题精编与知识收束.md         # 35 道高频题 + 三轮复习法
├── 13-浏览器01-DOM树与节点操作.md     # 浏览器系列：DOM/BOM、文本节点陷阱、DocumentFragment
├── 14-浏览器02-事件机制与事件委托.md  # 事件流三阶段、委托手写、passive、CustomEvent
├── 15-浏览器03-浏览器存储全景.md      # Cookie/Web Storage/IndexedDB 对比与选型
├── 16-浏览器04-网络请求与跨域.md      # fetch 模型、CORS 预检、并发控制手写
├── 17-浏览器05-渲染管线.md            # 六阶段、重排重绘合成、defer/async、强制同步布局
├── 18-浏览器06-性能优化与WebVitals.md # LCP/INP/CLS、资源提示、懒加载手写
├── 19-浏览器07-浏览器安全.md          # 同源策略、XSS/CSRF、CSP/SameSite
├── 20-浏览器08-进阶能力与跨端原理.md  # Web Components、Service Worker、JSBridge/小程序
├── 21-引擎01-浏览器多进程架构.md      # 引擎系列：Chromium 进程图、site isolation、IPC
├── 22-引擎02-V8执行管线.md            # Ignition/Sparkplug/TurboFan、隐藏类、IC、Deopt
├── 23-引擎03-V8垃圾回收.md            # Scavenger、三色标记、写屏障、WeakMap/Ephemeron
├── 24-引擎04-从URL到像素.md           # DNS/TLS、缓存决策链、流式解析、量化耗时表
├── 25-引擎05-合成器与GPU.md           # 合成线程、图层、瓦片、checkerboard、GPU 上屏
├── 26-引擎06-浏览器内核版图与兼容性.md # WebKit/Blink/Gecko 系谱、WKWebView/小程序内核、兼容四件套
├── package.json                       # npm scripts：build / sync / check / serve / dev
├── blog.config.mjs                    # 站点配置（系列、主题、图片重写）
├── blog/                              # 构建器：build.mjs + sync-content.mjs + content-meta.mjs
├── content/                           # 站点文章副本（npm run sync 从根目录 md 自动生成，勿手改）
├── demos/                             # 27 个交互 Demo 源码（纯原生 JS，每篇一个）
├── docs/                              # 站点构建产物（npm run build 生成，可随时删除）
├── images/                            # 封面与正文图（PNG + SVG）
└── diagrams/                          # 图示 HTML 源稿（可改后重截）
```

- 每篇 md 均带公众号 frontmatter（标题/摘要/封面/theme: tech），已通过 `wx.mjs preflight` 全量自检。
- **发布前唯一待办**：把 frontmatter 里的封面确认一遍，并在公众号后台确认作者署名（frontmatter 未写 author，发布时可手动填，或给每篇加一行 `author: 你的名字`，≤16 字）。
- 图片为相对路径引用，**md 与 images/ 必须保持同级目录移动**。
- **浏览器系列（13–20）新增**：正文已完成；`images/13~20-cover.png` 与正文配图尚未生成，发布前需按第四节的 diagrams 规范补齐（该系列正文里的 `![...]` 引用即所需图）。

## 一、微信公众号（wechat-publish skill）

```bash
# 0) 首次：配置凭证（.env 填 APP_ID/APP_SECRET，服务器 IP 加后台白名单）
cp ~/.agents/skills/wechat-publish/.env.example ~/.config/wechat-publish/.env
node ~/.agents/skills/wechat-publish/scripts/wx.mjs doctor

# 1) 目检渲染效果（不联网）
node ~/.agents/skills/wechat-publish/scripts/wx.mjs publish 01-执行上下文与调用栈.md --dry-run

# 2) 写入草稿箱（自动压缩上传图片；不点发布）
node ~/.agents/skills/wechat-publish/scripts/wx.mjs publish 01-执行上下文与调用栈.md --theme tech

# 3) 浏览器收尾：扫码 → 打开草稿 → 人工确认原创/合集/定时
node ~/.agents/skills/wechat-publish/scripts/finish.mjs --title "执行上下文"
```

红线：脚本只写草稿箱，最终发表必须由人确认。建议节奏：每周 1-2 篇连载，首篇发 00 导读做目录页。

## 二、小红书（图文笔记）

1. **卡片**：`images/` 里的正文图可直接当卡片用（1080px 宽）；首图用对应封面图（深蓝渐变 + 大标题，辨识度高）。单篇建议 3-6 张：封面 → 知识地图/核心图 → 要点卡片。
2. **文案**：取每篇「开场代码题 + 一句话答案」做钩子，正文放「小结」4 条 + 2-3 道面试题，末尾引导「完整版在公众号」。
3. **标题模板**：「面试官问我 XX，我把 V8 源码翻了个底朝天」「手写 Promise 前，先搞懂这三条规则」。
4. 需要 3:4 竖版卡片时，改 `diagrams/*.html` 中 `.diagram` 的宽高（如 900×1200）重截即可。

## 三、抖音（口播短视频）

1. **脚本**：每篇「开场代码题 → 翻车 → 原理一句话 → 正确答案」天然是 45-60 秒口播结构；「面试高频」表直接拆条。
2. **画面**：diagrams 的 HTML 用浏览器全屏演示，配合打字机效果逐步出现；代码块做逐行高亮。
3. **系列化**：统一封面角标（第 N 篇）+ 固定开场句（「这道题的正确率不到 20%」）。

## 四、修改与重制图示

- 图示源稿在 `diagrams/NN.html`（无外部依赖，浏览器直接打开）。
- 修改后重截：起本地服务 `python3 -m http.server 8477`，浏览器打开对应页，对 `figure[data-id="xxx"]` 元素截图，覆盖 `images/` 同名文件。
- 图示统一规范：宽 1080px，白底卡片，蓝色 #1d4ed8 主色 + 琥珀 #fbbf24 强调，页脚带系列编号。
- 浏览器系列的 `14-flow.svg` / `17-pipeline.svg` 为手写 SVG 图示，直接改源码即可。

## 五、静态博客站（static-blog-builder）

```bash
npm run build     # 同步 content/ 副本 + 构建站点 → docs/
npm run check     # 全站相对链接校验
npm run serve     # 本地预览 http://localhost:8478
npm run dev       # build + serve 一条龙
```

**源与产物的关系（谁是真源、谁是生成物）：**

| 目录 | 角色 | 维护方式 |
|---|---|---|
| 根目录 `00~26-*.md` | **唯一真源**（公众号原稿，frontmatter 纯净） | 改文章只改这里 |
| `content/js-ts` `content/browser` `content/engine` | 生成物（root 副本 + 站点元数据） | `npm run sync` 自动生成，**不要手改** |
| `demos/` | **Demo 源码**（27 个交互 Demo） | 手动维护 |
| `docs/` | 站点构建产物 | `npm run build` 生成，可随时删除重建 |
| `blog/content-meta.mjs` | 站点元数据中心（level/demo/demoTitle） | 新文章配 Demo 时在这里登记一行 |

- 工作流：改 root 原文或 demos → `npm run build`（自动 sync + 构建）→ `npm run serve` 预览。
- Demo 为纯原生 JS 实现（无 Vue/CDN 依赖），每个对应一篇文章的一个知识点。
- 部署 GitHub Pages：docs/ 提交到 main 分支，Pages 源选 main / docs（已自动生成 .nojekyll）。

## 六、内容基线

- 语法基线 ECMAScript 2023；Node 20 LTS；TypeScript 5.x。
- 引擎/编译器源码均为「概念级简化示意」，已在文中标注；建议追更时对齐读者当前稳定版本。
- 全系列统一结构：原理 → 源码 → 手写 → 面试高频 → 小结。
