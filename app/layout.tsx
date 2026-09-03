import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import ScrollToTop from "@/components/ScrollToTop"
import GlobalPreloader from "@/components/global-preloader"
import Script from "next/script"

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "School For Schools",
  description: "Combining expertise in education with cutting-edge technology",
  verification: {
    google: "FLtUwtyoMVJp_uuWftjl0Ei2IREgYtJXrDNH1BW9eB8",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://strapi.schoolforschools.ai" />
        <link rel="preload" href="/images/banner vector.svg" as="image" fetchPriority="high" />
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