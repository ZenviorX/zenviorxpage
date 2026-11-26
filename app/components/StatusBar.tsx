"use client";

import Image from "next/image";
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

const statusItems = [
  { label: "博客文章", value: "已上线" },
  { label: "建设时间轴", value: "已收录" },
  { label: "光影栈道", value: "已归档" },
  { label: "订阅 RSS", value: "已就绪" },
];

export default function StatusBar() {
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
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1 text-[0.82rem] font-semibold text-zinc-700">
            <Image src="/icon/heart.svg" alt="" width={16} height={16} className="animate-pulse" />
            <span>建站计时</span>
          </div>

          <div className="mt-2.5 text-[1rem] font-bold text-sky-700 md:text-[1.06rem]">
            {uptime
              ? `${uptime.days} 天 ${uptime.hours} 小时 ${uptime.minutes} 分 ${uptime.seconds} 秒`
              : "正在计算…"}
          </div>

          <div className="mt-2 text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            SINCE 2026-04-19
          </div>
        </div>

        <div className="border-t border-white/60 px-4 py-3 lg:border-l lg:border-t-0">
          <div className="grid items-center gap-3 lg:grid-cols-[180px_1fr]">
            <div className="flex items-center whitespace-nowrap text-[1.08rem] font-bold text-zinc-950 md:text-[1.15rem]">
              <span>站点持续更新中</span>
              <span className="status-dots ml-1 inline-flex" aria-hidden="true">
                <span>.</span><span>.</span><span>.</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {statusItems.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/70 bg-white/72 px-3 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] tracking-[0.08em] text-zinc-500">
                      {item.label}
                    </span>
                    <span className="whitespace-nowrap text-sm font-semibold text-zinc-900">
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
