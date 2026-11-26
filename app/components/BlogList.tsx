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
    <div className="space-y-8">
      <div className="glass-panel-light glass-panel-strong flex flex-col gap-5 rounded-[24px] p-5 sm:p-6">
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
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.08em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    active
                      ? "bg-sky-700 text-white shadow-sm"
                      : "border border-white/75 bg-white/65 text-zinc-700 hover:bg-white"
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
              className="w-full rounded-full border border-white/80 bg-white/75 px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-sky-500 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            />
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-white/60 pt-4">
            <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-500">Tags</span>
            {allTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag)}
                  aria-pressed={active}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    active
                      ? "border border-sky-300 bg-sky-100 text-sky-800"
                      : "border border-white/75 bg-white/55 text-zinc-600 hover:bg-white hover:text-zinc-900"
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
                className="ml-auto text-xs font-semibold text-sky-700 underline underline-offset-4 transition hover:text-sky-900"
              >
                重置筛选
              </button>
            )}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel-light glass-panel-strong rounded-[26px] px-6 py-16 text-center">
          <p className="text-2xl font-bold text-zinc-900">没有找到匹配的文章。</p>
          <p className="mt-3 text-sm text-zinc-600">可以尝试更换关键词，或清空当前的分类与标签筛选。</p>
        </div>
      ) : (
        <div className="grid gap-5">
          {filtered.map((post) => (
            <article key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="glass-panel-light glass-panel-strong group grid gap-4 rounded-[26px] p-6 transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 lg:grid-cols-[0.22fr_0.78fr] lg:gap-8"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-500 lg:flex-col lg:items-start lg:justify-start lg:pt-1">
                  <time dateTime={post.date} className="font-mono font-semibold text-zinc-600">
                    {formatCompactDate(post.date)}
                  </time>
                  <span className="rounded-full border border-sky-200 bg-sky-50/90 px-3 py-0.5 text-[11px] font-semibold text-sky-700">
                    {post.category}
                  </span>
                  <span>约 {post.readingMinutes} 分钟</span>
                </div>

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-2xl font-bold text-zinc-950 transition group-hover:text-sky-700">
                      {post.title}
                    </h2>
                    <span
                      className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/75 bg-white/70 text-sm font-semibold text-sky-700 transition duration-300 group-hover:bg-sky-700 group-hover:text-white sm:flex"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base">{post.summary}</p>
                  {post.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/65 px-2.5 py-0.5 text-xs text-zinc-600">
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
