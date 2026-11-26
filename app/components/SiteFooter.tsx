import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10 py-8 text-xs tracking-[0.08em] text-white/42 sm:mt-28 sm:py-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p>© {new Date().getFullYear()} ZenviorX</p>
          <nav aria-label="页脚导航" className="flex flex-wrap items-center gap-4 text-white/48">
            <Link href="/blog" className="transition hover:text-white">
              文章
            </Link>
            <Link href="/walkway" className="transition hover:text-white">
              影集
            </Link>
            <Link href="/about" className="transition hover:text-white">
              关于
            </Link>
            <Link href="/feed.xml" className="transition hover:text-white">
              RSS
            </Link>
          </nav>
        </div>
        <p className="font-serif-cn text-sm tracking-normal text-white/50">留住那些没有再次发生的光。</p>
      </div>
    </footer>
  );
}
