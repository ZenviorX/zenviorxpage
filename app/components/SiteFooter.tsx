import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-14 border-t border-white/55 py-8 text-sm text-zinc-600">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ZenviorX. 持续记录，持续完善。</p>
        <nav aria-label="页脚导航" className="flex flex-wrap gap-5">
          <Link
            className="font-semibold transition hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            href="/blog"
          >
            文章
          </Link>
          <Link
            className="font-semibold transition hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            href="/walkway"
          >
            光影栈道
          </Link>
          <Link
            className="font-semibold transition hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            href="/timeline"
          >
            建设轴
          </Link>
          <Link
            className="font-semibold transition hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            href="/about"
          >
            关于
          </Link>
          <Link
            className="font-semibold transition hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            href="/feed.xml"
          >
            RSS
          </Link>
        </nav>
      </div>
    </footer>
  );
}
