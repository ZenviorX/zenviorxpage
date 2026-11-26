import Image from "next/image";
import Link from "next/link";
import { walkwayAlbums, walkwayTimeline } from "./lightWalkwayData";

const totalAlbums = walkwayAlbums.length;
const totalPhotos = walkwayAlbums.reduce((sum, album) => sum + album.photos.length, 0);
const activeYears = new Set(walkwayAlbums.map((album) => album.year)).size;

const walkwayStats = [
  { label: "ALBUMS", value: totalAlbums },
  { label: "PHOTOS", value: totalPhotos },
  { label: "YEARS", value: activeYears },
];

export default function LightWalkway() {
  return (
    <section id="walkway" className="mt-4">
      <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr] xl:items-start">
        <div className="max-w-4xl">
          <div className="text-sm tracking-[0.28em] text-zinc-500">LIGHT WALKWAY</div>
          <h1 className="mt-4 text-[2.6rem] font-bold leading-none text-zinc-950 [text-shadow:0_2px_12px_rgba(255,255,255,0.28)] md:text-[4rem]">
            光影栈道
          </h1>
          <p className="mt-6 max-w-4xl text-base leading-8 text-zinc-700 md:text-lg">
            让光影沿着时间缓慢延伸，记录林荫、城市与日常生活中值得停留的片刻。
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {walkwayStats.map((item) => (
            <div
              key={item.label}
              className="rounded-[24px] bg-white/58 px-5 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.06)] backdrop-blur-[10px]"
            >
              <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">{item.label}</div>
              <div className="mt-3 text-[2rem] font-bold leading-none text-zinc-950">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="min-w-0 xl:pr-2" aria-label="摄影时间线">
          <div className="mb-4 text-sm tracking-[0.24em] text-zinc-500">TIMELINE</div>
          <div className="relative pl-5">
            <div className="absolute bottom-1 left-[7px] top-1 w-px bg-zinc-300/90" />
            <div className="space-y-3">
              {walkwayTimeline.map((item) => (
                <div key={`${item.date}-${item.title}`} className="relative">
                  <div className="absolute left-[-14px] top-[7px] h-3 w-3 rounded-full bg-sky-600 shadow-[0_0_0_4px_rgba(255,255,255,0.72)]" />
                  <div className="rounded-[18px] bg-white/58 px-4 py-3 shadow-[0_8px_18px_rgba(15,23,42,0.05)] backdrop-blur-[8px]">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">{item.date}</div>
                    <div className="mt-1 text-sm font-bold text-zinc-950">{item.title}</div>
                    <p className="mt-1 text-[13px] leading-5 text-zinc-700">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="grid gap-8 md:grid-cols-2 2xl:grid-cols-3">
            {walkwayAlbums.map((album, index) => (
              <article key={album.id} className={`group relative ${index % 5 === 0 ? "md:col-span-2 2xl:col-span-1" : ""}`}>
                <div className="relative mx-auto w-full max-w-full">
                  <div className="pointer-events-none absolute inset-0 translate-x-3 translate-y-4 rotate-[3deg] rounded-[18px] bg-white/24 shadow-[0_12px_24px_rgba(15,23,42,0.06)]" />
                  <div className="pointer-events-none absolute inset-0 -translate-x-2 translate-y-2 -rotate-[2.5deg] rounded-[18px] bg-white/20 shadow-[0_10px_22px_rgba(15,23,42,0.05)]" />

                  <Link
                    href={`/walkway/${album.id}`}
                    className="relative block overflow-hidden rounded-[18px] bg-white/72 p-3 shadow-[0_16px_34px_rgba(15,23,42,0.09)] transition duration-500 group-hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                    aria-label={`查看相册：${album.title}`}
                  >
                    <div className="relative aspect-[3/2] overflow-hidden rounded-[12px] bg-zinc-100">
                      <Image
                        src={album.cover.src}
                        alt={album.cover.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1536px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.02)_0%,rgba(15,23,42,0.42)_100%)]" />
                      <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/88 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-zinc-800 backdrop-blur-sm">
                        {album.date}
                      </div>
                    </div>

                    <div className="px-1 pb-1 pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">{album.subtitle}</div>
                          <h2 className="mt-1 text-[1.45rem] font-bold text-zinc-950">{album.title}</h2>
                        </div>
                        <div className="shrink-0 rounded-full bg-zinc-900/5 px-3 py-1 text-xs font-semibold text-zinc-700">
                          {album.photos.length} 张
                        </div>
                      </div>
                      <div className="mt-3 text-sm text-zinc-600">{album.location ?? "未标注地点"}</div>
                      <p className="mt-3 text-sm leading-7 text-zinc-700">{album.desc}</p>
                    </div>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
