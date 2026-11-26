import Image from "next/image";
import Link from "next/link";
import { getPostSummaries } from "@/lib/posts";
import { siteMilestones } from "@/lib/timeline";
import { walkwayAlbums } from "./components/lightWalkwayData";
import StatusBar from "./components/StatusBar";

export default function Home() {
  const allPosts = getPostSummaries();
  const leadPost = allPosts[0];
  const secondaryPosts = allPosts.slice(1, 4);
  const recentAlbums = walkwayAlbums.slice(0, 3);
  const latestDate = leadPost ? leadPost.date.replace(/-/g, ".") : "2026.11.26";

  return (
    <div className="space-y-12">
      <section className="grid gap-6 lg:grid-cols-[1.55fr_0.6fr] lg:items-stretch">
        <div className="glass-panel-light glass-panel-strong flex h-full flex-col justify-between rounded-[28px] p-6 md:p-8">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-zinc-500">Personal Blog</p>
            <h1 className="hero-title max-w-3xl">
              你好，我是 <span className="hero-title-accent">ZenviorX</span>
            </h1>
            <p className="mt-4 max-w-[44rem] text-base leading-8 text-zinc-600 md:text-lg">
              这是我的个人博客与光影空间。保持浅白毛玻璃的安静底色，在这里整理建站日记、技术手记与日常摄影。
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["建站日志", "技术笔记", "生活光影"].map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-600"
                >
                  # {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/55 pt-6">
            <Link
              href="/blog"
              className="rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(3,105,161,0.22)] transition hover:scale-[1.02] hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            >
              进入博客文章
            </Link>
            <Link
              href="/walkway"
              className="rounded-2xl border border-white/70 bg-white/75 px-5 py-3 text-sm font-semibold text-zinc-800 shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              浏览光影栈道
            </Link>
            <Link
              href="/timeline"
              className="rounded-2xl px-4 py-3 text-sm font-semibold text-sky-700 transition hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              站点建设轴 →
            </Link>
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
          <div className="mt-5 flex-1 text-center">
            <h2 className="text-2xl font-bold text-sky-700">ZenviorX</h2>
            <p className="mt-2 text-sm leading-7 text-zinc-600">
              写字、拍照、做一点安静的小网页。
            </p>
          </div>
        </div>
      </section>

      <StatusBar
        postCount={allPosts.length}
        albumCount={walkwayAlbums.length}
        milestoneCount={siteMilestones.length}
        latestDate={latestDate}
      />

      {leadPost && (
        <section aria-labelledby="latest-posts-heading">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Latest Writing</p>
              <h2 id="latest-posts-heading" className="mt-1.5 text-3xl font-bold text-zinc-950">
                最新文章
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-sky-700 transition hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              全部 {allPosts.length} 篇文章 →
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
            <article>
              <Link
                href={`/blog/${leadPost.slug}`}
                className="glass-panel-light glass-panel-strong group flex h-full flex-col overflow-hidden rounded-[28px] p-4 transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 md:p-5"
              >
                {leadPost.cover && (
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-white/40">
                    <Image
                      src={leadPost.cover}
                      alt={leadPost.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between px-1 pb-1 pt-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="rounded-full border border-sky-200 bg-sky-50/90 px-3 py-0.5 font-semibold text-sky-700">
                        {leadPost.category}
                      </span>
                      <time dateTime={leadPost.date} className="font-mono text-zinc-500">
                        {leadPost.date.replace(/-/g, ".")}
                      </time>
                      <span className="text-zinc-400">· 约 {leadPost.readingMinutes} 分钟阅读</span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold leading-snug text-zinc-950 transition group-hover:text-sky-700 md:text-[1.75rem]">
                      {leadPost.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-zinc-600 md:text-base">{leadPost.summary}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/60 pt-4 text-sm font-semibold text-sky-700">
                    <span>置顶推荐</span>
                    <span>阅读全文 →</span>
                  </div>
                </div>
              </Link>
            </article>

            <div className="flex flex-col gap-4">
              {secondaryPosts.map((post) => (
                <article key={post.slug} className="flex-1">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="glass-panel-light glass-panel-strong group flex h-full flex-col justify-between rounded-[24px] p-5 transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="rounded-full border border-sky-200 bg-sky-50/90 px-2.5 py-0.5 font-semibold text-sky-700">
                          {post.category}
                        </span>
                        <time dateTime={post.date} className="font-mono text-zinc-500">
                          {post.date.replace(/-/g, ".")}
                        </time>
                      </div>
                      <h3 className="mt-3 text-lg font-bold leading-snug text-zinc-950 transition group-hover:text-sky-700">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600">{post.summary}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                      <span>约 {post.readingMinutes} 分钟</span>
                      <span className="font-semibold text-sky-700">阅读 →</span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="walkway-preview-heading">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Light Walkway</p>
            <h2 id="walkway-preview-heading" className="mt-1.5 text-3xl font-bold text-zinc-950">
              光影近作
            </h2>
          </div>
          <Link
            href="/walkway"
            className="text-sm font-semibold text-sky-700 transition hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            进入光影栈道 →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {recentAlbums.map((album) => (
            <article key={album.id}>
              <Link
                href={`/walkway/${album.id}`}
                className="glass-panel-light glass-panel-strong group block overflow-hidden rounded-[24px] p-3 transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <div className="relative aspect-[3/2] overflow-hidden rounded-[16px] bg-white/40">
                  <Image
                    src={album.cover.src}
                    alt={album.cover.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="px-2 pb-1 pt-3.5">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="font-mono">{album.date}</span>
                    <span>{album.location}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-zinc-950 transition group-hover:text-sky-700">
                    {album.title}
                  </h3>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
