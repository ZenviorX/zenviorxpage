import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[62svh] flex-col items-center justify-center py-16 text-center">
      <p className="editorial-kicker">404 · Lost frame</p>
      <h1 className="mt-6 font-serif-cn text-5xl text-white sm:text-7xl">这一帧没有找到。</h1>
      <p className="mt-6 max-w-lg text-sm leading-8 text-white/45">它可能已经被移动，或者从未出现在这面照片墙上。</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
          返回首页
        </Link>
        <Link href="/blog" className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/65 transition hover:border-white/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
          浏览文章
        </Link>
        <Link href="/walkway" className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white/65 transition hover:border-white/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
          浏览影集
        </Link>
      </div>
    </section>
  );
}
