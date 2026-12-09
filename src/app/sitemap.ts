import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { posts } from "@/content/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.baseUrl}${path}`;

  return [
    { url: url("/"), priority: 1.0, changeFrequency: "monthly" },
    { url: url("/about"), priority: 0.8, changeFrequency: "monthly" },
    { url: url("/services"), priority: 0.9, changeFrequency: "monthly" },
    { url: url("/industries"), priority: 0.9, changeFrequency: "monthly" },
    { url: url("/insights"), priority: 0.7, changeFrequency: "weekly" },
    { url: url("/contact"), priority: 0.9, changeFrequency: "yearly" },
    { url: url("/tracking"), priority: 0.6, changeFrequency: "yearly" },
    { url: url("/careers"), priority: 0.6, changeFrequency: "monthly" },
    ...services.map((s) => ({
      url: url(`/services/${s.slug}`),
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...industries.map((i) => ({
      url: url(`/industries/${i.slug}`),
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...posts.map((p) => ({
      url: url(`/insights/${p.slug}`),
      lastModified: new Date(p.date),
      priority: 0.6,
      changeFrequency: "yearly" as const,
    })),
  ];
}
