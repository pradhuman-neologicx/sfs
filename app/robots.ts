import type { MetadataRoute } from "next"

/**
 * robots.txt — Crawl Directives for Search Engines
 *
 * This file uses Next.js App Router's Metadata API to programmatically
 * generate robots.txt at build/request time. This approach is type-safe,
 * framework-native, and the recommended best practice for Next.js 13+.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
 * @see https://developers.google.com/search/docs/crawling-indexing/robots/intro
 */

const SITE_URL = "https://schoolforschools.ai"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Default rule: Allow all compliant crawlers
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",              // Internal API proxy routes — not user-facing content
          "/home",              // Duplicate of root "/" — avoid duplicate indexing
          "/old-home",          // Legacy homepage — deprecated, not for public consumption
          "/new-home",          // Internal staging route — root "/" renders this content
          "/backup-robotics-ai-stem", // Backup page — not intended for public access
        ],
      },
      {
        // Block AI training crawlers from scraping content
        // These bots harvest content for LLM training, not for search indexing
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "CCBot",
          "anthropic-ai",
          "Claude-Web",
          "Google-Extended",
          "Bytespider",
          "Amazonbot",
        ],
        disallow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
