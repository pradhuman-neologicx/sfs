import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Inter, Montserrat } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import GlobalPreloader from "@/components/global-preloader"
import ScrollToTop from "@/components/ScrollToTop"
import DeferredAnalytics from "@/components/deferred-analytics"
import EventLoadPopup from "@/components/event-load-popup"
import { EVENT_POPUP_CONFIG } from "@/lib/event-popup-config"

import { getStrapiMediaUrl, getStrapiHeaders, getStrapiUrl, STRAPI_CONFIG } from "@/lib/strapi"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: true,
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  adjustFontFallback: true,
})

async function getFaviconData(): Promise<{ url: string; mimeType?: string } | null> {
  try {
    const url = getStrapiUrl('/api/fav-icons?populate=*')
    const res = await fetch(url, {
      headers: getStrapiHeaders(),
      next: { revalidate: 3600 }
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        {/* Preconnect to Strapi — without crossOrigin for same-site API/media requests */}
        <link rel="preconnect" href={STRAPI_CONFIG.baseUrl} />
        <link rel="dns-prefetch" href={STRAPI_CONFIG.baseUrl} />
        {/* Preconnect to Google Tag Manager origin for faster script load */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        {/* Preconnect to Meta Pixel origin for faster script load */}
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        {/* Preload logo and LCP-critical background image with highest priority */}
        <link rel="preload" href="/images/logo.png" as="image" fetchPriority="high" />
        <link rel="preload" href="/images/banner vector.svg" as="image" type="image/svg+xml" fetchPriority="high" />
      </head>
      <body className="font-sans antialiased scrollbar-hide" suppressHydrationWarning>
        <DeferredAnalytics />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NMM7Q8NJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2588193741649765&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        <GlobalPreloader>
          <Navbar />
          <ScrollToTop />

          {/* All page content */}
          {children}
          {EVENT_POPUP_CONFIG.enabled && (
            <EventLoadPopup config={EVENT_POPUP_CONFIG} />
          )}
          {process.env.VERCEL === "1" && <Analytics />}
        </GlobalPreloader>
      </body>
    </html>
  )
}
