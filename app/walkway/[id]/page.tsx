import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWalkwayAlbum, walkwayAlbums } from "../../components/lightWalkwayData";

export const dynamicParams = false;

export function generateStaticParams() {
  return walkwayAlbums.map((album) => ({ id: album.id }));
}

type AlbumPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: AlbumPageProps): Promise<Metadata> {
  const { id } = await params;
  const album = getWalkwayAlbum(id);

  if (!album) return { title: "相册未找到" };

  return {
    title: album.title,
    description: album.desc,
    alternates: { canonical: `/walkway/${album.id}/` },
    openGraph: {
      title: album.title,
      description: album.desc,
      images: [{ url: album.cover.src, alt: album.cover.alt }],
    },
  };
}

export default async function AlbumPage({ params }: AlbumPageProps) {
  const { id } = await params;
  const album = getWalkwayAlbum(id);
  if (!album) notFound();

  const currentIndex = walkwayAlbums.findIndex((entry) => entry.id === album.id);
  const previous = walkwayAlbums[(currentIndex - 1 + walkwayAlbums.length) % walkwayAlbums.length];
  const next = walkwayAlbums[(currentIndex + 1) % walkwayAlbums.length];

  return (
    <article>
      <Link
        href="/walkway"
        className="inline-flex rounded-lg text-sm font-semibold text-sky-700 hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
      >
        ← 返回光影栈道
      </Link>

      <header className="mt-7 max-w-4xl">
        <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">{album.subtitle}</p>
        <h1 className="mt-3 text-4xl font-bold text-zinc-950 md:text-6xl">{album.title}</h1>
        <div className="mt-5 flex flex-wrap gap-3 text-sm text-zinc-600">
          <span className="rounded-full bg-white/65 px-3 py-1">{album.date}</span>
          <span className="rounded-full bg-white/65 px-3 py-1">{album.location ?? "未标注地点"}</span>
          <span className="rounded-full bg-white/65 px-3 py-1">{album.photos.length} 张照片</span>
        </div>
        <p className="mt-6 text-base leading-8 text-zinc-700 md:text-lg">{album.desc}</p>
      </header>

      <div className="mt-10 grid gap-8">
        {album.photos.map((photo, index) => (
          <figure
            key={`${photo.src}-${index}`}
            className="glass-panel-light glass-panel-strong overflow-hidden rounded-[28px] p-3 md:p-4"
          >
            <a
              href={photo.src}
              target="_blank"
              rel="noreferrer"
              className="block overflow-hidden rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              aria-label={`在新窗口查看原图：${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                priority
                sizes="(max-width: 1200px) 100vw, 1100px"
                className="h-auto w-full object-cover transition duration-500 hover:scale-[1.01]"
              />
            </a>
            {photo.caption && <figcaption className="px-2 pb-2 pt-4 text-sm leading-7 text-zinc-600">{photo.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <nav aria-label="相邻相册" className="mt-12 grid gap-4 sm:grid-cols-2">
        <Link
          href={`/walkway/${previous.id}`}
          className="glass-panel-light glass-panel-strong group rounded-[24px] p-5 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">Previous</span>
          <span className="mt-2 block text-lg font-bold text-zinc-900 group-hover:text-sky-700">
            ← {previous.title}
          </span>
        </Link>
        <Link
          href={`/walkway/${next.id}`}
          className="glass-panel-light glass-panel-strong group rounded-[24px] p-5 text-right transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          <span className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">Next</span>
          <span className="mt-2 block text-lg font-bold text-zinc-900 group-hover:text-sky-700">
            {next.title} →
          </span>
        </Link>
      </nav>
    </article>
  );
}
