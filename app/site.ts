const fallbackSiteUrl = "https://zenviorx.top";

export const siteConfig = {
  name: "ZenviorX",
  title: "ZenviorX｜光影收藏",
  description: "一个安静的个人摄影展示空间，收藏日常里值得停留的光、颜色与片刻。",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl).replace(/\/$/, ""),
};
