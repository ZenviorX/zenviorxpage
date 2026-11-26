import type { Metadata } from "next";
import { getPostSummaries } from "@/lib/posts";
import BlogList from "../components/BlogList";

export const metadata: Metadata = {
  title: "文章",
  description: "ZenviorX 的个人博客文章归档：建站日志、技术笔记与生活光影。",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const posts = getPostSummaries();

  return (
    <section className="space-y-8">
      <header className="glass-panel-light glass-panel-strong rounded-[28px] p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">THE JOURNAL</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-zinc-950 md:text-5xl">博客文章</h1>
            <p className="mt-3 max-w-2xl text-base leading-8 text-zinc-600">
              围绕建站日志、静态工程实践与日常光影观察展开的公开写作。
            </p>
          </div>
          <span className="rounded-full border border-white/80 bg-white/70 px-4 py-1.5 text-xs font-semibold text-sky-700">
            共 {posts.length} 篇记录
          </span>
        </div>
      </header>

      <BlogList posts={posts} />
    </section>
  );
}
