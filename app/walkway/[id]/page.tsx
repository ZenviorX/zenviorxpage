import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { galleryItems, getGalleryItem } from "../../components/lightWalkwayData";

export const dynamicParams = false;

export function generateStaticParams() {
  return galleryItems.map((item) => ({ id: item.id }));
}

type PhotoPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PhotoPageProps): Promise<Metadata> {
  const { id } = await params;
  const item = getGalleryItem(id);

  if (!item) return { title: "照片未找到" };

  return {
    title: item.title,
    description: item.note,
    alternates: { canonical: `/walkway/${item.id}/` },
    openGraph: {
      title: item.title,
      description: item.note,
      images: [{ url: item.photo.src, alt: item.photo.alt }],
    },
  };
}

export default async function PhotoPage({ params }: PhotoPageProps) {
  const { id } = await params;
  const item = getGalleryItem(id);
  if (!item) notFound();

  const currentIndex = galleryItems.findIndex((entry) => entry.id === item.id);
  const previous = galleryItems[(currentIndex - 1 + galleryItems.length) % galleryItems.length];
  const next = galleryItems[(currentIndex + 1) % galleryItems.length];

  return (
    <article className="pt-5 sm:pt-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/walkway"
          className="inline-flex items-center gap-3 rounded-full border border-white/12 px-4 py-2 text-xs tracking-[0.12em] text-white/55 transition hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          ← 返回影集
        </Link>
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/28">Frame {item.number}</span>
      </div>

      <figure>
        <a
          href={item.photo.src}
          target="_blank"
          rel="noreferrer"
          className="viewer-frame group block overflow-hidden rounded-[26px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:rounded-[40px]"
          aria-label={`在新窗口查看原图：${item.title}`}
        >
          <Image
            src={item.photo.src}
            alt={item.photo.alt}
            width={item.photo.width}
            height={item.photo.height}
            priority
            sizes="100vw"
            className="h-auto w-full transition duration-700 group-hover:scale-[1.01]"
          />
        </a>

        <figcaption className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[0.34fr_0.66fr] lg:gap-16">
          <div>
            <p className="editorial-kicker">{item.subtitle}</p>
            <h1 className="mt-4 font-serif-cn text-5xl text-white sm:text-7xl">{item.title}</h1>
          </div>
          <p className="max-w-2xl text-base leading-8 text-white/52 sm:text-lg sm:leading-9">{item.note}</p>
        </figcaption>
      </figure>

      <nav aria-label="相邻照片" className="grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 sm:gap-6">
        <Link
          href={`/walkway/${previous.id}`}
          className="group rounded-[24px] border border-white/10 p-5 transition hover:border-white/25 hover:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:p-7"
        >
          <span className="text-[10px] uppercase tracking-[0.28em] text-white/30">Previous</span>
          <span className="mt-3 flex items-center justify-between font-serif-cn text-2xl text-white/75 group-hover:text-white">
            <span>← {previous.title}</span>
            <span className="text-xs font-sans text-white/25">{previous.number}</span>
          </span>
        </Link>
        <Link
          href={`/walkway/${next.id}`}
          className="group rounded-[24px] border border-white/10 p-5 text-right transition hover:border-white/25 hover:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:p-7"
        >
          <span className="text-[10px] uppercase tracking-[0.28em] text-white/30">Next</span>
          <span className="mt-3 flex items-center justify-between font-serif-cn text-2xl text-white/75 group-hover:text-white">
            <span className="text-xs font-sans text-white/25">{next.number}</span>
            <span>{next.title} →</span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
