import type { Metadata } from "next"
import BlogDirectory from "@/components/blog/blog-directory"
import { fetchStrapi } from "@/lib/strapi"
import { parseStrapiFaqs, parseBlogIntro } from "@/lib/blog-data"

export const dynamic = "force-dynamic"
export const revalidate = 0

async function getBlogScreensData() {
  try {
    const res = await fetchStrapi<any>("/api/blog-screens?populate=*&pagination[pageSize]=100")
    if (res?.data) {
      return Array.isArray(res.data) ? res.data : [res.data]
    }
    return null
  } catch (error) {
    console.error("Error fetching blog-screens in BlogPage:", error)
    return null
  }
}

async function getBlogFaqsData() {
  try {
    const res = await fetchStrapi<any>("/api/blog-frequently-asked-questions?populate=*&pagination[pageSize]=100")
    return parseStrapiFaqs(res)
  } catch (error) {
    console.error("Error fetching blog-frequently-asked-questions in BlogPage:", error)
    return []
  }
}

async function getBlogIntroData() {
  try {
    const res = await fetchStrapi<any>("/api/blog-screen-intros?populate=*")
    return parseBlogIntro(res)
  } catch (error) {
    console.error("Error fetching blog-screen-intros in BlogPage:", error)
    return null
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const intro = await getBlogIntroData()
  const title = "School Management, AI & EdTech Insights Blog | School For Schools"
  const description =
    "Explore the School For Schools blog for practical insights on AI in education, school management, EdTech trends and innovative teaching and learning."

  return {
    title,
    description,
    keywords: [
      "School For Schools",
      "SchoolsOS",
      "AI-powered school management system",
      "school management system",
      "school ERP software",
      "AI in school management",
      "digital school management",
      "smart school management system",
      "education technology solutions",
      "future-ready schools",
      "SOFISTO AI",
    ],
    alternates: {
      canonical: "https://www.schoolforschools.ai/blog",
    },
    openGraph: {
      title,
      description,
      url: "https://schoolforschools.ai/blog",
      siteName: "School For Schools",
      images: [
        {
          url: intro?.imageUrl || "/images/blog/blog_img-000.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [intro?.imageUrl || "/images/blog/blog_img-000.png"],
    },
  }
}

export default async function BlogPage() {
  const [blogScreens, blogFaqs, blogIntro] = await Promise.all([
    getBlogScreensData(),
    getBlogFaqsData(),
    getBlogIntroData(),
  ])
  return (
    <BlogDirectory
      initialBlogScreens={blogScreens}
      initialFaqs={blogFaqs}
      initialIntro={blogIntro}
    />
  )
}
