import type { Metadata } from "next"
import { notFound } from "next/navigation"
import BlogChapterDetail from "@/components/blog/blog-chapter-detail"
import { CHAPTERS, findChapterBySlug } from "@/lib/blog-data"
import { fetchStrapi } from "@/lib/strapi"

type PageProps = {
  params: Promise<{ slug: string }>
}

export const dynamic = "force-dynamic"
export const revalidate = 0

export async function generateStaticParams() {
  const slugs: { slug: string }[] = []

  // Add all primary chapter slugs and their aliases
  CHAPTERS.forEach((c) => {
    slugs.push({ slug: c.slug })
    if (c.aliases) {
      c.aliases.forEach((a) => slugs.push({ slug: a }))
    }
  })

  // Add all slugs from Strapi
  try {
    const res = await fetchStrapi<any>("/api/blog-screens?populate=*&pagination[pageSize]=100")
    if (res?.data) {
      const items = Array.isArray(res.data) ? res.data : [res.data]
      items.forEach((item: any) => {
        const s = item.SLUG || item.slug
        if (s && !slugs.some((obj) => obj.slug === s)) {
          slugs.push({ slug: s })
        }
      })
    }
  } catch (e) {
    // Continue with static params if CMS is offline
  }

  // Additional section slugs
  slugs.push({ slug: "core-pillars" })
  slugs.push({ slug: "comparison" })
  slugs.push({ slug: "faqs" })

  return slugs
}

async function getStrapiBlogScreens() {
  try {
    const res = await fetchStrapi<any>("/api/blog-screens?populate=*&pagination[pageSize]=100")
    if (res?.data) {
      return Array.isArray(res.data) ? res.data : [res.data]
    }
    return null
  } catch (error) {
    console.error("Error fetching Strapi blog screens in BlogChapterPage:", error)
    return null
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const chapter = findChapterBySlug(slug)

  const blogScreens = await getStrapiBlogScreens()
  const currentMatch = blogScreens?.find((item: any) => {
    const s = (item.SLUG || item.slug || "").toLowerCase().trim()
    const currentSlug = slug.toLowerCase().trim()
    return (
      s === currentSlug ||
      (chapter && (
        s === chapter.slug.toLowerCase().trim() ||
        s === chapter.id.toLowerCase().trim() ||
        chapter.aliases?.some((a) => a.toLowerCase().trim() === s)
      ))
    )
  })
  const item = currentMatch?.attributes ? { ...currentMatch.attributes, ...currentMatch } : currentMatch

  if (item) {
    const title = item.Title || chapter?.title || "School For Schools Guide"
    const description = item.Brief_Information || chapter?.subtitle || chapter?.description
    return {
      title: `${title} | School For Schools Guide`,
      description,
      alternates: {
        canonical: `/blog/${item.SLUG || chapter?.slug || slug}`,
      },
      openGraph: {
        title: `${title} | School For Schools Guide`,
        description,
        url: `https://schoolforschools.ai/blog/${item.SLUG || chapter?.slug || slug}`,
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: `${title} | School For Schools Guide`,
        description,
      },
    }
  }

  if (chapter) {
    return {
      title: `${chapter.title} | School For Schools Guide`,
      description: chapter.subtitle || chapter.description,
      alternates: {
        canonical: `/blog/${chapter.slug}`,
      },
      openGraph: {
        title: `${chapter.title} | School For Schools Guide`,
        description: chapter.subtitle || chapter.description,
        url: `https://schoolforschools.ai/blog/${chapter.slug}`,
        images: [
          {
            url: chapter.image,
            width: 1200,
            height: 630,
            alt: chapter.title,
          },
        ],
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: `${chapter.title} | School For Schools Guide`,
        description: chapter.subtitle || chapter.description,
        images: [chapter.image],
      },
    }
  }

  if (slug === "core-pillars") {
    return {
      title: "6 Core Everyday Management Pillars | School For Schools Guide",
      description:
        "Explore attendance, timetables, homework, dashboards, notifications, and transport management in SchoolsOS.",
    }
  }

  if (slug === "comparison") {
    return {
      title: "SchoolsOS vs Traditional Administration | School For Schools Guide",
      description:
        "A side-by-side comparison of siloed traditional school tasks vs an integrated, AI-powered school ecosystem.",
    }
  }

  if (slug === "faqs") {
    return {
      title: "11 Frequently Asked Questions | School For Schools Guide",
      description:
        "Official questions and answers regarding School For Schools, SchoolsOS capabilities, and SOFISTO AI.",
    }
  }

  return {
    title: "School For Schools Guide Chapter",
    description: "In-depth guide section on modern AI-powered school management.",
  }
}

export default async function BlogChapterPage({ params }: PageProps) {
  const { slug } = await params

  const chapter = findChapterBySlug(slug)
  const isCorePillars = slug === "core-pillars" || slug === "everyday-management-pillars"
  const isComparison = slug === "comparison" || slug === "schoolsos-vs-traditional"
  const isFaqs = slug === "faqs" || slug === "frequently-asked-questions"

  const blogScreens = await getStrapiBlogScreens()
  const strapiMatch = blogScreens?.find((item: any) => {
    const s = (item.SLUG || item.slug || "").toLowerCase().trim()
    const currentSlug = slug.toLowerCase().trim()
    return (
      s === currentSlug ||
      (chapter && (
        s === chapter.slug.toLowerCase().trim() ||
        s === chapter.id.toLowerCase().trim() ||
        chapter.aliases?.some((a) => a.toLowerCase().trim() === s)
      ))
    )
  })

  if (!chapter && !strapiMatch && !isCorePillars && !isComparison && !isFaqs) {
    notFound()
  }

  return <BlogChapterDetail slug={slug} initialBlogScreens={blogScreens} />
}
