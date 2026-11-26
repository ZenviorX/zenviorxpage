import type { Metadata } from "next";
import Link from "next/link";
import { getPostSummaries } from "@/lib/posts";
import { galleryItems } from "../components/lightWalkwayData";

export const metadata: Metadata = {
  title: "关于",
  description: "关于 ZenviorX 个人博客：写作方向、摄影空间与纯静态构建原则。",
  alternates: { canonical: "/about/" },
};

const principles = [
  {
    kicker: "01 · Writing",
    title: "长期沉淀",
    body: "记录日常思考、设计观察与软件工程实践，不追逐热点，也不设字数门槛。",
  },
  {
    kicker: "02 · Photography",
    title: "保留留白",
    body: "摄影板块保持独立的观片节奏，不堆砌参数，把注意力留给光线与画面本身。",
  },
  {
    kicker: "03 · Privacy & Craft",
    title: "轻量无追踪",
    body: "全站采用纯静态生成，没有第三方广告、行为追踪脚本或数据库运行时依赖。",
  },
];

export default function AboutPage() {
  const posts = getPostSummaries();

  return (
    <section className="space-y-20 pt-8 sm:space-y-28 sm:pt-12">
      <header className="grid gap-10 lg:grid-cols-[0.62fr_0.38fr] lg:items-end">
        <div>
          <p className="editorial-kicker">About this space</p>
          <h1 className="mt-5 font-serif-cn text-[clamp(3.2rem,9vw,6.8rem)] leading-[0.94] tracking-[-0.045em] text-white">
            写字、拍照，
            <br />
            保持安静。
          </h1>
        </div>
        <div className="border-l border-white/12 pl-6">
          <p className="text-sm leading-8 text-white/56 sm:text-base">
            这里是 ZenviorX 的个人公开站，用来存放值得反复翻看的文字与照片。它不提供社交动态，也不收集访客数据。
          </p>
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        {principles.map((item) => (
          <div
            key={item.kicker}
            className="rounded-[24px] border border-white/10 bg-white/[0.025] p-6 sm:p-8"
          >
            <p className="editorial-kicker">{item.kicker}</p>
            <h2 className="mt-4 font-serif-cn text-2xl text-white">{item.title}</h2>
            <p className="mt-4 text-sm leading-7 text-white/56">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-10 border-t border-white/10 pt-14 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
        <div>
          <p className="editorial-kicker">Colophon</p>
          <h2 className="mt-3 font-serif-cn text-3xl text-white sm:text-4xl">站点结构与订阅</h2>
        </div>

        <div className="space-y-6 text-sm leading-8 text-white/58 sm:text-base">
          <p>
            文章以本地 Markdown 文件组织，构建期自动解析目录与阅读时长，并生成静态站点地图与 RSS 订阅源。
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <p className="text-[10px] uppercase tracking-[0.26em] text-white/35">Archive</p>
              <p className="mt-2 font-serif-cn text-2xl text-white">
                {posts.length} 篇文章 · {galleryItems.length} 帧影像
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <p className="text-[10px] uppercase tracking-[0.26em] text-white/35">Feed</p>
              <Link
                href="/feed.xml"
                className="mt-2 inline-flex items-center gap-2 font-serif-cn text-2xl text-white transition hover:text-white/75"
              >
                RSS 2.0 订阅 ↗
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/blog"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              阅读文章
            </Link>
            <Link
              href="/walkway"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/80 transition hover:border-white/45 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              浏览影集
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
