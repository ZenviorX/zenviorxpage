"use client";

import Image from "next/image";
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

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    }
    return [
      { name: "全部", count: posts.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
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
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="文章专栏筛选">
            {categoryCounts.map(({ name, count }) => {
              const active = selectedCategory === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelectedCategory(name)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.06em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    active
                      ? "bg-sky-700 text-white shadow-sm"
                      : "border border-white/75 bg-white/65 text-zinc-700 hover:bg-white"
                  }`}
                >
                  {name} ({count})
                </button>
              );
            })}
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("全部");
                setSelectedTag(null);
                setQuery("");
              }}
              className="text-xs font-semibold text-sky-700 underline underline-offset-4 transition hover:text-sky-900"
            >
              重置筛选
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="glass-panel-light glass-panel-strong rounded-[26px] px-6 py-16 text-center">
            <p className="text-2xl font-bold text-zinc-900">没有找到匹配的文章。</p>
            <p className="mt-3 text-sm text-zinc-600">可以尝试更换关键词，或清空当前的专栏与标签筛选。</p>
          </div>
        ) : (
          <div className="grid gap-5">
            {filtered.map((post) => (
              <article key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="glass-panel-light glass-panel-strong group grid gap-5 rounded-[26px] p-5 transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-center"
                >
                  {post.cover ? (
                    <div className="relative aspect-[3/2] overflow-hidden rounded-[18px] bg-white/40">
                      <Image
                        src={post.cover}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 200px"
                        className="object-cover transition duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[3/2] items-center justify-center rounded-[18px] bg-white/55 text-xs font-mono text-zinc-400">
                      {formatCompactDate(post.date)}
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-500">
                      <span className="rounded-full border border-sky-200 bg-sky-50/90 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700">
                        {post.category}
                      </span>
                      <time dateTime={post.date} className="font-mono font-semibold text-zinc-600">
                        {formatCompactDate(post.date)}
                      </time>
                      <span>· 约 {post.readingMinutes} 分钟</span>
                    </div>

                    <h2 className="mt-2.5 text-xl font-bold text-zinc-950 transition group-hover:text-sky-700 sm:text-2xl">
                      {post.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-7 text-zinc-600">{post.summary}</p>

                    {post.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-white/70 px-2.5 py-0.5 text-xs text-zinc-600">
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

      <aside className="space-y-5 lg:sticky lg:top-28" aria-label="博客侧边栏">
        <div className="glass-panel-light glass-panel-strong rounded-[24px] p-5">
          <label htmlFor="blog-search-input" className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
            站内检索
          </label>
          <input
            id="blog-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索标题、摘要或标签…"
            className="mt-3 w-full rounded-2xl border border-white/80 bg-white/80 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-sky-500 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          />
        </div>

        {allTags.length > 0 && (
          <div className="glass-panel-light glass-panel-strong rounded-[24px] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500">标签索引</p>
            <div className="mt-3 flex flex-wrap gap-2">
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
                        : "border border-white/75 bg-white/60 text-zinc-600 hover:bg-white hover:text-zinc-900"
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="glass-panel-light glass-panel-strong rounded-[24px] p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500">专题纪念</p>
          <h3 className="mt-2 text-lg font-bold text-zinc-950">站点建设轴</h3>
          <p className="mt-2 text-xs leading-6 text-zinc-600">
            记录这个博客自 2026 年 4 月以来的每次改版与 7·15 版本回归。
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/timeline"
              className="rounded-xl bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-800"
            >
              查看建设轴 →
            </Link>
            <Link
              href="/feed.xml"
              className="rounded-xl border border-white/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-zinc-800 transition hover:bg-white"
            >
              RSS 订阅 ↗
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
