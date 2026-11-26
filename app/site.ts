const fallbackSiteUrl = "https://zenviorx.top";

export const siteConfig = {
  name: "ZenviorX",
  title: "ZenviorX｜个人博客与光影笔记",
  description: "一个安静的个人博客与摄影空间，记录思考、工程实践与日常里的光影片段。",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl).replace(/\/$/, ""),
};
