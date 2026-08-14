"use client"

import { motion } from "framer-motion"
import { Mic, ArrowRight, ChevronsRight, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import { fetchStrapi } from "@/lib/strapi"

export default function ErpAiChatbotSection() {
  const [heading, setHeading] = useState("Meet SOFISTO, the versatile AI Chatbot")
  const [subheading, setSubheading] = useState("The SchoolsOS includes a built-in AI chatbot that assists teachers and admins in quickly getting answers like")
  const [featuresList, setFeaturesList] = useState([
    "Student Details",
    "Timetable",
    "Attendance Summary",
    "Exam Marks",
    "Transport Information",
  ])
  const [footerText, setFooterText] = useState("They don't need to search or open multiple screens; they simply ask in plain English.")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchStrapi("/api/erp-sec-z10")

        if (data?.data) {
          const item = data.data
          if (item.head) setHeading(item.head)
          if (item.Subhead) setSubheading(item.Subhead)
          if (item.ftext) setFooterText(item.ftext)

          const newFeatures = [
            item.list1,
            item.list2,
            item.list3,
            item.list4,
            item.list5,
          ].filter(Boolean)

          if (newFeatures.length > 0) {
            setFeaturesList(newFeatures)
          }
        }
      } catch (error) {
        console.error("Failed to fetch ErpAiChatbotSection content:", error)
      }
    }
    fetchData()
  }, [])
  return (
    <section className="relative w-full bg-[#231F20] py-8 sm:py-10 md:py-12 lg:py-16 xl:py-20 2xl:py-24 overflow-hidden">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12 text-center"
        >
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-[52px] font-semibold text-white leading-tight">
              {heading}
            </h2>
          </motion.div>

          {/* Introduction Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] xl:text-[26px] text-white font-normal leading-relaxed max-w-4xl mx-auto">
              {subheading}
            </p>
          </motion.div>

          {/* Feature List Pipeline Style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full flex justify-center"
          >
            <div className="flex flex-wrap justify-center items-center gap-y-3 sm:gap-y-2 max-w-4xl mx-auto px-2">
              {featuresList.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <span
                    className="text-base sm:text-lg md:text-xl lg:text-[24px] font-medium whitespace-nowrap text-white hover:text-[#F48120] transition-colors duration-300 cursor-pointer capitalize"
                  >
                    {feature}
                  </span>
                  {index !== featuresList.length - 1 && (
                    <span className="text-[#6D6D6D] mx-2.5 sm:mx-4 md:mx-6 text-xl sm:text-[24px] font-light">|</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Chatbot Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center justify-center py-8 sm:py-10 md:py-12 lg:py-16"
          >
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 lg:gap-12 w-full max-w-5xl">
              {/* Chatbot Character (placeholder image) */}
              <div className="flex-shrink-0 flex justify-center md:self-end mt-0 md:mt-12">
                <img
                  src="/images/character.svg"
                  alt="ERP AI chatbot character"
                  className="w-20 sm:w-32 md:w-36 lg:w-40 xl:w-44 object-contain"
                />
              </div>

              {/* Chat Input Field */}
              <div className="flex-1 w-full min-w-0">
                <div className="bg-[#72716C] rounded-[2rem] sm:rounded-[3rem] md:rounded-tl-full md:rounded-bl-[3.5rem] md:rounded-tr-full md:rounded-br-full lg:rounded-bl-[4rem] xl:rounded-bl-[4.5rem] px-4 sm:px-6 md:px-6 lg:px-8 xl:px-10 py-4 sm:py-6 md:py-8 lg:py-9 xl:py-8 shadow-lg flex items-center justify-between w-full min-h-[60px] sm:min-h-[80px] md:min-h-0 gap-3 sm:gap-0">
                  <input
                    type="text"
                    placeholder="Ask me anything"
                    className="w-full bg-transparent outline-none border-none text-[14px] sm:text-[24px] md:text-[28px] lg:text-[30px] xl:text-[32px] text-white placeholder:text-white placeholder:opacity-100 caret-white font-normal min-w-0"
                  />
                  <div className="flex items-center gap-1.5 sm:gap-5 ml-1 sm:ml-6 flex-shrink-0">
                    {/* Microphone Icon - filled circle with white glyph */}
                    <div className="w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-full border border-white/20 bg-white/20 flex items-center justify-center cursor-pointer flex-shrink-0">
                      <Mic className="w-3.5 h-3.5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9 text-white" />
                    </div>
                    {/* Arrow Icon - filled circle with white glyph */}
                    <div className="w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-full border border-white/20 bg-white/20 flex items-center justify-center cursor-pointer flex-shrink-0">
                      <ChevronRight className="w-3.5 h-3.5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* End Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pt-4 sm:pt-5 md:pt-6 lg:pt-8"
          >
            <p className="text-sm sm:text-base md:text-md lg:text-lg xl:text-xl text-white font-normal leading-relaxed max-w-5xl mx-auto">
              {footerText}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

