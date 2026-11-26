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
    <article className="pt-5 sm:pt-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-3 rounded-full border border-white/12 px-4 py-2 text-xs tracking-[0.12em] text-white/58 transition hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          ← 返回文章
        </Link>
        <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.12em] text-white/45">
          <span className="rounded-full border border-white/14 px-3 py-1 text-white/70">{post.category}</span>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>约 {post.readingMinutes} 分钟阅读</span>
        </div>
      </div>

      <header className="max-w-4xl pb-10">
        <h1 className="font-serif-cn text-4xl leading-tight text-white sm:text-6xl sm:leading-[1.12]">
          {post.title}
        </h1>
        {post.summary && (
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/58 sm:text-lg">{post.summary}</p>
        )}
        {post.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-xs text-white/55"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {post.cover && (
        <div className="viewer-frame mb-12 overflow-hidden rounded-[24px] sm:rounded-[34px]">
          <Image
            src={post.cover}
            alt={post.title}
            width={1600}
            height={1067}
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="max-h-[520px] w-full object-cover"
          />
        </div>
      )}

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
        <div className="min-w-0 max-w-3xl">
          <MarkdownContent blocks={blocks} />
        </div>

        {headings.length > 0 && (
          <aside className="hidden lg:block" aria-label="文章目录">
            <div className="sticky top-28 rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
              <p className="editorial-kicker">On this page</p>
              <nav className="mt-4 space-y-2.5">
                {headings.map((heading) => (
                  <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    className={`block text-xs leading-6 text-white/50 transition hover:text-white ${
                      heading.level === 3 ? "pl-3 text-white/38" : ""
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

      <nav aria-label="相邻文章" className="mt-16 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 sm:gap-6">
        {previous ? (
          <Link
            href={`/blog/${previous.slug}`}
            className="group rounded-[24px] border border-white/10 p-5 transition hover:border-white/25 hover:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:p-7"
          >
            <span className="text-[10px] uppercase tracking-[0.28em] text-white/30">Earlier</span>
            <span className="mt-3 block font-serif-cn text-xl text-white/78 group-hover:text-white sm:text-2xl">
              ← {previous.title}
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next && (
          <Link
            href={`/blog/${next.slug}`}
            className="group rounded-[24px] border border-white/10 p-5 text-right transition hover:border-white/25 hover:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:p-7"
          >
            <span className="text-[10px] uppercase tracking-[0.28em] text-white/30">Newer</span>
            <span className="mt-3 block font-serif-cn text-xl text-white/78 group-hover:text-white sm:text-2xl">
              {next.title} →
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
