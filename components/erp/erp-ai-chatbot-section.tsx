"use client"

import { motion } from "framer-motion"
import { FiMessageCircle, FiMic } from "react-icons/fi"
import { useState, useEffect } from "react"
import { fetchStrapi } from "@/lib/strapi"

export default function ErpAiChatbotSection() {
  const [heading, setHeading] = useState("Meet Sofisto, The Versatile AI Chatbot")
  const [subheading, setSubheading] = useState(
    "SchoolsOS includes a built-in AI chatbot that helps teachers and admins quickly find student details, timetables, attendance, exam marks, transport information, and more."
  )
  const [instructionText, setInstructionText] = useState(
    "Press and hold the microphone below, speak your question, then release to send."
  )
  const [holdToTalkText, setHoldToTalkText] = useState("Hold to talk")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchStrapi("/api/erp-sec-z10")
        if (data?.data) {
          const item = data.data
          if (item.head) setHeading(item.head)
          if (item.Subhead) setSubheading(item.Subhead)
        }
      } catch (error) {
        console.error("Failed to fetch ErpAiChatbotSection content:", error)
      }
    }
    fetchData()
  }, [])

  return (
    <>
      {/* ========================================================================= */}
      {/* NEW REDESIGNED SOFISTO AI CHATBOT SECTION */}
      {/* ========================================================================= */}
      <section
        className="relative w-full py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 95% 75% at 50% 35%, #FFFDF9 0%, #FEF2E4 52%, #FBC998 100%)",
        }}
      >
        <div className="w-full max-w-[1000px] mx-auto px-4 sm:px-6 md:px-8 text-center flex flex-col items-center">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4 sm:space-y-5"
          >
            {/* Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-extrabold text-[#1C1816] tracking-tight leading-tight">
              Meet <span className="text-[#F5821F]">Sofisto</span>, The Versatile AI Chatbot
            </h2>

            {/* Subtitle / Description */}
            <p className="text-sm sm:text-base md:text-lg text-[#524B45] font-normal leading-relaxed max-w-2xl mx-auto px-2">
              {subheading}
            </p>
          </motion.div>

          {/* Central Character with Concentric Circles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative flex items-center justify-center my-8 sm:my-10"
          >
            {/* Outer Circular Ring */}
            <div className="w-64 h-64 sm:w-76 sm:h-76 md:w-84 md:h-84 rounded-full border border-[#F4C89D]/75 flex items-center justify-center bg-gradient-to-b from-[#FFF5EC]/25 to-[#FDD8B0]/35 shadow-[0_12px_36px_rgba(245,130,31,0.09)]">
              {/* Inner Concentric Circle Ring */}
              <div className="w-[86%] h-[86%] rounded-full border border-[#F5C292]/70 flex items-center justify-center bg-[#FFEFE0]/25">
                {/* Character SVG */}
                <img
                  src="/images/character.svg"
                  alt="Sofisto, the versatile AI Chatbot"
                  className="w-24 sm:w-28 md:w-32 h-auto object-contain transition-transform duration-300 hover:scale-105 select-none drop-shadow-sm"
                />
              </div>
            </div>
          </motion.div>

          {/* Interaction Guide & Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="space-y-4 sm:space-y-5 flex flex-col items-center w-full"
          >
            {/* Instruction Text */}
            <p className="text-sm sm:text-base md:text-[16px] text-[#4A433E] font-medium leading-snug max-w-md mx-auto">
              {instructionText}
            </p>

            {/* Step Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {/* Step 1 */}
              <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-[#F7E1CC]">
                <span className="w-5 h-5 rounded-full bg-[#FF771F] text-white text-[11px] font-bold flex items-center justify-center shrink-0 shadow-sm">
                  1
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#3C3632]">
                  Hold mic
                </span>
              </div>

              {/* Step 2 */}
              <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-[#F7E1CC]">
                <span className="w-5 h-5 rounded-full bg-[#FF771F] text-white text-[11px] font-bold flex items-center justify-center shrink-0 shadow-sm">
                  2
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#3C3632]">
                  Speak
                </span>
              </div>

              {/* Step 3 */}
              <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-[#F7E1CC]">
                <span className="w-5 h-5 rounded-full bg-[#FF771F] text-white text-[11px] font-bold flex items-center justify-center shrink-0 shadow-sm">
                  3
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#3C3632]">
                  Release
                </span>
              </div>
            </div>

            {/* Hold to talk label */}
            <p className="text-xs sm:text-sm text-[#79716A] font-medium pt-1">
              {holdToTalkText}
            </p>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-4 pt-1">
              {/* Text Chat Button */}
              <button
                type="button"
                aria-label="Open text chat"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)] border border-[#FBE5D0] flex items-center justify-center text-[#262220] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <FiMessageCircle className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.8]" />
              </button>

              {/* Voice / Mic Button */}
              <button
                type="button"
                aria-label="Hold to talk"
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#FF6701] to-[#FF8928] shadow-[0_8px_24px_rgba(255,103,1,0.4)] hover:shadow-[0_10px_28px_rgba(255,103,1,0.52)] flex items-center justify-center text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <FiMic className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* OLD MEET SOFISTO SECTION (COMMENTED OUT AS REQUESTED) */}
      {/* ========================================================================= */}
      {/*
      <section className="relative w-full bg-[#231F20] py-8 sm:py-10 md:py-12 lg:py-16 xl:py-20 2xl:py-24 overflow-hidden">
        <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-[52px] font-semibold text-white leading-tight">
                Meet SOFISTO, the versatile AI Chatbot
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] xl:text-[26px] text-white font-normal leading-relaxed max-w-4xl mx-auto">
                The SchoolsOS includes a built-in AI chatbot that assists teachers and admins in quickly getting answers like
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full flex justify-center"
            >
              <div className="flex flex-wrap justify-center items-center gap-y-3 sm:gap-y-2 max-w-4xl mx-auto px-2">
                {["Student Details", "Timetable", "Attendance Summary", "Exam Marks", "Transport Information"].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <span
                      className="text-base sm:text-lg md:text-xl lg:text-[24px] font-medium whitespace-nowrap text-white hover:text-[#F48120] transition-colors duration-300 cursor-pointer capitalize"
                    >
                      {feature}
                    </span>
                    {index !== 4 && (
                      <span className="text-[#6D6D6D] mx-2.5 sm:mx-4 md:mx-6 text-xl sm:text-[24px] font-light">|</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center justify-center py-8 sm:py-10 md:py-12 lg:py-16"
            >
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 lg:gap-12 w-full max-w-5xl">
                <div className="flex-shrink-0 flex justify-center md:self-end mt-0 md:mt-12">
                  <img
                    src="/images/character.svg"
                    alt="ERP AI chatbot character"
                    className="w-20 sm:w-32 md:w-36 lg:w-40 xl:w-44 object-contain"
                  />
                </div>

                <div className="flex-1 w-full min-w-0">
                  <div className="bg-[#72716C] rounded-[2rem] sm:rounded-[3rem] md:rounded-tl-full md:rounded-bl-[3.5rem] md:rounded-tr-full md:rounded-br-full lg:rounded-bl-[4rem] xl:rounded-bl-[4.5rem] px-4 sm:px-6 md:px-6 lg:px-8 xl:px-10 py-4 sm:py-6 md:py-8 lg:py-9 xl:py-8 shadow-lg flex items-center justify-between w-full min-h-[60px] sm:min-h-[80px] md:min-h-0 gap-3 sm:gap-0">
                    <input
                      type="text"
                      placeholder="Ask me anything"
                      className="w-full bg-transparent outline-none border-none text-[14px] sm:text-[24px] md:text-[28px] lg:text-[30px] xl:text-[32px] text-white placeholder:text-white placeholder:opacity-100 caret-white font-normal min-w-0"
                    />
                    <div className="flex items-center gap-1.5 sm:gap-5 ml-1 sm:ml-6 flex-shrink-0">
                      <div className="w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-full border border-white/20 bg-white/20 flex items-center justify-center cursor-pointer flex-shrink-0">
                        <Mic className="w-3.5 h-3.5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9 text-white" />
                      </div>
                      <div className="w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 rounded-full border border-white/20 bg-white/20 flex items-center justify-center cursor-pointer flex-shrink-0">
                        <ChevronRight className="w-3.5 h-3.5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-4 sm:pt-5 md:pt-6 lg:pt-8"
            >
              <p className="text-sm sm:text-base md:text-md lg:text-lg xl:text-xl text-white font-normal leading-relaxed max-w-5xl mx-auto">
                They don't need to search or open multiple screens; they simply ask in plain English.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
      */}
    </>
  )
}

