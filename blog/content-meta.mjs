// 文章副本的站点元数据（level / demo / demoTitle）
// root 原文保持公众号格式纯净，这些仅站点使用的字段集中在这里维护
// sync-content.mjs 会把它们注入到从 root 生成的 content/ 副本中
export const CONTENT_META = {
  "01-执行上下文与调用栈.md": {
    "level": "基础",
    "demo": "demos/01-execution-context.html",
    "demoTitle": "交互 Demo：调用栈与变量提升"
  },
  "02-事件循环与宏微任务.md": {
    "level": "基础",
    "demo": "demos/02-event-loop.html",
    "demoTitle": "交互 Demo：事件循环输出题（先猜再跑）"
  },
  "03-闭包的底层实现与内存模型.md": {
    "level": "进阶",
    "demo": "demos/03-closure.html",
    "demoTitle": "交互 Demo：闭包输出题与闭包计数器"
  },
  "04-原型链与继承.md": {
    "level": "进阶",
    "demo": "demos/04-prototype.html",
    "demoTitle": "交互 Demo：原型链逐层查找"
  },
  "05-this绑定与手写call-apply-bind.md": {
    "level": "进阶",
    "demo": "demos/05-this.html",
    "demoTitle": "交互 Demo：this 绑定规则判定"
  },
  "06-手写Promise源码.md": {
    "level": "进阶",
    "demo": "demos/06-promise.html",
    "demoTitle": "交互 Demo：Promise 状态机"
  },
  "07-async-await与生成器原理.md": {
    "level": "进阶",
    "demo": "demos/07-async.html",
    "demoTitle": "交互 Demo：async/await 输出题"
  },
  "08-手写高频工具函数.md": {
    "level": "进阶",
    "demo": "demos/08-utils.html",
    "demoTitle": "交互 Demo：防抖 vs 节流 playground"
  },
  "09-TS类型系统与工具类型源码.md": {
    "level": "高级",
    "demo": "demos/09-ts-types.html",
    "demoTitle": "交互 Demo：工具类型的运行时等价"
  },
  "10-类型体操方法论.md": {
    "level": "高级",
    "demo": "demos/10-type-gym.html",
    "demoTitle": "交互 Demo：递归类型 → 深度冻结"
  },
  "11-TS编译器架构.md": {
    "level": "高级",
    "demo": "demos/11-compiler.html",
    "demoTitle": "交互 Demo：迷你编译器（分词 + AST）"
  },
  "12-面试题精编与知识收束.md": {
    "level": "高级",
    "demo": "demos/12-quiz.html",
    "demoTitle": "交互 Demo：高频面试题自测（8 题）"
  },
  "13-浏览器01-DOM树与节点操作.md": {
    "level": "基础",
    "demo": "demos/13-dom.html",
    "demoTitle": "交互 Demo：批量插入节点的三种方式"
  },
  "14-浏览器02-事件机制与事件委托.md": {
    "level": "基础",
    "demo": "demos/14-events.html",
    "demoTitle": "交互 Demo：事件流可视化与事件委托"
  },
  "15-浏览器03-浏览器存储全景.md": {
    "level": "基础",
    "demo": "demos/15-storage.html",
    "demoTitle": "交互 Demo：localStorage 存对象翻车现场与过期封装"
  },
  "16-浏览器04-网络请求与跨域.md": {
    "level": "进阶",
    "demo": "demos/16-network.html",
    "demoTitle": "交互 Demo：并发请求调度器模拟器"
  },
  "17-浏览器05-渲染管线.md": {
    "level": "进阶",
    "demo": "demos/17-render.html",
    "demoTitle": "交互 Demo：top 动画 vs transform 动画帧率实测"
  },
  "18-浏览器06-性能优化与WebVitals.md": {
    "level": "进阶",
    "demo": "demos/18-perf.html",
    "demoTitle": "交互 Demo：图片懒加载与 CLS 布局偏移"
  },
  "19-浏览器07-浏览器安全.md": {
    "level": "高级",
    "demo": "demos/19-security.html",
    "demoTitle": "交互 Demo：XSS 注入现场与转义防御"
  },
  "20-浏览器08-进阶能力与跨端原理.md": {
    "level": "高级",
    "demo": "demos/20-advanced.html",
    "demoTitle": "交互 Demo：手写 Web Components 卡片"
  },
  "21-引擎01-浏览器多进程架构.md": {
    "level": "高级",
    "demo": "demos/21-arch.html",
    "demoTitle": "交互 Demo：多进程协作消息流模拟器"
  },
  "22-引擎02-V8执行管线.md": {
    "level": "高级",
    "demo": "demos/22-v8.html",
    "demoTitle": "交互 Demo：单态 vs 多态性能实测"
  },
  "23-引擎03-V8垃圾回收.md": {
    "level": "高级",
    "demo": "demos/23-gc.html",
    "demoTitle": "交互 Demo：内存泄漏现场与 WeakMap 对照"
  },
  "24-引擎04-从URL到像素.md": {
    "level": "高级",
    "demo": "demos/24-url-to-pixel.html",
    "demoTitle": "交互 Demo：从 URL 到像素时间线模拟器"
  },
  "25-引擎05-合成器与GPU.md": {
    "level": "高级",
    "demo": "demos/25-compositor.html",
    "demoTitle": "交互 Demo：阻塞主线程，动画照跑"
  },
  "26-引擎06-浏览器内核版图与兼容性.md": {
    "level": "高级",
    "demo": "demos/26-kernel.html",
    "demoTitle": "交互 Demo：内核识别与特性检测面板"
  }
};
