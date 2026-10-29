"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

interface LazySectionProps {
  children: ReactNode
  fallback: ReactNode
  rootMargin?: string
}

/** Render heavy below-the-fold sections only shortly before they enter view. */
export default function LazySection({ children, fallback, rootMargin = "500px" }: LazySectionProps) {
  const [isNearViewport, setIsNearViewport] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = sectionRef.current
    if (!element || isNearViewport) return

    if (!("IntersectionObserver" in window)) {
      const fallbackTimer = setTimeout(() => setIsNearViewport(true), 0)
      return () => clearTimeout(fallbackTimer)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true)
          observer.disconnect()
        }
      },
      { rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [isNearViewport, rootMargin])

  return <div ref={sectionRef}>{isNearViewport ? children : fallback}</div>
}
