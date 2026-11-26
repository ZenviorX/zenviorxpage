# ZenviorX 个人博客

ZenviorX 的纯静态个人博客与摄影展示空间，融合文章沉淀（Markdown）与光影收藏，以极简暗色排版与无追踪架构为核心。

## 技术栈

- **框架：** Next.js 16（Static Export）+ React 19
- **语言：** TypeScript 5
- **样式：** Tailwind CSS 4
- **内容：** 本地 Markdown（`content/posts/*.md`）
- **部署：** Cloudflare Pages（或任意静态托管 / 自建 Nginx）

## 本地运行

```bash
npm install
npm run dev
```

构建并预览静态产物（输出目录 `out/`）：

```bash
npm run build
npm run preview
```

代码质量检查：

```bash
npm run lint
npm run typecheck
```

## 页面与路由

- `/` — 博客主页（封面、精选文章、光影片段）
- `/blog/` — 文章归档（支持分类、标签与关键词筛选）
- `/blog/[slug]/` — 文章详情（自动目录、阅读时长与上下篇导航）
- `/walkway/` — 摄影展示墙
- `/walkway/[id]/` — 单张摄影作品详情
- `/about/` — 站点说明与订阅信息
- `/feed.xml` — RSS 2.0 订阅源

## 新增文章

在 `content/posts/` 下新建 `<slug>.md`，包含以下 Frontmatter 即可（设 `draft: true` 可暂时隐藏）：

```markdown
---
title: 文章标题
date: 2026-11-26
summary: 一句话摘要
category: 随笔
tags: [标签一, 标签二]
cover: /images/gallery1.jpg
featured: false
---

正文内容……
```

## 隐私与安全约定

- 仓库与文章中不存放任何真实密钥、个人敏感身份信息或内网主机详情。
- CI 构建阶段会剥离 `public/images/*.jpg` 的 EXIF 元数据并限制分辨率。
- 生产环境可通过环境变量 `NEXT_PUBLIC_SITE_URL` 显式指定站点主域名（默认 `https://zenviorx.top`）。
