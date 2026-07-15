# ZenviorX Photo Wall

ZenviorX 的个人摄影展示空间。站点只保留首页、影集和单张作品详情，让视觉内容成为核心。

## 技术栈

- **框架：** Next.js 16 + React 19
- **语言：** TypeScript 5
- **样式：** Tailwind CSS 4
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

- `/` — 摄影主页与精选画面
- `/walkway/` — 完整照片展示墙
- `/walkway/[id]/` — 单张作品详情

## 正式域名

站点默认 SEO 地址为：

```text
https://zenviorx.top
```

Cloudflare Pages 生产环境也可显式配置：

```text
NEXT_PUBLIC_SITE_URL=https://zenviorx.top
```

## 部署

`.github/workflows/deploy.yml` 会在 Pull Request 中执行 ESLint、TypeScript 检查和静态构建；合并到 `main` 后部署到 Cloudflare Pages 项目 `zenviorxpage`。
