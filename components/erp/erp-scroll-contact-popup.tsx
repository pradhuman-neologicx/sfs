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
  fastScrollDepth = 0.3,
  exitIntentMinSeconds = 4,
}: ErpScrollContactPopupProps = {}) {
  const [open, setOpen] = useState(false)

  const activeSecondsRef = useRef(0)
  const maxScrollDepthRef = useRef(0)
  const triggeredRef = useRef(false)
  const suppressedByInlineFormRef = useRef(false)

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
    onSubmitted: () => setOpen(false),
  })

  const openPopupOnce = useCallback(() => {
    if (
      triggeredRef.current ||
      suppressedByInlineFormRef.current ||
      hasSchoolsOsPopupDone() ||
      isUserBusyInInputOrDialog()
    ) {
      return
    }
    triggeredRef.current = true
    markSchoolsOsPopupDone()
    setOpen(true)
  }, [])

  const evaluateTrigger = useCallback(() => {
    if (
      triggeredRef.current ||
      suppressedByInlineFormRef.current ||
      hasSchoolsOsPopupDone()
    ) {
      return
    }

    const seconds = activeSecondsRef.current
    const depth = maxScrollDepthRef.current

    const metTimeDelay = seconds >= triggerSeconds
    const metFastScroll =
      seconds >= fastScrollTriggerSeconds && depth >= fastScrollDepth

    if (metTimeDelay || metFastScroll) {
      openPopupOnce()
    }
  }, [
    fastScrollDepth,
    fastScrollTriggerSeconds,
    openPopupOnce,
    triggerSeconds,
  ])

  useEffect(() => {
    if (hasSchoolsOsPopupDone()) {
      triggeredRef.current = true
      return
    }

    // Observe the bottom inline demo section (which mounts after Strapi loads)
    // so we never double-prompt a user who has already scrolled to it.
    let intersectionObserver: IntersectionObserver | null = null
    let mutationObserver: MutationObserver | null = null

    const attachDemoObserver = () => {
      const target = document.getElementById(demoSectionId)
      if (!target) return false

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            suppressedByInlineFormRef.current = true
            intersectionObserver?.disconnect()
          }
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

    const handleScroll = () => {
      syncScrollDepth()
      evaluateTrigger()
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY > 0) return
      if (!window.matchMedia("(pointer: fine)").matches) return
      syncScrollDepth()
      if (
        activeSecondsRef.current >= exitIntentMinSeconds &&
        maxScrollDepthRef.current >= 0.05
      ) {
        openPopupOnce()
      }
    }

    const intervalId = window.setInterval(() => {
      if (document.visibilityState !== "visible") return
      if (triggeredRef.current || suppressedByInlineFormRef.current) return
      activeSecondsRef.current += 1
      syncScrollDepth()
      evaluateTrigger()
    }, 1000)

    window.addEventListener("scroll", handleScroll, { passive: true })
    document.body?.addEventListener("scroll", handleScroll, { passive: true })
    document.documentElement.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.clearInterval(intervalId)
      window.removeEventListener("scroll", handleScroll)
      document.body?.removeEventListener("scroll", handleScroll)
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
      intersectionObserver?.disconnect()
      mutationObserver?.disconnect()
    }
  }, [demoSectionId, evaluateTrigger, exitIntentMinSeconds, openPopupOnce])

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      markSchoolsOsPopupDone()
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
