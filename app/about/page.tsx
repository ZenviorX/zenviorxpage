import type { Metadata } from "next";
import Link from "next/link";
import { getPostSummaries } from "@/lib/posts";
import { siteMilestones } from "@/lib/timeline";
import { walkwayAlbums } from "../components/lightWalkwayData";
import StatusBar from "../components/StatusBar";

export const metadata: Metadata = {
  title: "关于",
  description: "关于 ZenviorX 个人博客：浅白毛玻璃设计、建站计时、建设轴与纯静态架构。",
  alternates: { canonical: "/about/" },
};

const principles = [
  {
    kicker: "01 · Writing",
    title: "长期沉淀",
    body: "记录日常思考、建站日记与工程笔记，用清晰的 Markdown 文档保存每一次思考和复盘。",
  },
  {
    kicker: "02 · Photography",
    title: "光影栈道",
    body: "保留时间线与堆叠相册卡片，把散落日常里的光线收集在同一个安静的空间里。",
  },
  {
    kicker: "03 · Privacy & Craft",
    title: "轻量无追踪",
    body: "全站采用纯静态生成，图库原图均无损剥离 EXIF/XMP 元数据，不设第三方统计或广告脚本。",
  },
];

export default function AboutPage() {
  const posts = getPostSummaries();

  return (
    <section className="space-y-10">
      <header className="glass-panel-light glass-panel-strong rounded-[28px] p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">ABOUT THIS SPACE</p>
        <h1 className="mt-4 text-4xl font-bold text-zinc-950 md:text-5xl">写字、拍照，保持干净与安静。</h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-600">
          这里是 ZenviorX 的个人公开博客。它承接了最初建站时的浅白毛玻璃质感与建站计时栏，只收录公开向的文字、项目记录与摄影画面，不收集访客数据。
        </p>
      </header>

      <StatusBar />

      <div className="grid gap-6 md:grid-cols-3">
        {principles.map((item) => (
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
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Colophon</p>
            <h2 className="mt-3 text-3xl font-bold text-zinc-950">站点结构与订阅</h2>
          </div>

          <div className="space-y-6 text-sm leading-7 text-zinc-600 md:text-base">
            <p>
              网站基于 Next.js Static Export 与 Tailwind CSS 构建，本地 Markdown 文章在构建期解析并生成 RSS 2.0 订阅源与站点地图。
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/75 bg-white/65 p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">Archive</p>
                <p className="mt-1.5 text-lg font-bold text-zinc-950">
                  {posts.length} 篇文章 · {walkwayAlbums.length} 组光影 · {siteMilestones.length} 个里程碑
                </p>
              </div>
              <div className="rounded-2xl border border-white/75 bg-white/65 p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">RSS Feed</p>
                <Link
                  href="/feed.xml"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-lg font-bold text-sky-700 hover:text-sky-900"
                >
                  RSS 2.0 订阅 ↗
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/blog"
                className="rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                阅读文章
              </Link>
              <Link
                href="/timeline"
                className="rounded-2xl border border-white/75 bg-white/75 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                查看建设轴
              </Link>
              <Link
                href="/walkway"
                className="rounded-2xl border border-white/75 bg-white/60 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                进入光影栈道
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
