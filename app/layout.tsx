import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Inter, Montserrat } from "next/font/google"
import "./globals.css"
import dynamic from "next/dynamic"
import Navbar from "@/components/navbar"
import GlobalPreloader from "@/components/global-preloader"
import Script from "next/script"

const ScrollToTop = dynamic(() => import("@/components/ScrollToTop"))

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
      <body className="font-sans antialiased scrollbar-hide">
        <Script strategy="lazyOnload" src="https://www.googletagmanager.com/gtag/js?id=G-DYD3SQ8J5W" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DYD3SQ8J5W');
          `}
        </Script>

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2588193741649765');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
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
          {process.env.VERCEL === "1" && <Analytics />}
        </GlobalPreloader>
      </body>
    </html>
  )
}