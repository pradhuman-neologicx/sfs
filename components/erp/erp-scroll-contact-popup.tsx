"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import ErpContactFormFields from "./erp-contact-form-fields"
import {
  useErpContactForm,
  hasSchoolsOsPopupDone,
  markSchoolsOsPopupDone,
} from "./use-erp-contact-form"

interface ErpScrollContactPopupProps {
  demoSectionId?: string
  triggerSeconds?: number
  fastScrollTriggerSeconds?: number
  fastScrollDepth?: number
  reopenDelaySeconds?: number
  exitIntentMinSeconds?: number
}

function getScrollDepth(): number {
  const scrollTop = Math.max(
    window.scrollY || 0,
    document.documentElement.scrollTop || 0,
    document.body?.scrollTop || 0
  )
  const scrollHeight = Math.max(
    document.documentElement.scrollHeight || 0,
    document.body?.scrollHeight || 0
  )
  const maxScrollable = scrollHeight - window.innerHeight
  if (maxScrollable <= 0) return 0
  return Math.min(1, Math.max(0, scrollTop / maxScrollable))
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
    document.querySelector('[role="dialog"][aria-modal="true"], [role="dialog"][data-state="open"]')
  )
}

export default function ErpScrollContactPopup({
  demoSectionId = "schools-os-demo-section",
  triggerSeconds = 5,
  fastScrollTriggerSeconds = 5,
  fastScrollDepth = 0.15,
  reopenDelaySeconds = 5,
  exitIntentMinSeconds = 5,
}: ErpScrollContactPopupProps = {}) {
  const [open, setOpen] = useState(false)

  const openRef = useRef(false)
  const activeSecondsRef = useRef(0)
  const secondsSinceCloseRef = useRef(0)
  const hasShownOnceRef = useRef(false)
  const hasScrolledSinceCloseRef = useRef(false)
  const maxScrollDepthRef = useRef(0)
  const isInlineDemoVisibleRef = useRef(false)

  useEffect(() => {
    openRef.current = open
  }, [open])

  const {
    fields,
    formData,
    isSubmitting,
    isSuccess,
    errorMessage,
    fieldErrors,
    handleChange,
    handleSelectChange,
    handleSubmit,
  } = useErpContactForm({
    useFallbackOnEmpty: true,
    idPrefix: "schools-os-popup-",
    onSubmitted: () => {
      markSchoolsOsPopupDone()
      setOpen(false)
    },
  })

  const tryOpenPopup = useCallback(() => {
    if (
      openRef.current ||
      isInlineDemoVisibleRef.current ||
      hasSchoolsOsPopupDone() ||
      isUserBusyInInputOrDialog()
    ) {
      return
    }
    hasShownOnceRef.current = true
    openRef.current = true
    setOpen(true)
  }, [])

  const evaluateTrigger = useCallback(() => {
    if (
      openRef.current ||
      isInlineDemoVisibleRef.current ||
      hasSchoolsOsPopupDone()
    ) {
      return
    }

    if (!hasShownOnceRef.current) {
      const seconds = activeSecondsRef.current
      const depth = maxScrollDepthRef.current
      const metTimeDelay = seconds >= triggerSeconds
      const metFastScroll =
        seconds >= fastScrollTriggerSeconds && depth >= fastScrollDepth

      if (metTimeDelay || metFastScroll) {
        tryOpenPopup()
      }
      return
    }

    // Re-open on scroll after the cooldown when the user closed it without submitting
    if (
      hasScrolledSinceCloseRef.current &&
      secondsSinceCloseRef.current >= reopenDelaySeconds
    ) {
      tryOpenPopup()
    }
  }, [
    fastScrollDepth,
    fastScrollTriggerSeconds,
    reopenDelaySeconds,
    triggerSeconds,
    tryOpenPopup,
  ])

  useEffect(() => {
    if (hasSchoolsOsPopupDone()) {
      return
    }

    // Track whether the bottom inline demo form is currently visible on screen
    // so the popup pauses while the user is looking directly at it.
    let intersectionObserver: IntersectionObserver | null = null
    let mutationObserver: MutationObserver | null = null

    const attachDemoObserver = () => {
      const target = document.getElementById(demoSectionId)
      if (!target) return false

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isInlineDemoVisibleRef.current = entries.some((entry) => entry.isIntersecting)
        },
        { threshold: 0.1 }
      )
      intersectionObserver.observe(target)
      return true
    }

    if (!attachDemoObserver()) {
      mutationObserver = new MutationObserver(() => {
        if (attachDemoObserver()) {
          mutationObserver?.disconnect()
        }
      })
      mutationObserver.observe(document.body, { childList: true, subtree: true })
    }

    const syncScrollDepth = () => {
      const depth = getScrollDepth()
      if (depth > maxScrollDepthRef.current) {
        maxScrollDepthRef.current = depth
      }
    }

    const markUserScrolled = () => {
      syncScrollDepth()
      if (hasShownOnceRef.current && !openRef.current) {
        hasScrolledSinceCloseRef.current = true
      }
      evaluateTrigger()
    }

    const handleScroll = (e: Event) => {
      const target = e.target
      const isPageScroll =
        target === document ||
        target === document.documentElement ||
        target === document.body ||
        target === window
      if (!isPageScroll) return
      markUserScrolled()
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY > 0) return
      if (!window.matchMedia("(pointer: fine)").matches) return
      syncScrollDepth()
      if (
        !hasShownOnceRef.current &&
        activeSecondsRef.current >= exitIntentMinSeconds &&
        maxScrollDepthRef.current >= 0.05
      ) {
        tryOpenPopup()
      }
    }

    const intervalId = window.setInterval(() => {
      if (document.visibilityState !== "visible") return
      if (openRef.current || hasSchoolsOsPopupDone()) return

      if (!hasShownOnceRef.current) {
        activeSecondsRef.current += 1
      } else {
        secondsSinceCloseRef.current += 1
      }

      syncScrollDepth()
      evaluateTrigger()
    }, 1000)

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("wheel", markUserScrolled, { passive: true })
    window.addEventListener("touchmove", markUserScrolled, { passive: true })
    document.body?.addEventListener("scroll", handleScroll, { passive: true })
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true })
    document.documentElement.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.clearInterval(intervalId)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("wheel", markUserScrolled)
      window.removeEventListener("touchmove", markUserScrolled)
      document.body?.removeEventListener("scroll", handleScroll)
      document.removeEventListener("scroll", handleScroll, { capture: true })
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
      intersectionObserver?.disconnect()
      mutationObserver?.disconnect()
    }
  }, [demoSectionId, evaluateTrigger, exitIntentMinSeconds, tryOpenPopup])

  const handleOpenChange = (nextOpen: boolean) => {
    openRef.current = nextOpen
    if (!nextOpen) {
      secondsSinceCloseRef.current = 0
      hasScrolledSinceCloseRef.current = false
    }
    setOpen(nextOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="font-montserrat p-0 overflow-hidden border border-[#E7DDD0] bg-white rounded-2xl sm:rounded-3xl sm:max-w-[640px] max-h-[90dvh] flex flex-col gap-0 shadow-2xl">
        {/* Branded Header */}
        <div
          className="px-5 sm:px-8 pt-6 pb-5 border-b border-[#EFE6DA]"
          style={{
            background: "linear-gradient(135deg, #D9CBBA 0%, #F5EFE7 60%, #FFFFFF 100%)",
          }}
        >
          <DialogHeader className="text-left space-y-2 pr-6">
            <DialogTitle className="text-xl sm:text-2xl font-extrabold text-[#353535] leading-tight">
              Want to See <span className="text-[#F48120]">SchoolsOS</span> in Action?
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm font-medium text-[#4A4A4A] leading-relaxed">
              Still exploring? Leave your details and our team will walk you through how SchoolsOS and SOFISTO fit your institution.
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Scrollable Form Body */}
        <div className="px-5 sm:px-8 py-5 overflow-y-auto">
          <ErpContactFormFields
            fields={fields}
            formData={formData}
            fieldErrors={fieldErrors}
            isSubmitting={isSubmitting}
            isSuccess={isSuccess}
            errorMessage={errorMessage}
            onChange={handleChange}
            onSelectChange={handleSelectChange}
            onSubmit={handleSubmit}
            compact
            idPrefix="schools-os-popup-"
            submitLabel="Book a Free Demo"
            onDismiss={() => handleOpenChange(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
