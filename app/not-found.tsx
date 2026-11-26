import Link from "next/link";

export default function NotFound() {
  return (
    <section className="glass-panel-light glass-panel-strong rounded-[28px] p-8 text-center md:p-14">
      <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">404</p>
      <h1 className="mt-4 text-4xl font-bold text-zinc-950">没有找到这个页面</h1>
      <p className="mt-4 text-base leading-8 text-zinc-600">链接可能已经变化，或者内容尚未公开。</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
        >
          返回首页
        </Link>
        <Link
          href="/blog"
          className="rounded-2xl border border-white/75 bg-white/75 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          浏览文章
        </Link>
        <Link
          href="/timeline"
          className="rounded-2xl border border-white/75 bg-white/75 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          查看建设轴
        </Link>
        <Link
          href="/walkway"
          className="rounded-2xl border border-white/75 bg-white/75 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          光影栈道
        </Link>
      </div>
    </section>
  );
}
