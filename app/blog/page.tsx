import type { Metadata } from "next"
import BlogDirectory from "@/components/blog/blog-directory"

export const metadata: Metadata = {
  title: "School For Schools Knowledge Hub & Blog | Interactive Chapter Directory",
  description:
    "Explore the official School For Schools guide directory. Learn how SchoolsOS connects everyday school operations, empowers educators, and brings conversational AI into education.",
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
    canonical: "/blog",
  },
  openGraph: {
    title: "School For Schools Guide & Blog | Interactive Chapter Directory",
    description:
      "Explore the official School For Schools guide directory. Learn how SchoolsOS connects everyday school operations, empowers educators, and brings conversational AI into education.",
    url: "https://schoolforschools.ai/blog",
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
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "School For Schools Guide & Blog | Interactive Chapter Directory",
    description:
      "Explore the official School For Schools guide directory. Learn how SchoolsOS connects everyday school operations, empowers educators, and brings conversational AI into education.",
    images: ["/images/blog/blog_img-000.png"],
  },
}

export default function BlogPage() {
  return <BlogDirectory />
}
