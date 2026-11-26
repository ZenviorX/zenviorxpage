const fallbackSiteUrl = "https://zenviorx.top";

export const siteConfig = {
  name: "ZenviorX",
  title: "ZenviorX｜个人博客、建站记录与光影栈道",
  description: "ZenviorX 的浅白毛玻璃个人博客空间，记录写作思考、建站历程与光影栈道。",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl).replace(/\/$/, ""),
  startDate: "2026-04-19T00:00:00+08:00",
};
