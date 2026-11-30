import type { MetadataRoute } from "next";
import { routes, siteConfig } from "@/config/site";
import { lessons } from "@/content/lessons";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    routes.home,
    routes.product,
    routes.academy,
    routes.pricing,
    ...lessons.map((lesson) => routes.lesson(lesson.slug)),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    priority: path === routes.home ? 1 : 0.7,
  }));
}
