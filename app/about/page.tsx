import type { Metadata } from "next";
import Link from "next/link";
import { getPostSummaries } from "@/lib/posts";
import { siteMilestones } from "@/lib/timeline";
import { walkwayAlbums } from "../components/lightWalkwayData";

export const metadata: Metadata = {
  title: "关于",
  description: "关于 ZenviorX 个人博客：内容专栏、摄影空间与纯静态无追踪说明。",
  alternates: { canonical: "/about/" },
};

const columns = [
  {
    kicker: "01 · 建站日志",
    title: "记录站点演进",
    body: "保存网站从静态单页到浅白毛玻璃个人博客的每次取舍，以及设计细节的思考过程。",
  },
  {
    kicker: "02 · 技术笔记",
    title: "工程与静态实践",
    body: "整理前端构建、静态导出、安全响应头与自动化部署流程中的真实经验。",
  },
  {
    kicker: "03 · 生活光影",
    title: "文字与画面并行",
    body: "写下随想与观察，并与“光影栈道”中的街景、蓝调时刻照片相互呼应。",
  },
];

export default function AboutPage() {
  const posts = getPostSummaries();

  return (
    <section className="space-y-10">
      <header className="glass-panel-light glass-panel-strong rounded-[28px] p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">ABOUT</p>
        <h1 className="mt-4 text-4xl font-bold text-zinc-950 md:text-5xl">关于 ZenviorX 与这个小站</h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-600">
          这是一个回归浅白毛玻璃质感的纯静态个人博客。它不堆砌社交卡片，也不接入第三方行为统计或广告脚本，只用来安静保存公开向的文章、建站记忆和摄影作品。
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {columns.map((item) => (
          <div key={item.kicker} className="glass-panel-light glass-panel-strong rounded-[26px] p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700">{item.kicker}</p>
            <h2 className="mt-3 text-2xl font-bold text-zinc-950">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel-light glass-panel-strong rounded-[28px] p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Colophon &amp; Privacy</p>
            <h2 className="mt-3 text-3xl font-bold text-zinc-950">构建方式与隐私约定</h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-zinc-600 md:text-base">
            <p>
              网站基于 Next.js Static Export 与 Tailwind CSS 构建，文章以本地 Markdown 维护；所有公开图库原图均已无损剥离 EXIF、XMP 与 IPTC 元数据，仅保留通用 sRGB 色彩配置。
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/75 bg-white/65 p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">内容规模</p>
                <p className="mt-1.5 text-lg font-bold text-zinc-950">
                  {posts.length} 篇文章 · {walkwayAlbums.length} 组光影 · {siteMilestones.length} 个建设节点
                </p>
              </div>
              <div className="rounded-2xl border border-white/75 bg-white/65 p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">订阅方式</p>
                <Link
                  href="/feed.xml"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-lg font-bold text-sky-700 hover:text-sky-900"
                >
                  RSS 2.0 订阅源 ↗
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/blog"
                className="rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                去读文章
              </Link>
              <Link
                href="/timeline"
                className="rounded-2xl border border-white/75 bg-white/75 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                看建设轴
              </Link>
              <Link
                href="/walkway"
                className="rounded-2xl border border-white/75 bg-white/60 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                逛光影栈道
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
