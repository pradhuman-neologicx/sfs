"use client"

import { useEffect, useState } from "react"
import Script from "next/script"

const DEFER_MS = 15000

/** Keep analytics off the critical path while still loading after engagement or idle time. */
export default function DeferredAnalytics() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const enable = () => setEnabled(true)
    const timer = window.setTimeout(enable, DEFER_MS)

    window.addEventListener("pointerdown", enable, { once: true, passive: true })
    window.addEventListener("keydown", enable, { once: true, passive: true })

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("pointerdown", enable)
      window.removeEventListener("keydown", enable)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=G-DYD3SQ8J5W" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-DYD3SQ8J5W');
        `}
      </Script>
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
    </>
  )
}
