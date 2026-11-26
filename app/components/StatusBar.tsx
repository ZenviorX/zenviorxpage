"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "../site";

const SITE_START_DATE = new Date(siteConfig.startDate);

function pad(num: number) {
  return String(num).padStart(2, "0");
}

function formatNow(date: Date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function getUptimeParts(startDate: Date, now: Date) {
  const diff = Math.max(0, now.getTime() - startDate.getTime());
  const totalSeconds = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

type StatusBarProps = {
  postCount?: number;
  albumCount?: number;
  milestoneCount?: number;
  latestDate?: string;
};

export default function StatusBar({
  postCount = 5,
  albumCount = 5,
  milestoneCount = 7,
  latestDate = "2026.11.26",
}: StatusBarProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const initial = window.setTimeout(() => setNow(new Date()), 0);
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
    };
  }, []);

  const uptime = now ? getUptimeParts(SITE_START_DATE, now) : null;

  const statusItems = [
    { label: "文章归档", value: `${postCount} 篇`, href: "/blog" },
    { label: "光影栈道", value: `${albumCount} 组`, href: "/walkway" },
    { label: "建设节点", value: `${milestoneCount} 个`, href: "/timeline" },
    { label: "最近更新", value: latestDate, href: "/blog" },
  ];

  return (
    <section className="overflow-hidden rounded-[18px] border border-white/70 bg-white/58 shadow-[0_8px_22px_rgba(15,23,42,0.06)] backdrop-blur-[10px]">
      <div className="grid lg:grid-cols-[190px_280px_1fr]">
        <div className="flex items-center justify-center bg-[linear-gradient(180deg,#0f172a_0%,#090d16_100%)] px-4 py-3">
          <time
            dateTime={now?.toISOString()}
            className="font-mono text-[1.7rem] font-bold tracking-[0.08em] text-white md:text-[1.9rem]"
            aria-label={now ? `当前时间 ${formatNow(now)}` : "正在读取当前时间"}
          >
            {now ? formatNow(now) : "--:--:--"}
          </time>
        </div>

        <div className="border-t border-white/60 px-4 py-3 lg:border-l lg:border-t-0">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1 text-[0.82rem] font-semibold text-zinc-700">
              <Image src="/icon/heart.svg" alt="" width={16} height={16} className="animate-pulse" />
              <span>建站计时</span>
            </div>
            <span className="text-[10px] font-mono tracking-[0.16em] text-zinc-400">SINCE 2026-04-19</span>
          </div>

          <div className="mt-2.5 text-[1rem] font-bold text-sky-700 md:text-[1.06rem]">
            {uptime
              ? `${uptime.days} 天 ${uptime.hours} 小时 ${uptime.minutes} 分 ${uptime.seconds} 秒`
              : "正在计算…"}
          </div>
        </div>

        <div className="border-t border-white/60 px-4 py-3 lg:border-l lg:border-t-0">
          <div className="grid items-center gap-3 lg:grid-cols-[168px_1fr]">
            <div className="flex items-center whitespace-nowrap text-[1.05rem] font-bold text-zinc-950">
              <span>站点持续运行中</span>
              <span className="status-dots ml-1 inline-flex" aria-hidden="true">
                <span>.</span><span>.</span><span>.</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {statusItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-2xl border border-white/75 bg-white/75 px-3 py-2 transition hover:border-sky-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  <div className="text-[11px] tracking-[0.06em] text-zinc-500">{item.label}</div>
                  <div className="mt-0.5 whitespace-nowrap text-sm font-bold text-zinc-900">{item.value}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
