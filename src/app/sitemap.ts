import type { MetadataRoute } from "next";
import { routes, siteConfig } from "@/config/site";
import { guides } from "@/content/academy";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    routes.home,
    routes.product,
    routes.academy,
    routes.pricing,
    ...guides.map((guide) => routes.guide(guide.slug)),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    priority: path === routes.home ? 1 : 0.7,
  }));
}
