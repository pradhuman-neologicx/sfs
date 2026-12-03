"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"

export const SCHOOLS_OS_POPUP_STORAGE_KEY = "sfs_schools_os_contact_popup_done"

export interface StrapiFormOption {
  id: number | string
  Label: string
  Value: string
}

export interface StrapiFormField {
  id: number | string
  Label: string
  Placeholder?: string
  Type?: string
  Options?: StrapiFormOption[]
}

export interface StrapiDescriptionBlock {
  type?: string
  children?: Array<{ text?: string }>
}

export interface StrapiContactPageData {
  Heading?: string
  Description?: StrapiDescriptionBlock[]
  Form?: {
    FormField?: StrapiFormField[]
  }
}

export const FALLBACK_CONTACT_FIELDS: StrapiFormField[] = [
  { id: "fallback-name", Label: "Name", Placeholder: "Enter your full name", Type: "text" },
  { id: "fallback-email", Label: "Official Email", Placeholder: "name@school.edu", Type: "email" },
  { id: "fallback-phone", Label: "Phone No", Placeholder: "Enter 10-digit phone number", Type: "tel" },
  { id: "fallback-institution", Label: "Institution Name", Placeholder: "Enter your school / institution name", Type: "text" },
  { id: "fallback-designation", Label: "Designation", Placeholder: "Principal / Admin / Trustee", Type: "text" },
  { id: "fallback-message", Label: "Message", Placeholder: "Tell us what you'd like to explore in SchoolsOS", Type: "textarea" },
]

export function getFieldNameAttr(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9]/g, "")
}

export function markSchoolsOsPopupDone(): void {
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(SCHOOLS_OS_POPUP_STORAGE_KEY, "1")
    }
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function hasSchoolsOsPopupDone(): boolean {
  try {
    if (typeof window !== "undefined") {
      return window.sessionStorage.getItem(SCHOOLS_OS_POPUP_STORAGE_KEY) === "1"
    }
  } catch {
    return false
  }
  return false
}

// Module-level promise cache prevents duplicate Strapi requests when both the inline section and popup mount
let cachedStrapiPromise: Promise<StrapiContactPageData | null> | null = null

function fetchStrapiContactPageOnce(): Promise<StrapiContactPageData | null> {
  if (!cachedStrapiPromise) {
    cachedStrapiPromise = fetch(
      "https://strapi.schoolforschools.ai/api/contact-us-pages?populate[Form][populate][FormField][populate]=*"
    )
      .then((res) => res.json())
      .then((result) => {
        if (result?.data && result.data.length > 0) {
          return result.data[0] as StrapiContactPageData
        }
        return null
      })
      .catch((error) => {
        console.error("Failed to fetch contact us data:", error)
        cachedStrapiPromise = null
        return null
      })
  }
  return cachedStrapiPromise
}

interface UseErpContactFormOptions {
  useFallbackOnEmpty?: boolean
  idPrefix?: string
  onSubmitted?: () => void
}

export function useErpContactForm({
  useFallbackOnEmpty = false,
  idPrefix = "",
  onSubmitted,
}: UseErpContactFormOptions = {}) {
  const router = useRouter()
  const [pageData, setPageData] = useState<StrapiContactPageData | null>(null)
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const buildInitialFormData = useCallback((fields: StrapiFormField[]) => {
    const initialData: Record<string, string> = {}
    fields.forEach((field) => {
      initialData[getFieldNameAttr(field.Label)] = ""
    })
    return initialData
  }, [])

  useEffect(() => {
    let active = true

    fetchStrapiContactPageOnce().then((data) => {
      if (!active) return
      if (data) {
        setPageData(data)
        const fields = data.Form?.FormField?.length
          ? data.Form.FormField
          : useFallbackOnEmpty
            ? FALLBACK_CONTACT_FIELDS
            : []
        setFormData(buildInitialFormData(fields))
      } else if (useFallbackOnEmpty) {
        setFormData(buildInitialFormData(FALLBACK_CONTACT_FIELDS))
      }
    })

    return () => {
      active = false
    }
  }, [buildInitialFormData, useFallbackOnEmpty])

  const fields: StrapiFormField[] = pageData?.Form?.FormField?.length
    ? pageData.Form.FormField
    : useFallbackOnEmpty
      ? FALLBACK_CONTACT_FIELDS
      : []

  const clearFieldFeedback = (name: string) => {
    if (isSuccess) setIsSuccess(false)
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const updated = { ...prev }
        delete updated[name]
        return updated
      })
    }
    if (errorMessage) setErrorMessage("")
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    const isPhoneField = name.includes("phone") || name.includes("contact")
    const nextValue = isPhoneField
      ? value.replace(/[^0-9+\s\-()]/g, "").slice(0, 20)
      : value

    setFormData((prev) => ({ ...prev, [name]: nextValue }))
    clearFieldFeedback(name)
  }

  const handleSelectChange = (nameAttr: string, val: string) => {
    setFormData((prev) => ({ ...prev, [nameAttr]: val }))
    clearFieldFeedback(nameAttr)
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    const rawName = (formData.name || formData.fullname || "").trim()
    const rawEmail = (formData.officialemail || formData.email || "").trim()
    const rawPhone = (formData.phoneno || formData.phone || "").trim()
    const phoneDigits = rawPhone.replace(/\D/g, "")
    const emailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/

    if (!rawName) {
      errors.name = "Full name is required."
    } else if (rawName.length < 2) {
      errors.name = "Full name must be at least 2 characters."
    }

    if (!rawEmail) {
      errors.officialemail = "Official email address is required."
    } else if (!emailRegex.test(rawEmail)) {
      errors.officialemail = "Please enter a valid email address (e.g. name@school.edu)."
    }

    if (!rawPhone) {
      errors.phoneno = "Contact phone number is required."
    } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      errors.phoneno = "Please enter a valid phone number with 10 to 15 digits."
    } else if (/^(\d)\1{9,}$/.test(phoneDigits)) {
      errors.phoneno = "Repeated digits (e.g. 0000000000) are not accepted."
    }

    return errors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage("")

    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      setErrorMessage("Please complete all required fields correctly before submitting.")
      const firstKey = Object.keys(errors)[0]
      const el = document.getElementById(`${idPrefix}${firstKey}`)
      if (el) el.focus()
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setIsSuccess(true)
        setErrorMessage("")
        setFormData(buildInitialFormData(fields))
        markSchoolsOsPopupDone()
        onSubmitted?.()
        router.push("/thank-you")
      } else {
        setErrorMessage(data.error || "Failed to submit enquiry. Please try again.")
      }
    } catch (err) {
      console.error("Enquiry submission error:", err)
      setErrorMessage("Network error. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    pageData,
    fields,
    formData,
    isSubmitting,
    isSuccess,
    errorMessage,
    fieldErrors,
    handleChange,
    handleSelectChange,
    handleSubmit,
  }
}
