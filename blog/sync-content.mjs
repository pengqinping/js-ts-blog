#!/usr/bin/env node
// 从 root 原文同步生成 content/ 目录的文章副本
//
// 职责：
//   root 下的 md（00~26）是唯一真源（公众号原稿，frontmatter 保持纯净）。
//   站点构建器 static-blog-builder 以 content/<collection>/ 为文章源，
//   且需要额外的 level / demo / demoTitle 元数据——这些字段集中在
//   content-meta.mjs 维护，不污染 root 原文。
//
// 用法：node blog/sync-content.mjs
//   npm run sync 等价。

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CONTENT_META } from "./content-meta.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

// collection 目录 → root 源文件规则（按文件名前缀匹配）
const COLLECTIONS = [
  { dir: "content/js-ts",    match: /^(0\d|1[0-2])-/ },
  { dir: "content/browser",  match: /^1[3-9]-|^20-/ },
  { dir: "content/engine",   match: /^2[1-6]-/ },
];

function injectFrontmatter(raw, meta) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return raw;
  const lines = m[1].split("\n");
  for (const [key, value] of Object.entries(meta)) {
    // 已存在则替换，否则在 frontmatter 末尾（author 行之后）追加
    const idx = lines.findIndex((l) => l.startsWith(key + ":"));
    const line = `${key}: ${value}`;
    if (idx >= 0) lines[idx] = line;
    else lines.push(line);
  }
  return `---\n${lines.join("\n")}\n---\n` + raw.slice(m[0].length);
}

let copied = 0, injected = 0, missing = [];
for (const col of COLLECTIONS) {
  fs.mkdirSync(path.join(ROOT, col.dir), { recursive: true });
  // 同步 root → content（仅处理该系列匹配的文件）
  for (const f of fs.readdirSync(ROOT)) {
    if (!f.endsWith(".md") || !col.match.test(f)) continue;
    const rootPath = path.join(ROOT, f);
    const dstPath = path.join(ROOT, col.dir, f);
    const meta = CONTENT_META[f] || {};
    fs.writeFileSync(dstPath, injectFrontmatter(fs.readFileSync(rootPath, "utf8"), meta));
    copied++;
    if (Object.keys(meta).length) injected++;
  }
  // 清理 content 中 root 已不存在（或改名）的陈旧副本
  for (const f of fs.readdirSync(path.join(ROOT, col.dir))) {
    if (f.endsWith(".md") && !fs.existsSync(path.join(ROOT, f))) {
      fs.unlinkSync(path.join(ROOT, col.dir, f));
      console.log(`  清理陈旧副本: ${col.dir}/${f}`);
    }
  }
}

console.log(`✓ 同步完成：${copied} 篇 root 原文 → content/（其中 ${injected} 篇注入站点元数据）`);
if (missing.length) console.log(`  ! 未匹配元数据: ${missing.join(", ")}`);
