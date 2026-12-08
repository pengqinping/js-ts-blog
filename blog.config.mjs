// 站点配置：改这里就能改整站外观与结构
export default {
  site: {
    title: "JS·TS 与浏览器深入系列",
    subtitle: "原理 → 源码 → 手写 → 面试，每篇配可交互 Demo",
    description: "JavaScript / TypeScript 与浏览器底层机制系列博客：执行上下文、事件循环、闭包、Promise、类型系统，以及 DOM、事件、存储、网络、渲染、性能与安全，多数篇目附浏览器可交互 Demo。",
    logo: "JS",
    footer: "JS·TS 与浏览器深入系列 · 持续更新",
    lang: "zh-CN",
  },

  // 构建输出目录。GitHub Pages 从 main 分支 /docs 发布最省事
  outDir: "docs",

  // 基础资源目录（主题样式、高亮库、favicon）
  assetsDir: "blog/assets",

  // demo 目录：整目录复制到 <outDir>/demos
  demosDir: "demos",

  // 图片路径重写：系列 md 里写 ./images/x.png，构建后指向 assets/images/x.png
  // 配合 copyDirs 一起用
  imageRewrite: [{ from: "./images/", to: "assets/images/" }],
  copyDirs: [{ from: "images", to: "assets/images" }],

  // 系列（collection）：每个系列一个目录、一个列表页
  // 文章元数据全部来自 md 的 frontmatter，新增文章不需要改这里
  collections: [
    {
      id: "js-ts",
      title: "JS·TS 深入系列",
      subtitle: "执行上下文 → 事件循环 → 闭包 → Promise → 类型系统 → 编译器",
      intro:
        "写给已经「会用」JavaScript / TypeScript，但想搞懂「为什么」的同学。每篇的配方固定：原理 → 源码 → 手写 → 面试。",
      dir: "content/js-ts",
      badge: { type: "level" },
      tocLevels: [2, 3],
      cardLabel: "阅读 →",
      cardLabelDemo: "阅读 + 交互 Demo →",
    },
    {
      id: "browser",
      title: "浏览器深入系列",
      subtitle: "DOM → 事件 → 存储 → 网络 → 渲染 → 性能 → 安全 → 跨端，每篇配交互 Demo",
      intro:
        "语言层回答「代码如何被执行」，这一系列回答「代码如何与浏览器协作」。每篇配一个可以在页面里直接动手玩的浏览器 Demo。",
      dir: "content/browser",
      badge: { type: "level" },
      tocLevels: [2, 3],
      cardLabel: "阅读 →",
      cardLabelDemo: "阅读 + 交互 Demo →",
    },
    {
      id: "engine",
      title: "引擎深入系列",
      subtitle: "多进程架构 → V8 执行管线 → 垃圾回收 → 从 URL 到像素 → 合成器与 GPU",
      intro:
        "比「用浏览器」更深一层：浏览器作为软件是怎么造出来的——进程与 IPC、V8 的分层编译与内联缓存、分代 GC、合成线程与 GPU。每篇依然配可交互 Demo。",
      dir: "content/engine",
      badge: { type: "level" },
      tocLevels: [2, 3],
      cardLabel: "阅读 →",
      cardLabelDemo: "阅读 + 交互 Demo →",
    },
  ],
};
