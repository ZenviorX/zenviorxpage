import type { Metadata } from "next";
import Link from "next/link";
import { getPostSummaries } from "@/lib/posts";
import BlogList from "../components/BlogList";

export const metadata: Metadata = {
  title: "文章",
  description: "ZenviorX 的个人博客文章归档：随笔、光影观察、设计与工程笔记。",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const posts = getPostSummaries();

  return (
    <section>
      <header className="grid gap-10 pb-12 pt-8 sm:pb-16 sm:pt-12 lg:grid-cols-[0.72fr_0.28fr] lg:items-end">
        <div>
          <p className="editorial-kicker">The journal</p>
          <h1 className="mt-5 font-serif-cn text-[clamp(3.6rem,10vw,7.5rem)] leading-[0.9] tracking-[-0.05em] text-white">
            写作与
            <br />
            笔记。
          </h1>
        </div>
        <div className="border-l border-white/12 pl-6 lg:mb-2">
          <p className="text-sm leading-8 text-white/54">
            记录生活切片、技术取舍与视觉观察。所有内容均为纯静态生成，支持通过 RSS 订阅更新。
          </p>
          <div className="mt-5 flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-white/32">
            <span>{posts.length.toString().padStart(2, "0")} essays</span>
            <Link href="/feed.xml" className="text-white/55 transition hover:text-white">
              RSS 订阅 ↗
            </Link>
          </div>
        </div>
      </header>

      <BlogList posts={posts} />
    </section>
  );
}
