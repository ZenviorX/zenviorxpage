---
title: 为什么个人博客依然适合纯静态导出
date: 2026-09-08
summary: 用 Next.js Static Export 搭配 Markdown 文件和边缘静态托管，换取极低运维成本与高可用性。
category: 技术笔记
tags: [Next.js, 静态站点, 架构]
cover: /images/gallery3.jpg
featured: true
---

个人博客绝大多数时间的访问模式都是读多写少。与其长期维护数据库、后端进程和运行态容器，不如在构建阶段就把所有页面生成好。

## 纯静态方案的边界与优势

启用静态导出后，整个网站最终只是一组 HTML、CSS、JavaScript 与静态图片文件：

- **没有运行时单点故障**：托管在边缘 CDN 或静态对象存储上，抗并发能力强且几乎零维护。
- **内容即文件**：每篇文章就是仓库里的一份 Markdown，版本历史清晰、随时可迁移。
- **构建即校验**：在发布前就能跑完类型检查、语法检查、全量路由渲染和资源压缩。

```ts
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
```

## 需要注意的取舍

纯静态站点意味着所有路由必须在构建期已知，比如文章详情页通过 `generateStaticParams` 提前枚举全部 `slug`，同时配合 `robots.txt`、`sitemap.xml` 与 RSS `feed.xml` 的静态生成。

当文章和图片都在本地仓库内管理时，也可以在 CI 流水线里统一剥离图片敏感元数据（例如 EXIF 信息）并限制分辨率，兼顾加载速度与隐私边界。
