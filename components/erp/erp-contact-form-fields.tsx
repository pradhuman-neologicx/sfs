"use client"

import type React from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getFieldNameAttr, type StrapiFormField } from "./use-erp-contact-form"

interface ErpContactFormFieldsProps {
  fields: StrapiFormField[]
  formData: Record<string, string>
  fieldErrors: Record<string, string>
  isSubmitting: boolean
  isSuccess: boolean
  errorMessage: string
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onSelectChange: (nameAttr: string, val: string) => void
  onSubmit: (e: React.FormEvent) => void
  compact?: boolean
  idPrefix?: string
  submitLabel?: string
  onDismiss?: () => void
}

export default function ErpContactFormFields({
  fields,
  formData,
  fieldErrors,
  isSubmitting,
  isSuccess,
  errorMessage,
  onChange,
  onSelectChange,
  onSubmit,
  compact = false,
  idPrefix = "",
  submitLabel = "Submit",
  onDismiss,
}: ErpContactFormFieldsProps) {
  return (
    <form onSubmit={onSubmit} noValidate className={compact ? "space-y-4" : "space-y-6"}>
      <div
        className={
          compact
            ? "grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3.5"
            : "grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-6 sm:gap-y-8"
        }
      >
        {fields.map((field) => {
          const isTextarea = field.Type === "textarea"
          const wrapperClass = isTextarea ? "sm:col-span-2" : ""
          const nameAttr = getFieldNameAttr(field.Label)
          const inputId = `${idPrefix}${nameAttr}`
          const isRequired =
            nameAttr === "name" ||
            nameAttr === "officialemail" ||
            nameAttr === "phoneno"
          const hasError = Boolean(fieldErrors[nameAttr])

          return (
            <div key={field.id} className={`${compact ? "space-y-1.5" : "space-y-2"} ${wrapperClass}`}>
              <Label
                htmlFor={inputId}
                className={`${
                  compact ? "text-xs sm:text-sm font-medium" : "text-base font-normal"
                } text-gray-700 flex items-center justify-between`}
              >
                <span>
                  {field.Label}
                  {isRequired && <span className="text-[#F48120] font-bold ml-1">*</span>}
                </span>
              </Label>

              {field.Type === "select" || field.Type === "enumeration" ? (
                <Select
                  onValueChange={(val) => onSelectChange(nameAttr, val)}
                  value={formData[nameAttr] || ""}
                >
                  <SelectTrigger
                    id={inputId}
                    aria-label={field.Label || field.Placeholder || "Select option"}
                    className={`${
                      compact ? "!h-11 text-sm" : "!h-[56px] text-base"
                    } w-full bg-white border border-gray-200 font-normal data-[placeholder]:text-gray-400 focus:ring-2 focus:ring-[#F48120]`}
                  >
                    <SelectValue placeholder={field.Placeholder} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.Options?.map((opt) => (
                      <SelectItem key={opt.id} value={opt.Value}>
                        {opt.Label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : isTextarea ? (
                <Textarea
                  id={inputId}
                  name={nameAttr}
                  value={formData[nameAttr] || ""}
                  onChange={onChange}
                  placeholder={field.Placeholder}
                  rows={compact ? 3 : 5}
                  className={`bg-white border w-full placeholder:text-gray-400 focus-visible:ring-2 resize-none rounded-xl transition-colors ${
                    compact ? "text-sm p-3 min-h-[88px]" : "text-base p-4 min-h-[150px]"
                  } ${
                    hasError
                      ? "border-red-500 focus-visible:ring-red-500 bg-red-50/20"
                      : "border-gray-200 focus-visible:ring-[#F48120]"
                  }`}
                />
              ) : (
                <Input
                  id={inputId}
                  type={
                    field.Type === "tel" || nameAttr === "phoneno"
                      ? "tel"
                      : field.Type === "email" || nameAttr === "officialemail"
                        ? "email"
                        : "text"
                  }
                  name={nameAttr}
                  value={formData[nameAttr] || ""}
                  onChange={onChange}
                  placeholder={field.Placeholder}
                  className={`${
                    compact ? "h-11 text-sm" : "h-[56px] text-base"
                  } w-full bg-white border placeholder:text-gray-400 focus-visible:ring-2 transition-colors ${
                    hasError
                      ? "border-red-500 focus-visible:ring-red-500 bg-red-50/20"
                      : "border-gray-200 focus-visible:ring-[#F48120]"
                  }`}
                />
              )}

              {hasError && (
                <p className="text-red-500 text-xs font-medium mt-1 flex items-center gap-1">
                  <span>⚠</span> {fieldErrors[nameAttr]}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {isSuccess && (
        <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm text-center font-medium shadow-xs">
          Thank you! Your enquiry has been submitted successfully. Our team will get back to you shortly.
        </div>
      )}

      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm text-center font-medium shadow-xs">
          {errorMessage}
        </div>
      )}

      <div
        className={
          compact
            ? "flex flex-col items-center gap-2 pt-1.5"
            : "flex justify-center pt-4"
        }
      >
        <Button
          type="submit"
          disabled={isSubmitting}
          className={
            compact
              ? "h-10 px-7 rounded-full bg-gradient-to-r from-[#F48120] to-[#ff9436] hover:from-[#e47212] hover:to-[#f48120] text-white text-sm font-semibold tracking-wide shadow-[0_4px_14px_rgba(244,129,32,0.35)] hover:shadow-[0_6px_18px_rgba(244,129,32,0.45)] transition-all duration-200 active:scale-[0.97] disabled:opacity-60 cursor-pointer"
              : "bg-[#F48120] hover:bg-[#F48120]/90 text-black text-base font-bold px-16 py-6 rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
          }
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="text-[11px] font-medium text-gray-400 hover:text-gray-600 transition-colors cursor-pointer py-0.5"
          >
            No thanks, continue reading
          </button>
        )}
      </div>
    </form>
  )
}
