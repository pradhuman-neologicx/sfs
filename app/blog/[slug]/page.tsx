import type { Metadata } from "next"
import { notFound } from "next/navigation"
import BlogChapterDetail from "@/components/blog/blog-chapter-detail"
import { CHAPTERS, findChapterBySlug } from "@/lib/blog-data"

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs: { slug: string }[] = []

  // Add all primary chapter slugs and their aliases
  CHAPTERS.forEach((c) => {
    slugs.push({ slug: c.slug })
    if (c.aliases) {
      c.aliases.forEach((a) => slugs.push({ slug: a }))
    }
  })

  // Additional section slugs
  slugs.push({ slug: "core-pillars" })
  slugs.push({ slug: "comparison" })
  slugs.push({ slug: "faqs" })

  return slugs
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const chapter = findChapterBySlug(slug)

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

  if (!chapter && !isCorePillars && !isComparison && !isFaqs) {
    notFound()
  }

  return <BlogChapterDetail slug={slug} />
}

