import type { MetadataRoute } from "next";
import { publishedExperiences } from "@/content/experiences";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, changeFrequency: "monthly", priority: 1 },
    ...(publishedExperiences.length > 0
      ? [
          {
            url: `${profile.siteUrl}/experiences`,
            changeFrequency: "monthly" as const,
            priority: 0.8,
          },
        ]
      : []),
  ];
}
