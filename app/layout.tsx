import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navbar from "@/components/navbar"
import ScrollToTop from "@/components/ScrollToTop"
import GlobalPreloader from "@/components/global-preloader"

export const metadata: Metadata = {
  title: "School For Schools",
  description: "Combining expertise in education with cutting-edge technology",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className="font-sans antialiased scrollbar-hide"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        <GlobalPreloader>
          <Navbar />
          <ScrollToTop />

          {/* All page content */}
          {children}
          <Analytics />
        </GlobalPreloader>
      </body>
    </html>
  )
}