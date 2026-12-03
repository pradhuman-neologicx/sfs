"use client"

import type React from "react"
import { motion } from "framer-motion"
import ErpContactFormFields from "./erp-contact-form-fields"
import { useErpContactForm } from "./use-erp-contact-form"

interface ErpGetDemoSectionProps {
  bgStyle?: React.CSSProperties
  id?: string
}

export default function ErpGetDemoSection({
  bgStyle,
  id = "schools-os-demo-section",
}: ErpGetDemoSectionProps = {}) {
  const defaultBg = { background: "linear-gradient(to bottom, #D9CBBA 0%, #FFFFFF 100%)" }
  const {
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
  } = useErpContactForm()

  if (!pageData) return null

  return (
    <section id={id} className="relative w-full overflow-hidden">
      <div className="relative flex flex-col w-full mx-auto">
        {/* Top Section: Gradient Background - Contains text */}
        <div
          className="w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-20 lg:pt-15 md:pt-12 sm:pt-10 pt-8 pb-8 sm:pb-10 md:pb-12"
          style={bgStyle || defaultBg}
        >
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[1200px] mx-auto text-center"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-extrabold text-[#353535] leading-tight lg:leading-[64px] tracking-normal text-center capitalize font-montserrat break-words">
              {pageData.Heading?.split(" ").map((word: string, i: number) => (
                <span key={i} className={word === "Our" ? "text-[#F48120]" : ""}>
                  {word}{" "}
                </span>
              ))}
            </h2>
            <div className="mt-4">
              {pageData.Description?.map((block, idx) => {
                if (block.type === "paragraph") {
                  const text = block.children?.map((c) => c.text).join("") || ""
                  if (!text) return null
                  return (
                    <p
                      key={idx}
                      className="text-sm sm:text-base md:text-xl lg:text-[24px] font-medium text-[#353535] leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle font-montserrat break-words px-2"
                    >
                      {text}
                    </p>
                  )
                }
                return null
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom Section: White Background - Contains form */}
        <div className="relative w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-20 pb-12 sm:pb-16 md:pb-20 lg:pb-24 xl:pb-28 overflow-hidden">
          {/* Background Split - All White now */}
          <div className="absolute inset-0 bg-white"></div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full max-w-4xl z-10"
          >
            {/* Form Card with Bottom Fade (No Border, No Shadow) */}
            <div
              className="rounded-2xl sm:rounded-3xl md:rounded-4xl p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 relative overflow-hidden"
              style={defaultBg}
            >
              <div className="w-full">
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
                />
              </div>

              {/* Bottom Fade Overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none rounded-b-2xl sm:rounded-b-3xl md:rounded-b-4xl"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.95) 100%)",
                }}
              ></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
