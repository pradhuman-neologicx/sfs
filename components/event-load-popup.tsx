"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { XIcon } from "lucide-react"

import {
  Dialog,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog"
import type { EventPopupConfig } from "@/lib/event-popup-config"

interface EventLoadPopupProps {
  config: EventPopupConfig
}

function isUserBusyInInputOrDialog(): boolean {
  const active = document.activeElement as HTMLElement | null
  if (active) {
    const tag = active.tagName
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      active.isContentEditable
    ) {
      return true
    }
  }
  return Boolean(
    document.querySelector(
      '[role="dialog"][aria-modal="true"], [role="dialog"][data-state="open"]'
    )
  )
}

function isPathExcluded(pathname: string, excludedPaths?: string[]): boolean {
  if (!excludedPaths?.length) return false
  return excludedPaths.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )
}

export default function EventLoadPopup({ config }: EventLoadPopupProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const hasTriggeredRef = useRef(false)
  const initialPathnameRef = useRef(pathname)

  useEffect(() => {
    if (!config.enabled || hasTriggeredRef.current) return
    if (isPathExcluded(initialPathnameRef.current, config.excludedPaths)) return

    const timer = window.setTimeout(() => {
      if (hasTriggeredRef.current || isUserBusyInInputOrDialog()) return
      hasTriggeredRef.current = true
      setOpen(true)
    }, config.delayMs)

    return () => {
      window.clearTimeout(timer)
    }
  }, [config.enabled, config.delayMs, config.excludedPaths])

  if (!config.enabled) return null

  const linkProps = config.openInNewTab
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {}

  const handleCtaClick = () => {
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogPortal>
        <DialogOverlay className="z-[90] bg-black/60 backdrop-blur-[2px]" />
        <DialogPrimitive.Content
          aria-modal="true"
          className="fixed top-1/2 left-1/2 z-[91] w-[calc(100%-2rem)] max-w-[760px] max-h-[90vh] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200"
        >
          <DialogTitle className="sr-only">{config.title}</DialogTitle>
          <DialogDescription className="sr-only">
            {config.description}
          </DialogDescription>

          <DialogPrimitive.Close
            aria-label="Close event popup"
            className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#353535] shadow-md transition-all hover:scale-105 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#f48120] focus:ring-offset-2 focus:ring-offset-black"
          >
            <XIcon className="h-4 w-4" strokeWidth={2.5} />
          </DialogPrimitive.Close>

          <div className="relative aspect-[2/1] w-full bg-black">
            {config.makeImageClickable ? (
              <a
                href={config.ctaHref}
                onClick={handleCtaClick}
                aria-label={config.title}
                className="relative block h-full w-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#f48120]"
                {...linkProps}
              >
                <Image
                  src={config.imageSrc}
                  alt={config.imageAlt}
                  fill
                  sizes="(max-width: 768px) calc(100vw - 2rem), 760px"
                  className="object-cover"
                  loading="eager"
                />
              </a>
            ) : (
              <Image
                src={config.imageSrc}
                alt={config.imageAlt}
                fill
                sizes="(max-width: 768px) calc(100vw - 2rem), 760px"
                className="object-cover"
                loading="eager"
              />
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  )
}
