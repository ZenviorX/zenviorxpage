"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { href: "/", label: "首页", match: (pathname: string) => pathname === "/" },
  {
    href: "/blog",
    label: "文章",
    match: (pathname: string) => pathname.startsWith("/blog"),
  },
  {
    href: "/walkway",
    label: "光影栈道",
    match: (pathname: string) => pathname.startsWith("/walkway"),
  },
  {
    href: "/timeline",
    label: "建设轴",
    match: (pathname: string) => pathname.startsWith("/timeline"),
  },
  {
    href: "/about",
    label: "关于",
    match: (pathname: string) => pathname.startsWith("/about"),
  },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenForPath(null);
    };

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenForPath(null);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="sticky top-4 z-30 mb-10">
      <div className="glass-panel-light glass-panel-strong flex items-center justify-between rounded-2xl px-5 py-4">
        <Link
          href="/"
          className="rounded-md text-lg font-semibold tracking-wide text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          ZenviorX
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {navItems.map((item) => {
            const isActive = item.match(pathname);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isActive ? "text-sky-700" : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-sky-700"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpenForPath(menuOpen ? null : pathname)}
          className="relative z-30 flex h-10 w-10 items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 md:hidden"
          aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
            <span
              className={`block h-[2px] rounded-full bg-zinc-700 transition-all duration-300 ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] rounded-full bg-zinc-700 transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] rounded-full bg-zinc-700 transition-all duration-300 ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="移动端主导航"
            initial={reduceMotion ? false : { opacity: 0, y: -12, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scaleY: 0.95 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
            className="mt-2 overflow-hidden rounded-2xl border border-white/50 bg-white/90 shadow-lg backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 p-3">
              {navItems.map((item) => {
                const isActive = item.match(pathname);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      isActive
                        ? "bg-sky-50 text-sky-700"
                        : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
