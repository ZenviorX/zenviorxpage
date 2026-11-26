"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "首页", active: (pathname: string) => pathname === "/" },
  {
    href: "/blog",
    label: "文章",
    active: (pathname: string) => pathname.startsWith("/blog"),
  },
  {
    href: "/walkway",
    label: "影集",
    active: (pathname: string) => pathname.startsWith("/walkway"),
  },
  {
    href: "/about",
    label: "关于",
    active: (pathname: string) => pathname.startsWith("/about"),
  },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-3 z-40 py-3 sm:top-5 sm:py-5">
      <div className="nav-shell flex items-center justify-between gap-3 rounded-full px-3.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:gap-3"
          aria-label="ZenviorX 个人博客首页"
        >
          <span className="brand-mark" aria-hidden="true">
            Z
          </span>
          <span className="min-w-0">
            <span className="hidden truncate text-sm font-semibold tracking-[0.14em] text-white sm:block sm:text-base">
              ZENVIORX
            </span>
            <span className="hidden text-[9px] uppercase tracking-[0.32em] text-white/45 sm:block">
              Journal &amp; Light
            </span>
          </span>
        </Link>

        <nav aria-label="主导航" className="flex items-center rounded-full bg-white/[0.045] p-1">
          {navItems.map((item) => {
            const isActive = item.active(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-xs font-medium tracking-[0.08em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:px-5 sm:py-2 sm:text-sm sm:tracking-[0.12em] ${
                  isActive
                    ? "bg-white text-zinc-950 shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
