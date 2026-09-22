import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Inter, Montserrat } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import ScrollToTop from "@/components/ScrollToTop"
import GlobalPreloader from "@/components/global-preloader"
import Script from "next/script"

import { getStrapiMediaUrl, getStrapiHeaders, getStrapiUrl, STRAPI_CONFIG } from "@/lib/strapi"

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
})

async function getFaviconData(): Promise<{ url: string; mimeType?: string } | null> {
  try {
    const url = getStrapiUrl('/api/fav-icons?populate=*')
    const res = await fetch(url, {
      headers: getStrapiHeaders(),
      next: { revalidate: 300 }
    })
    if (!res.ok) return null
    const json = await res.json()
    const item = json?.data?.[0]
    const iconObj = Array.isArray(item?.FavIcon) ? item.FavIcon[0] : item?.FavIcon
    if (iconObj?.url) {
      return {
        url: getStrapiMediaUrl(iconObj.url),
        mimeType: iconObj.mime || undefined,
      }
    }
  } catch (error) {
    console.error("Error fetching favicon from Strapi:", error)
  }
  return null
}

export async function generateMetadata(): Promise<Metadata> {
  const favicon = await getFaviconData()

  return {
    title: "School For Schools",
    description: "Combining expertise in education with cutting-edge technology",
    icons: favicon?.url
      ? {
          icon: [{ url: favicon.url, type: favicon.mimeType }],
          shortcut: favicon.url,
          apple: favicon.url,
        }
      : undefined,
    verification: {
      google: "FLtUwtyoMVJp_uuWftjl0Ei2IREgYtJXrDNH1BW9eB8",
    },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const favicon = await getFaviconData()

  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        <link rel="preconnect" href={STRAPI_CONFIG.baseUrl} />
        <link rel="preload" href="/images/banner vector.svg" as="image" fetchPriority="high" />
        {favicon?.url && (
          <>
            <link rel="icon" href={favicon.url} type={favicon.mimeType || "image/svg+xml"} />
            <link rel="shortcut icon" href={favicon.url} />
            <link rel="apple-touch-icon" href={favicon.url} />
          </>
        )}
      </head>
      <body className="font-sans antialiased scrollbar-hide">
        <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=G-DYD3SQ8J5W" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DYD3SQ8J5W');
          `}
        </Script>
        <GlobalPreloader>
          <Navbar />
          <ScrollToTop />

          {/* All page content */}
          {children}
          {process.env.VERCEL === "1" && <Analytics />}
        </GlobalPreloader>
      </body>
    </html>
  )
}