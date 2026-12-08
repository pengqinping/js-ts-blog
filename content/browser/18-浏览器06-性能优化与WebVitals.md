---
title: 浏览器深入系列 06：性能优化与 Web Vitals
cover: ./images/18-cover.png
digest: LCP、INP、CLS 三大核心指标分别测什么？关键渲染路径优化、preload/prefetch/preconnect 的区别、requestIdleCallback 为什么不能用来做紧急任务，手写基于 IntersectionObserver 的图片懒加载与骨架屏时序。
theme: tech
author: 彭钦平
level: 进阶
demo: demos/18-perf.html
demoTitle: 交互 Demo：图片懒加载与 CLS 布局偏移
---

## 开场：面试官问「首屏慢怎么优化」，怎么答才不像背书

大多数人的答案是罗列：压缩图片、CDN、懒加载、代码分包……都对，但一听就是背的。**有体系感的回答是一个漏斗**：

> 首先定义「慢」（Web Vitals 指标）→ 定位慢在哪个阶段（加载？解析？交互？）→ 按阶段对症下药。

这一篇就按这个漏斗组织：先建立度量体系，再逐层给手段。

## 一、度量先行：Web Vitals 三大核心指标

Google 官方定义的用户体验三指标（2024 年起 FID 已被 INP 取代）：

| 指标 | 全称 | 测什么 | 及格线 |
|---|---|---|---|
| **LCP** | Largest Contentful Paint | 最大内容元素渲染完成的时间（通常是首屏大图/大标题） | ≤ 2.5s |
| **INP** | Interaction to Next Paint | 全程所有交互（点击/输入）从触发到下一次画面更新的最差延迟 | ≤ 200ms |
| **CLS** | Cumulative Layout Shift | 整个生命周期内累积的布局偏移分数（内容「跳来跳去」的程度） | ≤ 0.1 |

三个指标分别对应体验的三个维度：**加载（LCP）、交互（INP）、稳定（CLS）**。

在代码里拿到这些值：

```js
// LCP：PerformanceObserver 监听专用条目
new PerformanceObserver((list) => {
  const entries = list.getEntries()
  console.log('LCP 候选元素:', entries.at(-1).element, entries.at(-1).startTime)
}).observe({ type: 'largest-contentful-paint', buffered: true })

// CLS 的布局偏移来源：startTime + sources 能定位「谁把内容挤跑了」
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) console.log('偏移源:', e.sources)
}).observe({ type: 'layout-shift', buffered: true })
```

INP 差的根因几乎都是**主线程长任务**（>50ms 的同步 JS），这决定了交互优化的主战场。

## 二、加载阶段：LCP 的三个抓手

**抓手一：关键资源优先**。资源提示三件套的区别，一句话说清：

```html
<link rel="preconnect" href="https://cdn.com">      <!-- 只提前握手：DNS+TCP+TLS -->
<link rel="preload" as="image" href="hero.png">     <!-- 高优先级提前加载「本页必需」 -->
<link rel="prefetch" as="script" href="next.js">    <!-- 空闲时低优先级加载「下页可能用」 -->
```

LCP 考点：**给 LCP 元素（首屏大图）加 `preload` + `fetchpriority="high"`**，让它和 CSS 并行抢占带宽，而不是等 CSS 解析完才被发现。

**抓手二：别让 JS 挡路**。渲染篇讲过时序，落到实践：

```html
<link rel="stylesheet" href="app.css">          <!-- 首屏 CSS 必须同步 -->
<script defer src="app.js"></script>            <!-- JS 全部 defer -->
<script type="module" src="entry.js"></script>  <!-- module 天然 defer -->
```

**抓手三：减小关键路径**。代码分割（路由级动态 `import()`）、首屏图片用现代格式（AVIF/WebP）并 `loading="eager"`+尺寸明确、字体 `font-display: swap`。

## 三、稳定阶段：CLS 的防跳三板斧

CLS 的每一条几乎都源于「**浏览器不知道元素尺寸**」：

1. **图片/视频永远写宽高或 `aspect-ratio`**：`<img width height>` 或 CSS `aspect-ratio`，让浏览器在图片到达前就预留空间；
2. **动态插入的内容不挤占已有内容**：轮播位、弹层用固定尺寸容器或 `position` 脱流，别用「追加元素把下面的内容推下去」的实现；
3. **字体加载期间用 `font-display: swap` + 尺寸接近的回退字体**，减少文字回流跳变。

## 四、交互阶段：长任务治理

INP 的公式是 `交互触发 → 输入延迟 + 事件处理 + 渲染`。事件处理太长、或主线程被别的长任务占用，都会拉高 INP。两个标准工具：

```js
// 1) requestAnimationFrame：下一帧渲染前执行，适合视觉更新
function updateUI() {
  requestAnimationFrame(() => {
    box.style.transform = 'translateX(100px)'
  })
}

// 2) requestIdleCallback：浏览器空闲时执行（有 deadline 保底），适合低优先级任务
requestIdleCallback(
  (deadline) => {
    // deadline.timeRemaining() > 0 期间干点不紧急的活：预取、打点、清理
    while (deadline.timeRemaining() > 5) doLowPriorityWork()
  },
  { timeout: 2000 }, // 保底：最多 2s 后强制执行
)
```

**rAF 与 rIC 的分工**要分清：rAF 是「下一帧渲染前，必须做」（对齐渲染时钟，掉帧敏感）；rIC 是「空闲了再说，别耽误正事」（不保证及时性，**绝不能放紧急任务**）。Safari 至今不支持 rIC，生产要写 fallback（setTimeout 粗略模拟）。

把长任务切片是另一个大招——**用 `scheduler.yield()` / `setTimeout(0)` 把 100ms 的大活拆成若干 <50ms 的小活**，中间让出主线程给渲染和输入：

```js
async function bigTask() {
  for (let i = 0; i < 10; i++) {
    doChunk(i)
    await new Promise((r) => setTimeout(r, 0)) // 每 chunk 让出一次主线程
  }
}
```

## 五、手写：IntersectionObserver 图片懒加载

```js
function lazyLoadImages(root = document) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const img = entry.target
        img.src = img.dataset.src          // 真实地址替换占位
        io.unobserve(img)                  // 加载一次后停止观察
      }
    },
    { rootMargin: '200px' },               // 提前 200px 预载，滚动到位时图已就绪
  )
  root.querySelectorAll('img[data-src]').forEach((img) => io.observe(img))
  return io
}
```

要点：

1. **占位与真实地址分离**：HTML 里 `src` 放占位图，真实地址放 `data-src`，进入视口再交换；
2. **`rootMargin` 预加载缓冲**是体验关键——不加它，用户每次都看到「图片逐渐出现」；
3. 相比监听 scroll + `getBoundingClientRect` 的旧方案：IO 是浏览器在合成线程判断相交，**不触发强制同步布局**，天然高性能（这正是渲染篇读写问题的正面示例）。

配套：骨架屏的正确时序——骨架元素与真实内容**同位置同尺寸**（否则骨架→内容切换本身就是 CLS），内容就绪后一次替换。

## 六、面试高频

| 题目 | 一句话答法 |
|---|---|
| Web Vitals 三指标及及格线 | LCP≤2.5s（加载）、INP≤200ms（交互）、CLS≤0.1（布局稳定） |
| preload 和 prefetch 的区别 | preload 高优先级加载本页必需资源；prefetch 空闲时低优先级预取下一页资源 |
| rAF 和 rIC 的区别 | rAF 下一帧渲染前同步执行（视觉更新）；rIC 空闲时执行（低优先级任务，不保时效） |
| 图片懒加载的实现要点 | IO 观察占位图，进入视口交换 data-src；rootMargin 提前缓冲；用后 unobserve |
| CLS 常见成因与治理 | 元素无预留尺寸导致加载后跳变；图片写宽高、动态内容脱流、字体 swap |
| INP 差怎么排查 | Performance 面板找 >50ms 长任务与事件处理耗时；长任务切片、避免强制同步布局 |
| 首屏优化的体系化回答 | 定义指标 → 定位阶段（加载/解析/交互）→ LCP 抓资源优先级、INP 抓长任务、CLS 抓尺寸预留 |

## 小结

1. 性能优化的第一原则是度量先行：LCP 管加载、INP 管交互、CLS 管稳定，先定义慢再谈优化；
2. LCP 三抓手：LCP 元素 preload+高优先级、JS 全 defer、关键路径瘦身；
3. INP 的主战场是长任务：>50ms 就切片，rAF 管视觉、rIC 管空闲活，分工别搞混；
4. CLS 的本质是「浏览器不知道尺寸」：图片写宽高、动态内容脱流、骨架屏同尺寸。

下一篇是浏览器侧的最后一块硬骨头：安全。同源策略到底防住了什么没防住什么，XSS 和 CSRF 为什么是两种完全不同的攻击，CSP 怎么一招拦截大部分注入。
