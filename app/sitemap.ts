import type { MetadataRoute } from "next";
import { galleryItems } from "./components/lightWalkwayData";
import { siteConfig } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/walkway/", ...galleryItems.map((item) => `/walkway/${item.id}/`)];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route === "/walkway/" ? 0.9 : 0.7,
  }));
}
