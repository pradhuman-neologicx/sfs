import type { MetadataRoute } from "next"

/**
 * sitemap.xml — XML Sitemap for Search Engine Discovery
 *
 * This file uses Next.js App Router's Metadata API to programmatically
 * generate a standards-compliant XML sitemap following the sitemaps.org
 * protocol (v0.9). This ensures search engines can efficiently discover
 * and prioritize all public pages on the site.
 *
 * Priority Guidelines (applied here):
 *   1.0       — Homepage (most important page)
 *   0.8–0.9   — Core product/service pages (high conversion value)
 *   0.6–0.7   — Secondary pages (contact, team, etc.)
 *   0.3–0.5   — Tertiary pages (resources, legal)
 *   0.1–0.2   — Utility pages (account deletion, etc.)
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 * @see https://www.sitemaps.org/protocol.html
 * @see https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
 */

const SITE_URL = "https://schoolforschools.ai"

/**
 * Structured sitemap entries with SEO metadata.
 *
 * Each entry defines:
 * - `path`            — Route path relative to the site root
 * - `changeFrequency` — Expected content update cadence (hint to crawlers)
 * - `priority`        — Relative importance within the site hierarchy (0.0–1.0)
 *
 * Note: `lastModified` is set to the current build/request time.
 * For CMS-driven pages, this could be enhanced to pull the actual
 * last-modified timestamp from Strapi's API.
 */
const SITEMAP_ENTRIES: Array<{
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
  priority: number
}> = [
  // ─── Core Pages ───────────────────────────────────────────
  {
    path: "/",
    changeFrequency: "weekly",
    priority: 1.0,
  },
  {
    path: "/SchoolsOS",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/SchoolsOS/dashboard",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/SchoolsOS/student-attendance",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/SchoolsOS/course-progress",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/SchoolsOS/circular-messages",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/SchoolsOS/poll",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/SchoolsOS/teacher-diary",
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/thank-you",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/robotics-ai-stem",
    changeFrequency: "weekly",
    priority: 0.9,
  },

  // ─── Brand & Company Pages ────────────────────────────────
  {
    path: "/about-us",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/our-leaders",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/contact",
    changeFrequency: "yearly",
    priority: 0.7,
  },

  // ─── Secondary Pages ─────────────────────────────────────
  {
    path: "/blog",
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/blog/what-is-school-for-schools",
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/resources",
    changeFrequency: "monthly",
    priority: 0.5,
  },

  // ─── Legal & Utility Pages ────────────────────────────────
  {
    path: "/privacy-policy",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/terms-and-conditions",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/delete-account",
    changeFrequency: "yearly",
    priority: 0.2,
  },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return SITEMAP_ENTRIES.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }))
}
