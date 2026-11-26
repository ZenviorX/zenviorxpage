import type { Metadata } from "next";
import Link from "next/link";
import { getPostSummaries } from "@/lib/posts";
import { siteMilestones } from "@/lib/timeline";
import { walkwayAlbums } from "../components/lightWalkwayData";
import StatusBar from "../components/StatusBar";

export const metadata: Metadata = {
  title: "建设轴",
  description: "ZenviorX 个人博客自 2026 年 4 月建站以来的演进时间轴与纪念记录。",
  alternates: { canonical: "/timeline/" },
};

const timelineStats = [
  { label: "建站起点", value: "2026.04.19" },
  { label: "关键里程碑", value: `${siteMilestones.length.toString().padStart(2, "0")} 个` },
  { label: "设计归位", value: "浅白毛玻璃" },
];

export default function TimelinePage() {
  const posts = getPostSummaries();
  const latestDate = posts[0] ? posts[0].date.replace(/-/g, ".") : "2026.11.26";

  return (
    <section className="space-y-10">
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr] xl:items-end">
        <div className="glass-panel-light glass-panel-strong rounded-[28px] p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">SITE CHRONICLE</p>
          <h1 className="mt-4 text-4xl font-bold text-zinc-950 md:text-5xl">站点建设轴</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600">
            从 2026 年 4 月的第一份静态网页，到 7 月 15 日的工程加固与插曲，再到今天回归浅白毛玻璃并长成个人博客。把走过的版本刻在时间线上，留作纪念。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/blog/site-building-diary"
              className="rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(3,105,161,0.22)] transition hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              阅读《建站日记》
            </Link>
            <Link
              href="/blog"
              className="rounded-2xl border border-white/65 bg-white/75 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              全部博客文章
            </Link>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
          {timelineStats.map((item) => (
            <div
              key={item.label}
              className="glass-panel-light glass-panel-strong flex items-center justify-between rounded-[22px] px-5 py-4"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">{item.label}</span>
              <span className="text-xl font-bold text-sky-700">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <StatusBar
        postCount={posts.length}
        albumCount={walkwayAlbums.length}
        milestoneCount={siteMilestones.length}
        latestDate={latestDate}
      />

      <div className="relative pl-6 md:pl-8">
        <div className="absolute bottom-2 left-[11px] top-2 w-0.5 rounded-full bg-white/75 md:left-[15px]" aria-hidden="true" />

        <div className="space-y-6">
          {siteMilestones.map((item) => (
            <article key={item.id} className="relative">
              <div
                className={`absolute -left-[22px] top-7 h-4 w-4 rounded-full border-4 border-white shadow-sm md:-left-[26px] ${
                  item.highlight ? "bg-sky-600 ring-4 ring-sky-200/70" : "bg-zinc-400"
                }`}
                aria-hidden="true"
              />

              <div className="glass-panel-light glass-panel-strong rounded-[26px] p-6 transition hover:-translate-y-0.5 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold tracking-[0.14em] text-zinc-500">
                      {item.date}
                    </span>
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                        item.highlight
                          ? "border border-sky-200 bg-sky-100/90 text-sky-800"
                          : "border border-white/80 bg-white/75 text-zinc-700"
                      }`}
                    >
                      {item.phase}
                    </span>
                  </div>
                  {item.commit && (
                    <span className="rounded-lg bg-zinc-900/5 px-2.5 py-1 font-mono text-xs text-zinc-500">
                      {item.commit}
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-xl font-bold text-zinc-950 md:text-2xl">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-zinc-700 md:text-base">{item.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/75 bg-white/75 px-3 py-1 text-xs font-medium text-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
