"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostSummary } from "@/lib/posts";

function formatCompactDate(dateStr: string): string {
  return dateStr.replace(/-/g, ".");
}

export default function BlogList({ posts }: { posts: PostSummary[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("全部");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((post) => post.category)));
    return ["全部", ...unique];
  }, [posts]);

  const allTags = useMemo(() => {
    return Array.from(new Set(posts.flatMap((post) => post.tags)));
  }, [posts]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== "全部" && post.category !== selectedCategory) {
        return false;
      }
      if (selectedTag && !post.tags.includes(selectedTag)) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = [post.title, post.summary, post.category, ...post.tags].join(" ").toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [posts, query, selectedCategory, selectedTag]);

  const hasActiveFilter = selectedCategory !== "全部" || selectedTag !== null || query.trim() !== "";

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-5 rounded-[24px] border border-white/10 bg-white/[0.025] p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="文章分类筛选">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-xs tracking-[0.12em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                    active
                      ? "bg-white text-zinc-950 font-medium"
                      : "border border-white/12 text-white/60 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索标题、摘要或标签…"
              aria-label="搜索文章"
              className="w-full rounded-full border border-white/15 bg-black/25 px-4 py-2 text-sm text-white placeholder:text-white/35 focus:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            />
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
            <span className="mr-1 text-[10px] uppercase tracking-[0.26em] text-white/35">Tags</span>
            {allTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag)}
                  aria-pressed={active}
                  className={`rounded-full px-3 py-1 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                    active
                      ? "bg-white/20 text-white border border-white/40"
                      : "border border-white/10 text-white/48 hover:border-white/25 hover:text-white/80"
                  }`}
                >
                  # {tag}
                </button>
              );
            })}
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("全部");
                  setSelectedTag(null);
                  setQuery("");
                }}
                className="ml-auto text-xs text-white/45 underline underline-offset-4 transition hover:text-white"
              >
                重置筛选
              </button>
            )}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[24px] border border-white/10 bg-white/[0.02] px-6 py-16 text-center">
          <p className="font-serif-cn text-2xl text-white/80">没有找到匹配的文章。</p>
          <p className="mt-3 text-sm text-white/45">可以尝试更换关键词，或清空当前的分类与标签筛选。</p>
        </div>
      ) : (
        <div className="divide-y divide-white/10 border-y border-white/10">
          {filtered.map((post) => (
            <article key={post.slug} className="group py-7 sm:py-9">
              <Link
                href={`/blog/${post.slug}`}
                className="grid gap-4 rounded-2xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 lg:grid-cols-[0.24fr_0.76fr] lg:gap-10"
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs tracking-[0.12em] text-white/45 lg:flex-col lg:items-start lg:justify-start lg:pt-1.5">
                  <time dateTime={post.date} className="font-mono text-white/55">
                    {formatCompactDate(post.date)}
                  </time>
                  <span className="rounded-full border border-white/14 px-2.5 py-0.5 text-[11px] text-white/65">
                    {post.category}
                  </span>
                  <span className="text-white/35">约 {post.readingMinutes} 分钟</span>
                </div>

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-serif-cn text-2xl text-white transition group-hover:text-white/85 sm:text-3xl">
                      {post.title}
                    </h2>
                    <span
                      className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm text-white/65 transition duration-300 group-hover:border-white group-hover:bg-white group-hover:text-zinc-950 sm:flex"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-white/56 sm:text-base">{post.summary}</p>
                  {post.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span key={tag} className="text-xs text-white/38">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
