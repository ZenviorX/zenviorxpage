# ZenviorX Personal Site

ZenviorX 的个人主页，用于展示网络安全学习、课程实验、开源项目与摄影作品。

## 技术栈

- **框架：** Next.js 16 + React 19
- **语言：** TypeScript 5
- **样式：** Tailwind CSS 4
- **动画：** Framer Motion
- **部署：** Cloudflare Pages（Next.js 静态导出）

## 本地运行

```bash
npm install
npm run dev
```

构建并预览静态产物：

```bash
npm run build
npm run preview
```

代码质量检查：

```bash
npm run lint
npm run typecheck
```

## 页面

- `/` — 个人介绍、精选方向与项目入口
- `/study/` — 学习方向与课程实验归档
- `/projects/` — 公开项目展示
- `/walkway/` — 摄影相册与时间线
- `/walkway/[id]/` — 相册详情页

## 环境变量

生产环境建议在 Cloudflare Pages 中配置：

```text
NEXT_PUBLIC_SITE_URL=https://你的正式域名
```

未配置时，站点会使用 `https://zenviorxpage.pages.dev` 作为 SEO 地址回退值。

## 部署

`.github/workflows/deploy.yml` 会在 Pull Request 中执行 ESLint、TypeScript 检查和静态构建；合并到 `main` 后，再部署到 Cloudflare Pages 项目 `zenviorxpage`。

部署前会在 CI 环境中压缩 JPEG 图片，以降低线上图片体积，同时保留仓库内的原始摄影文件。
