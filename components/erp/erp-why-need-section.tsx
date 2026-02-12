"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function ErpWhyNeedSection() {
  const [titlePart1, setTitlePart1] = useState("Why Do")
  const [titlePart2, setTitlePart2] = useState("Schools Need")
  const [titlePart3, setTitlePart3] = useState("This?")
  const [textPart1, setTextPart1] = useState("Because running a school today takes")
  const [textPart2, setTextPart2] = useState("more coordination than ever.")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://strapi.schoolforschools.ai/api/erp-sec7s")
        const data = await response.json()

        if (data?.data && data.data.length > 0) {
          const item = data.data[0]
          if (item.head_part1) setTitlePart1(item.head_part1)
          if (item.head_part2) setTitlePart2(item.head_part2)
          if (item.head_part3) setTitlePart3(item.head_part3)
          if (item.text1) setTextPart1(item.text1)
          if (item.text2) setTextPart2(item.text2)
        }
      } catch (error) {
        console.error("Failed to fetch ErpWhyNeedSection content:", error)
      }
    }
    fetchData()
  }, [])

  return (
    <section className="w-full relative">
      {/* Background Image Container with Blur */}
      <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] xl:h-[800px] 2xl:h-[900px] overflow-hidden">
        {/* Background Image with Blur Effect */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/school-building.jpg')",
            filter: "blur(4px)",
            transform: "scale(1.1)", // Scale up to avoid white edges from blur
          }}
        />

        {/* Dark Overlay for Better Text Readability */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Centered Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto"
          >
            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white leading-tight mb-6 md:mb-8 lg:mb-10">
              {titlePart1}<br />
              {titlePart2}<br />
              {titlePart3}
            </h2>

            {/* Paragraph Below */}
            <p
              className="text-[14px] md:text-[16px] lg:text-lg xl:text-xl 2xl:text-2xl font-normal tracking-widest text-white leading-relaxed text-center max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto"
              style={{ letterSpacing: '0.15em' }}
            >
              {textPart1} <br />
              {textPart2}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

