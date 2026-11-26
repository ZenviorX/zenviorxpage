export type TimelineMilestone = {
  id: string;
  date: string;
  phase: string;
  title: string;
  commit?: string;
  summary: string;
  highlights: string[];
  highlight?: boolean;
};

export const siteMilestones: TimelineMilestone[] = [
  {
    id: "genesis-html",
    date: "2026.04.16 — 04.17",
    phase: "起源",
    title: "第一行静态 HTML 起步",
    commit: "c53aea6 · ecf7f38",
    summary: "仓库建立，上传了最初的 index.html 单页原型，用最直接的方式把摄影作品放上网页。",
    highlights: ["单页原型", "个人摄影展示"],
  },
  {
    id: "nextjs-uptime-birth",
    date: "2026.04.19",
    phase: "建站起点",
    title: "Next.js 浅白毛玻璃与建站计时诞生",
    commit: "a0c39d9 · c3a73a6",
    summary: "正式确立建站起算时间（2026-04-19 00:00），迁移到 Next.js 框架并上线初版浅色毛玻璃界面与 StatusBar 运行计时器。",
    highlights: ["SINCE 2026-04-19", "StatusBar", "浅色毛玻璃"],
    highlight: true,
  },
  {
    id: "domain-and-ci",
    date: "2026.04.20 — 04.21",
    phase: "部署打通",
    title: "绑定域名与自动部署上线",
    commit: "0c6e8b1 · 01c1b3b",
    summary: "配置自定义域名 zenviorx.top 与 GitHub Actions 自动构建部署流程，站点开始稳定对外提供静态访问。",
    highlights: ["zenviorx.top", "CI/CD 自动发布"],
  },
  {
    id: "frosted-personal-home",
    date: "2026.04.22 — 05.04",
    phase: "迭代打磨",
    title: "双栏个人主页与光影栈道雏形",
    commit: "cec01ae · 981f91e",
    summary: "先后打磨出纯白毛玻璃（#f3f6fb）与星空雾面底图（#dfe7f1）两版浅色风格，补齐导航栏、头像卡片与画册模块。",
    highlights: ["纯白毛玻璃", "星空雾面背景", "光影栈道"],
  },
  {
    id: "engineering-hardening",
    date: "2026.07.15 09:31",
    phase: "经典基准版",
    title: "工程化全面加固（2103ff2）",
    commit: "2103ff2",
    summary: "在完整保留浅雾毛玻璃质感、双栏首页、StatusBar 建站计时与拍立得堆叠影集的前提下，补齐了 SEO、安全响应头与压图流水线。",
    highlights: ["保留浅白毛玻璃", "保留建站计时", "SEO 与 _headers"],
    highlight: true,
  },
  {
    id: "dark-detour",
    date: "2026.07.15 13:41",
    phase: "弯路插曲",
    title: "纯暗色摄影墙重绘（a696424）",
    commit: "a696424",
    summary: "4 小时后的一次激进重构将站点改为深炭色纯摄影墙，连带移除了浅色毛玻璃样式、主页内容与建站计时栏。",
    highlights: ["深色单主题", "移除 StatusBar"],
  },
  {
    id: "blog-and-return",
    date: "2026.11.26",
    phase: "版本归位",
    title: "回归浅白毛玻璃，升级个人博客与脱敏体系",
    summary: "在继承 2103ff2 视觉与建站计时的基础上，重构为完整个人博客（Markdown 文章、分类检索、RSS 订阅与建设轴），去除全部隐私字段并无损剥离原图 EXIF/XMP 元数据。",
    highlights: ["回归 2103ff2 视觉", "个人博客 + RSS", "图库无损脱敏", "纪念建设轴"],
    highlight: true,
  },
];
