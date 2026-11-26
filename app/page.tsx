import Image from "next/image";
import Link from "next/link";
import { getFeaturedPosts } from "@/lib/posts";
import { siteMilestones } from "@/lib/timeline";
import StatusBar from "./components/StatusBar";

const featuredCards = [
  {
    title: "博客文章",
    desc: "按时间与主题沉淀随笔、建站日记、设计观察与工程笔记，支持关键词与标签检索。",
    tag: "Journal",
    href: "/blog",
  },
  {
    title: "光影栈道",
    desc: "沿时间线展开的独立摄影相册，保留堆叠质感与安静的观片节奏。",
    tag: "Walkway",
    href: "/walkway",
  },
  {
    title: "站点建设轴",
    desc: "记录自 2026 年 4 月建站以来的版本演进、弯路复盘与回到浅白毛玻璃的纪念。",
    tag: "Chronicle",
    href: "/timeline",
  },
];

export default function Home() {
  const latestPosts = getFeaturedPosts(3);
  const recentMilestones = siteMilestones.slice(-3).reverse();

  return (
    <>
      <section className="grid gap-6 lg:grid-cols-[1.55fr_0.6fr] lg:items-stretch">
        <div className="glass-panel-light glass-panel-strong h-full rounded-[28px] p-6 md:p-8">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-zinc-500">Personal Blog &amp; Homepage</p>
          <h1 className="hero-title max-w-3xl">
            你好，我是 <span className="hero-title-accent">ZenviorX</span>
          </h1>
          <p className="mt-3 text-sm font-semibold tracking-wide text-sky-700">个人博客 · 建站记录 · 光影栈道</p>
          <p className="mt-6 max-w-[46rem] text-base leading-8 text-zinc-600 md:text-lg">
            这里是我的个人博客与主页空间。回到熟悉的浅白毛玻璃质感，用文字沉淀日常思考与工程笔记，也用光影栈道记录生活里值得停留的瞬间。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/blog"
              className="rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(3,105,161,0.22)] transition hover:scale-[1.02] hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            >
              阅读文章
            </Link>
            <Link
              href="/timeline"
              className="rounded-2xl border border-white/60 bg-white/72 px-5 py-3 text-sm font-semibold text-zinc-800 shadow-sm transition hover:bg-white/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              查看建设轴
            </Link>
            <Link
              href="/walkway"
              className="rounded-2xl border border-white/60 bg-white/50 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              进入光影栈道
            </Link>
          </div>

          <div id="about" className="mt-10 border-t border-white/50 pt-7">
            <div className="mb-3 text-sm text-zinc-500">当前方向</div>
            <h2 className="max-w-4xl text-[1.6rem] font-bold leading-[1.2] text-sky-700 md:text-[2rem]">
              在写作沉淀、工程实践与光影记录之间保持安静生长
            </h2>
            <p className="mt-4 max-w-4xl text-base leading-8 text-zinc-600 md:text-lg">
              全站采用纯静态导出与本地 Markdown 管理，没有广告与追踪脚本，只保留清晰可回溯的记录。
            </p>
          </div>
        </div>

        <div className="glass-panel-light glass-panel-strong flex h-full flex-col rounded-[28px] p-5">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/avatar.jpg"
              alt="ZenviorX 头像"
              width={1280}
              height={1280}
              priority
              sizes="(max-width: 1024px) 100vw, 28vw"
              className="h-auto w-full object-cover transition duration-500 hover:scale-[1.03]"
            />
          </div>
          <div className="mt-5 flex-1">
            <h2 className="text-center text-3xl font-bold text-sky-700">ZenviorX</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600">
              写点文章，折腾一点网页工程，也用镜头留住日常里的光影与颜色。
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8" aria-label="站点状态">
        <StatusBar />
      </section>

      <section id="featured" className="mt-12">
        <div className="mb-5">
          <div className="text-sm text-zinc-500">Explore</div>
          <h2 className="mt-2 text-3xl font-bold text-zinc-900">浏览主要内容</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass-panel-light glass-panel-strong group rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <div className="inline-flex rounded-full border border-sky-200 bg-sky-50/85 px-3 py-1 text-xs font-medium text-sky-700">
                {card.tag}
              </div>
              <h3 className="mt-4 text-xl font-semibold text-zinc-900 group-hover:text-sky-700">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">{card.desc}</p>
              <span className="mt-5 inline-flex text-sm font-semibold text-sky-700">进入查看 →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="latest-posts-heading">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <div className="text-sm text-zinc-500">Latest Writing</div>
            <h2 id="latest-posts-heading" className="mt-2 text-3xl font-bold text-zinc-900">
              近期文章与建站日记
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-semibold text-sky-700 transition hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            全部文章 →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {latestPosts.map((post) => (
            <article key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="glass-panel-light glass-panel-strong group flex h-full flex-col justify-between rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="rounded-full border border-sky-200 bg-sky-50/85 px-2.5 py-0.5 font-medium text-sky-700">
                      {post.category}
                    </span>
                    <time dateTime={post.date} className="font-mono text-zinc-500">
                      {post.date.replace(/-/g, ".")}
                    </time>
                  </div>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-zinc-950 group-hover:text-sky-700">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-600">{post.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/60 pt-4 text-xs font-medium text-zinc-500">
                  <span>约 {post.readingMinutes} 分钟阅读</span>
                  <span className="font-semibold text-sky-700">阅读全文 →</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-panel-light glass-panel-strong rounded-[28px] p-7 md:p-8">
          <div className="mb-3 flex items-center justify-between gap-4">
            <span className="text-sm text-zinc-500">Build Chronicle</span>
            <Link href="/timeline" className="text-sm font-semibold text-sky-700 hover:text-sky-900">
              完整建设轴 →
            </Link>
          </div>
          <h2 className="text-2xl font-bold text-zinc-950 md:text-3xl">从 2026-04-19 至今的站点足迹</h2>
          <div className="mt-6 space-y-4">
            {recentMilestones.map((milestone) => (
              <div key={milestone.id} className="rounded-2xl border border-white/65 bg-white/60 px-4 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-sky-700">{milestone.date}</span>
                  <span className="rounded-full bg-white/80 px-2.5 py-0.5 font-medium text-zinc-600">
                    {milestone.phase}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-zinc-900">{milestone.title}</p>
                <p className="mt-1 text-xs leading-6 text-zinc-600">{milestone.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel-light glass-panel-strong flex flex-col justify-between rounded-[28px] p-7 md:p-8">
          <div>
            <div className="mb-3 text-sm text-zinc-500">About &amp; Feed</div>
            <h2 className="text-2xl font-bold text-zinc-950">关于与订阅</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600">
              本博客完全静态托管，支持标准 RSS 2.0 订阅。图库图片已在仓库层无损剥离拍摄元数据，全站不设任何追踪统计脚本。
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="rounded-2xl border border-white/65 bg-white/75 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              关于本站
            </Link>
            <Link
              href="/feed.xml"
              className="rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              RSS 订阅 ↗
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
