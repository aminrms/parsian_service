import type { MetadataRoute } from "next";
import { origin } from "@/lib/seo";
import { brands } from "@/lib/guides";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  return [
    "/", "/services", "/guides", "/request",
    ...services.map(({ slug }) => `/services/${slug}`),
    ...brands.map(({ slug }) => `/guides/${slug}`),
  ].map((path) => ({ url: new URL(path, origin).href }));
}