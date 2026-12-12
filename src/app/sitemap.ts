import type { MetadataRoute } from "next";
import { featuredProjects } from "@/data/projects";

export const dynamic = "force-static";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://portfolio-six-gold-3soij75zbk.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = featuredProjects.map(
    (project) => ({
      url: `${BASE_URL}/projects/${project.slug}/`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  return [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/resume/`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectEntries,
  ];
}
