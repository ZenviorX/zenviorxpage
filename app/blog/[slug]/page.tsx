import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarkdownContent from "@/app/components/MarkdownContent";
import { formatPostDate, getAdjacentPosts, getAllPosts, getPostBySlug } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return { title: "文章未找到" };

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      images: post.cover ? [{ url: post.cover, alt: post.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: post.cover ? [post.cover] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { previous, next } = getAdjacentPosts(post.slug);
  const { blocks, headings } = post.parsed;

  return (
    <article className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-xl border border-white/70 bg-white/70 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          ← 返回文章
        </Link>
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-600">
          <span className="rounded-full border border-sky-200 bg-sky-50/90 px-3 py-1 font-semibold text-sky-700">
            {post.category}
          </span>
          <time dateTime={post.date} className="rounded-full bg-white/70 px-3 py-1">
            {formatPostDate(post.date)}
          </time>
          <span className="rounded-full bg-white/70 px-3 py-1">约 {post.readingMinutes} 分钟阅读</span>
        </div>
      </div>

      <header className="glass-panel-light glass-panel-strong rounded-[28px] p-6 md:p-8">
        <h1 className="font-serif-cn text-3xl font-bold leading-tight text-zinc-950 sm:text-5xl sm:leading-[1.15]">
          {post.title}
        </h1>
        {post.summary && (
          <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">{post.summary}</p>
        )}
        {post.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {post.cover && (
        <div className="glass-panel-light glass-panel-strong overflow-hidden rounded-[28px] p-3">
          <Image
            src={post.cover}
            alt={post.title}
            width={1600}
            height={1067}
            priority
            sizes="(max-width: 1200px) 100vw, 1100px"
            className="max-h-[460px] w-full rounded-[20px] object-cover"
          />
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="glass-panel-light glass-panel-strong min-w-0 rounded-[28px] p-6 md:p-9">
          <MarkdownContent blocks={blocks} />
        </div>

        {headings.length > 0 && (
          <aside className="hidden lg:block" aria-label="文章目录">
            <div className="glass-panel-light glass-panel-strong sticky top-28 rounded-[24px] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">On this page</p>
              <nav className="mt-4 space-y-2.5">
                {headings.map((heading) => (
                  <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    className={`block text-xs leading-6 text-zinc-600 transition hover:text-sky-700 ${
                      heading.level === 3 ? "pl-3 text-zinc-500" : "font-medium"
                    }`}
                  >
                    {heading.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        )}
      </div>

      <nav aria-label="相邻文章" className="grid gap-4 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/blog/${previous.slug}`}
            className="glass-panel-light glass-panel-strong group rounded-[24px] p-5 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">Earlier</span>
            <span className="mt-2 block text-lg font-bold text-zinc-900 group-hover:text-sky-700">
              ← {previous.title}
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next && (
          <Link
            href={`/blog/${next.slug}`}
            className="glass-panel-light glass-panel-strong group rounded-[24px] p-5 text-right transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">Newer</span>
            <span className="mt-2 block text-lg font-bold text-zinc-900 group-hover:text-sky-700">
              {next.title} →
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
