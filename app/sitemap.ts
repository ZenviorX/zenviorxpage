import type { MetadataRoute } from "next";
import { getPostSummaries, parsePostDate } from "@/lib/posts";
import { walkwayAlbums } from "./components/lightWalkwayData";
import { siteConfig } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPostSummaries();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/blog/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/walkway/`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteConfig.url}/timeline/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/about/`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => {
    const lastModified = parsePostDate(post.date);
    return {
      url: `${siteConfig.url}/blog/${post.slug}/`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly",
      priority: 0.8,
    };
  });

  const galleryRoutes: MetadataRoute.Sitemap = walkwayAlbums.map((album) => ({
    url: `${siteConfig.url}/walkway/${album.id}/`,
    changeFrequency: "yearly",
    priority: 0.65,
  }));

  return [...staticRoutes, ...postRoutes, ...galleryRoutes];
}
