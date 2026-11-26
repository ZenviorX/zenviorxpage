import type { Metadata } from "next";
import Link from "next/link";
import { getPostSummaries } from "@/lib/posts";
import BlogList from "../components/BlogList";

export const metadata: Metadata = {
  title: "文章",
  description: "ZenviorX 的个人博客文章归档：建站日记、随笔、光影观察与工程笔记。",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const posts = getPostSummaries();

  return (
    <section className="space-y-10">
      <header className="glass-panel-light glass-panel-strong grid gap-8 rounded-[28px] p-6 md:p-8 lg:grid-cols-[0.7fr_0.3fr] lg:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">THE JOURNAL</p>
          <h1 className="mt-4 text-4xl font-bold text-zinc-950 md:text-6xl">写作与笔记</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600">
            记录建站日记、技术取舍、光影观察与生活切片。所有内容均为纯静态生成，支持通过 RSS 订阅。
          </p>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-white/65 bg-white/60 p-4">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-zinc-500">
            <span>共收录</span>
            <span className="font-bold text-sky-700">{posts.length.toString().padStart(2, "0")} 篇文章</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              href="/timeline"
              className="rounded-xl border border-white/75 bg-white/80 px-3.5 py-2 text-xs font-semibold text-zinc-800 transition hover:bg-white"
            >
              建设轴 →
            </Link>
            <Link
              href="/feed.xml"
              className="rounded-xl bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-800"
            >
              RSS 订阅 ↗
            </Link>
          </div>
        </div>
      </header>

      <BlogList posts={posts} />
    </section>
  );
}
