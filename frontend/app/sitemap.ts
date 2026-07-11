import type { MetadataRoute } from "next";
import { HELP_ARTICLES } from "@/app/lib/help";
import { SITE_URL } from "@/app/lib/site";

// Real content-change dates so `lastModified` remains consistently accurate.
// Omit it when a reliable significant-update date is not available.
const LEGAL_UPDATED = "2026-05-20";
const SEO_CONTENT_UPDATED = "2026-06-21";
const HOME_UPDATED = "2026-07-10";
const COTYPIST_CONTENT_UPDATED = "2026-07-10";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: HOME_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: LEGAL_UPDATED,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: LEGAL_UPDATED,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/release-notes`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/cotypist-alternative`,
      lastModified: COTYPIST_CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides/cotypist-to-cotabby`,
      lastModified: SEO_CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/ai-autocomplete-mac`,
      lastModified: SEO_CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/apple-intelligence-autocomplete-mac`,
      lastModified: SEO_CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/mac-app-compatibility`,
      lastModified: SEO_CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/security`,
      lastModified: SEO_CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/help`,
      lastModified: HOME_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...HELP_ARTICLES.map((article) => ({
      url: `${SITE_URL}${article.path}`,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
