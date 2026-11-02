"use client"

import { motion } from "framer-motion"
import { FiMessageCircle, FiMic } from "react-icons/fi"
import Image from "next/image"
import { useState, useEffect } from "react"

interface ChatbotData {
  heading: string
  description: string
  descriptionText: string
  image: string
  badges: string[]
  icons: { name: string; url: string }[]
}

export default function ErpAiChatbotSection() {
  const [data, setData] = useState<ChatbotData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/meet-sofisto")
        const json = await res.json()
        if (json?.data) {
          setData(json.data)
        }
      } catch (error) {
        console.error("Failed to fetch ErpAiChatbotSection content:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  if (isLoading || !data) {
    return (
      <section
        className="relative w-full py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden animate-pulse"
        style={{
          background:
            "radial-gradient(ellipse 95% 75% at 50% 35%, #FFFDF9 0%, #FEF2E4 52%, #FBC998 100%)",
        }}
      >
        <div className="w-full max-w-[1000px] mx-auto px-4 sm:px-6 md:px-8 text-center flex flex-col items-center">
          <div className="h-12 bg-gray-300/60 rounded w-2/3 mb-4"></div>
          <div className="h-6 bg-gray-300/60 rounded w-1/2 mb-8"></div>
          <div className="w-64 h-64 rounded-full bg-gray-300/40 my-8"></div>
        </div>
      </section>
    )
  }

  const { heading, description, descriptionText, image, badges, icons } = data

  return (
    <section
      id="sofisto"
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
          <h2 
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-extrabold text-[#1C1816] tracking-normal leading-tight lg:leading-[64px] text-center capitalize font-montserrat"
            dangerouslySetInnerHTML={{ __html: (heading || "").replace(/\b(Sofisto)\b/gi, '<span class="text-[#F5821F]">$1</span>') }}
          />

          {/* Subtitle / Description */}
          {description && (
            <p className="text-sm sm:text-base md:text-xl lg:text-[24px] font-medium text-[#524B45] leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle font-montserrat max-w-2xl mx-auto px-2">
              {description}
            </p>
          )}
        </motion.div>

        {/* Central Character */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative flex items-center justify-center my-8 sm:my-10"
        >
          {/* Character SVG */}
          {image ? (
            <Image
              src={image}
              alt={heading || "Sofisto, the versatile AI Chatbot"}
              width={256}
              height={256}
              sizes="(max-width: 768px) 224px, 256px"
              className="w-48 sm:w-56 md:w-64 h-auto object-contain transition-transform duration-300 hover:scale-105 select-none drop-shadow-sm"
            />
          ) : (
            <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-orange-100 rounded-full"></div>
          )}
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
          {descriptionText && (
            <p className="text-sm sm:text-base md:text-[16px] text-[#4A433E] font-medium leading-snug max-w-md mx-auto">
              {descriptionText}
            </p>
          )}

          {/* Step Pills */}
          {Array.isArray(badges) && badges.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {badges.map((badgeText, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-[#F7E1CC]">
                  <span className="w-5 h-5 rounded-full bg-[#FF771F] text-white text-[11px] font-bold flex items-center justify-center shrink-0 shadow-sm">
                    {idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#3C3632]">
                    {badgeText}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-4 pt-2">
            {/* Text Chat Button */}
            <button
              type="button"
              aria-label="Open text chat"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)] border border-[#FBE5D0] flex items-center justify-center text-[#262220] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              {icons?.[0]?.url ? (
                <Image src={icons[0].url} alt={icons[0].name || "Chat icon"} width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
              ) : (
                <FiMessageCircle className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.8]" />
              )}
            </button>

            {/* Voice / Mic Button */}
            <button
              type="button"
              aria-label="Voice action"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#FF6701] to-[#FF8928] shadow-[0_8px_24px_rgba(255,103,1,0.4)] hover:shadow-[0_10px_28px_rgba(255,103,1,0.52)] flex items-center justify-center text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              {icons?.[1]?.url ? (
                <Image src={icons[1].url} alt={icons[1].name || "Mic icon"} width={28} height={28} className="w-6 h-6 sm:w-7 sm:h-7 object-contain filter brightness-0 invert" />
              ) : (
                <FiMic className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
