import Image from "next/image";
import Link from "next/link";
import { galleryItems } from "./components/lightWalkwayData";

const previewLayouts = [
  "md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto",
  "md:col-span-5 aspect-[3/2]",
  "md:col-span-5 aspect-[3/2]",
  "md:col-span-5 aspect-[3/2]",
  "md:col-span-7 aspect-[16/9]",
];

export default function Home() {
  const hero = galleryItems[0];

  return (
    <>
      <section className="hero-frame relative isolate min-h-[72svh] overflow-hidden rounded-[32px] sm:min-h-[78svh] sm:rounded-[44px]">
        <Image
          src={hero.photo.src}
          alt={hero.photo.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0.08)_0%,rgba(5,7,11,0.22)_38%,rgba(5,7,11,0.92)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_22%,rgba(255,255,255,0.18),transparent_27%)]" />

        <div className="relative flex min-h-[72svh] flex-col justify-between p-6 sm:min-h-[78svh] sm:p-10 lg:p-14">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-white/60 sm:text-xs">
            <span>Personal Photo Wall</span>
            <span>{galleryItems.length.toString().padStart(2, "0")} Frames</span>
          </div>

          <div className="max-w-5xl pb-3 sm:pb-2">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-white/55 sm:text-sm">ZenviorX · Light Archive</p>
            <h1 className="font-serif-cn text-[clamp(3.6rem,12vw,9.5rem)] font-normal leading-[0.88] tracking-[-0.055em] text-white">
              把光
              <br />
              留下来。
            </h1>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl text-sm leading-7 text-white/68 sm:text-base sm:leading-8">
                这里不记录履历，也不解释太多。只收藏日常里偶然出现、值得再看一眼的画面。
              </p>
              <Link
                href="/walkway"
                className="group inline-flex w-fit items-center gap-4 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition duration-300 hover:border-white/60 hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                进入影集
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 py-20 sm:py-28 lg:grid-cols-[0.38fr_0.62fr] lg:gap-20">
        <div>
          <p className="editorial-kicker">About the wall</p>
        </div>
        <div>
          <h2 className="font-serif-cn text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            照片是时间留下的薄片，
            <span className="text-white/35">安静，却比记忆更具体。</span>
          </h2>
          <p className="mt-8 max-w-2xl text-sm leading-8 text-white/52 sm:text-base">
            这个空间只保留首页与影集，让页面回到最简单的用途：安静地看照片，也安静地保存照片。
          </p>
        </div>
      </section>

      <section aria-labelledby="selected-heading">
        <div className="mb-8 flex items-end justify-between gap-6 border-b border-white/10 pb-5 sm:mb-10">
          <div>
            <p className="editorial-kicker">Selected frames</p>
            <h2 id="selected-heading" className="mt-3 font-serif-cn text-4xl text-white sm:text-5xl">
              光影片段
            </h2>
          </div>
          <Link
            href="/walkway"
            className="hidden text-xs uppercase tracking-[0.2em] text-white/45 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:block"
          >
            View all →
          </Link>
        </div>

        <div className="grid auto-rows-[minmax(220px,28vw)] gap-4 md:grid-cols-12 md:gap-5">
          {galleryItems.map((item, index) => (
            <Link
              key={item.id}
              href={`/walkway/${item.id}`}
              className={`photo-card group relative overflow-hidden rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:rounded-[30px] ${previewLayouts[index]}`}
              aria-label={`查看摄影作品：${item.title}`}
            >
              <Image
                src={item.photo.src}
                alt={item.photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="photo-image object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(3,5,8,0.78)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/55">{item.number} · {item.subtitle}</p>
                  <h3 className="mt-2 font-serif-cn text-2xl text-white sm:text-3xl">{item.title}</h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/15 text-white backdrop-blur-md transition duration-300 group-hover:bg-white group-hover:text-zinc-950" aria-hidden="true">
                  ↗
                </span>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/walkway"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-white/15 px-6 py-4 text-sm text-white/70 transition hover:border-white/35 hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:hidden"
        >
          查看全部影像
        </Link>
      </section>

      <section className="mx-auto max-w-5xl py-24 text-center sm:py-36">
        <p className="font-serif-cn text-3xl leading-relaxed text-white/78 sm:text-5xl sm:leading-relaxed">
          “有些瞬间没有故事，
          <br className="hidden sm:block" />
          但它们本身就值得被看见。”
        </p>
      </section>
    </>
  );
}
