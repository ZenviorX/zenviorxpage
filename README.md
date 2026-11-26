# ZenviorX 个人博客

ZenviorX 的纯静态个人博客与光影展示空间。回归 `2103ff2` 时期的浅白星空毛玻璃视觉与 `2026-04-19` 建站计时栏，并集成 Markdown 博客、站点建设轴与 RSS 订阅。

## 技术栈

- **框架：** Next.js 16（Static Export）+ React 19
- **语言：** TypeScript 5
- **样式：** Tailwind CSS 4（浅白毛玻璃 + 星空模糊背景）
- **动效：** Framer Motion 12（支持 `prefers-reduced-motion`）
- **内容：** 本地 Markdown（`content/posts/*.md`）
- **部署：** Cloudflare Pages（或任意静态托管）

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

- `/` — 浅白毛玻璃首页（双栏个人卡片、建站计时 `StatusBar`、精选文章与建设轴缩影）
- `/blog/` — 文章归档（含《建站日记》，支持分类、标签与关键词检索）
- `/blog/[slug]/` — 文章详情（自动目录、阅读时长与上下篇导航）
- `/walkway/` — 光影栈道（摄影时间线与堆叠相册卡片）
- `/walkway/[id]/` — 相册详情
- `/timeline/` — 站点建设轴（记录自 2026-04-16 起的建站演进里程碑）
- `/about/` — 站点说明与订阅信息
- `/feed.xml` — RSS 2.0 订阅源

## 隐私与安全约定

- 全站与文章不包含任何真实密钥、邮箱、学校/个人身份或内网主机信息。
- `public/images/` 原图已无损剥离 EXIF、XMP 与 IPTC 元数据；CI 流水线在发布前也会再次剥离元数据并限制分辨率。
- 生产环境可通过 `NEXT_PUBLIC_SITE_URL` 显式指定站点主域名（默认 `https://zenviorx.top`）。
