import type { Metadata } from "next"
import BlogPostContent from "@/components/blog/blog-post-content"

export const metadata: Metadata = {
  title: "What is School For Schools? AI-Powered School Management | School For Schools",
  description:
    "Discover School For Schools and SchoolsOS, an AI-powered school management ecosystem built to simplify school operations, communication and learning.",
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
    "school administration software",
    "future-ready schools",
    "AI for schools",
    "school management software",
  ],
  alternates: {
    canonical: "/blog/what-is-school-for-schools",
  },
  openGraph: {
    title: "What is School For Schools? AI-Powered School Management",
    description:
      "Discover School For Schools and SchoolsOS, an AI-powered school management ecosystem built to simplify school operations, communication and learning.",
    url: "https://schoolforschools.ai/blog/what-is-school-for-schools",
    siteName: "School For Schools",
    images: [
      {
        url: "/images/blog/blog_img-000.png",
        width: 1200,
        height: 630,
        alt: "What is School For Schools? AI-Powered School Management",
      },
    ],
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "What is School For Schools? AI-Powered School Management",
    description:
      "Discover School For Schools and SchoolsOS, an AI-powered school management ecosystem built to simplify school operations, communication and learning.",
    images: ["/images/blog/blog_img-000.png"],
  },
}

export default function WhatIsSchoolForSchoolsPage() {
  return <BlogPostContent />
}
