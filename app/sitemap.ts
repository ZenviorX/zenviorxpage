import type { MetadataRoute } from "next";
import { walkwayAlbums } from "./components/lightWalkwayData";
import { siteConfig } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/study/", "/projects/", "/walkway/"];
  const albumRoutes = walkwayAlbums.map((album) => `/walkway/${album.id}/`);

  return [...staticRoutes, ...albumRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
