import Image from "next/image";
import Link from "next/link";
import { galleryItems } from "./lightWalkwayData";

const galleryLayouts = [
  "lg:col-span-7 aspect-[4/3]",
  "lg:col-span-5 aspect-[4/5]",
  "lg:col-span-5 aspect-[4/5]",
  "lg:col-span-7 aspect-[4/3]",
  "lg:col-span-12 aspect-[16/9]",
];

function getGalleryLayout(index: number): string {
  return galleryLayouts[index % galleryLayouts.length];
}

export default function LightWalkway() {
  return (
    <section>
      <header className="grid gap-10 pb-14 pt-8 sm:pb-20 sm:pt-12 lg:grid-cols-[0.72fr_0.28fr] lg:items-end">
        <div>
          <p className="editorial-kicker">The collection</p>
          <h1 className="mt-5 font-serif-cn text-[clamp(4rem,11vw,9rem)] leading-[0.88] tracking-[-0.055em] text-white">
            光影
            <br />
            收藏。
          </h1>
        </div>
        <div className="border-l border-white/12 pl-6 lg:mb-2">
          <p className="text-sm leading-8 text-white/52">
            五个画面，五次停留。按下快门之后，它们从日常里被单独保存下来。
          </p>
          <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-white/30">
            {galleryItems.length.toString().padStart(2, "0")} photographs · one quiet wall
          </p>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        {galleryItems.map((item, index) => (
          <article key={item.id} className={getGalleryLayout(index)}>
            <Link
              href={`/walkway/${item.id}`}
              className="photo-card group relative block h-full min-h-[320px] overflow-hidden rounded-[26px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:rounded-[34px]"
              aria-label={`查看摄影作品：${item.title}`}
            >
              <Image
                src={item.photo.src}
                alt={item.photo.alt}
                fill
                priority={index < 2}
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="photo-image object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_20%,rgba(3,5,8,0.82)_100%)]" />

              <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/10 text-[10px] tracking-[0.18em] text-white/70 backdrop-blur-md sm:left-7 sm:top-7">
                {item.number}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/48">{item.subtitle}</p>
                <div className="mt-2 flex items-end justify-between gap-6">
                  <div>
                    <h2 className="font-serif-cn text-3xl text-white sm:text-4xl">{item.title}</h2>
                    <p className="mt-3 max-w-lg text-xs leading-6 text-white/58 sm:text-sm sm:leading-7">{item.note}</p>
                  </div>
                  <span
                    className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/10 text-white backdrop-blur-md transition duration-300 group-hover:bg-white group-hover:text-zinc-950 sm:flex"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
