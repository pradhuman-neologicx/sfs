import type { Metadata } from "next"
import BlogChapterDetail from "@/components/blog/blog-chapter-detail"
import { fetchStrapi } from "@/lib/strapi"

export const revalidate = 60

async function getStrapiBlogScreens() {
  try {
    const res = await fetchStrapi<any>("/api/blog-screens?populate=*")
    if (res?.data) {
      return Array.isArray(res.data) ? res.data : [res.data]
    }
    return null
  } catch (error) {
    console.error("Error fetching Strapi blog screens for what-is-school-for-schools:", error)
    return null
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const strapiData = await getStrapiBlogScreens()
  const match =
    strapiData?.find((i: any) =>
      (i.SLUG || i.slug || "").toLowerCase().includes("what-is-school-for-schools")
    ) || strapiData?.[0]
  const item = match?.attributes ? { ...match.attributes, ...match } : match
  const title =
    item?.Title || "What is School For Schools? Building Smarter, More Connected and Future-Ready Schools"
  const description =
    item?.Brief_Information ||
    "Discover School For Schools and SchoolsOS, an AI-powered school management ecosystem built to simplify school operations, communication and learning."

  return {
    title: `${title} | School For Schools`,
    description,
    alternates: {
      canonical: "/blog/what-is-school-for-schools",
    },
    openGraph: {
      title,
      description,
      url: "https://schoolforschools.ai/blog/what-is-school-for-schools",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  }
}

export default async function WhatIsSchoolForSchoolsPage() {
  const blogScreens = await getStrapiBlogScreens()
  return (
    <BlogChapterDetail
      slug="what-is-school-for-schools"
      initialBlogScreens={blogScreens}
    />
  )
}
