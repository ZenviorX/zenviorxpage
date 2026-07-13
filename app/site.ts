const fallbackSiteUrl = "https://zenviorxpage.pages.dev";

export const siteConfig = {
  name: "ZenviorX",
  title: "ZenviorX｜网络安全、项目与摄影",
  description: "山东大学本科生的个人主页，记录网络安全学习、课程实验、开源项目与摄影作品。",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl).replace(/\/$/, ""),
  githubUrl: "https://github.com/ZenviorX",
  email: "15832812380@163.com",
};
