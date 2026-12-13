import type { MetadataRoute } from "next";
import { featuredProjects } from "@/data/projects";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const LAST_MODIFIED = new Date("2026-12-13");

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = featuredProjects.map(
    (project) => ({
      url: absoluteUrl(`/projects/${project.slug}/`),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  return [
    {
      url: absoluteUrl("/"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/resume/"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectEntries,
  ];
}
