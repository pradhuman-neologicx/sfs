"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { FileText, AlertTriangle, FileStack, Clock, Search } from "lucide-react"

export default function ErpWhySection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" })
  const [whyText, setWhyText] = useState("Schools don't struggle because they lack effort.They struggle because too much time goes into manual work.")
  const [simpleIdeaText, setSimpleIdeaText] = useState("The idea was simple:")
  const [letTeachersTeachText, setLetTeachersTeachText] = useState("Let teachers teach. Let admins manage. Let the system handle the rest.")
  const [henceText, setHenceText] = useState("Hence, this ERP was built to:")
  const [headerText, setHeaderText] = useState("Why did we make it?")
  const [benefits, setBenefits] = useState([
    {
      icon: "/images/file.svg",
      text: "Cut down paperwork",
      highlighted: false,
    },
    {
      icon: "/images/profile.svg",
      text: "Reduce human errors",
      highlighted: false,
    },
    {
      icon: '/images/duplicate.svg',
      text: "Remove duplicate data entry",
      highlighted: false,
    },
    {
      icon: "/images/clock.svg",
      text: "Save teachers' and administrators' time",
      highlighted: false,
    },
    {
      icon: "/images/search.svg",
      text: "Create clarity between school, staff, students, and parents",
      highlighted: false,
    },
  ])

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [
          resWhy, resSimple, resTeach, resHence, resHeader,
          resCard1Text, resCard1Svg, resCard2Text, resCard2Svg,
          resCard3Text, resCard3Svg, resCard4Text, resCard4Svg,
          resCard5Text, resCard5Svg
        ] = await Promise.all([
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-text1"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-text2"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-text3"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-text4"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-header"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card1-text"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card1-svg?populate=*"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card2-text"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card2-svg?populate=*"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card3-text"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card3-svg?populate=*"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card4-text"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card4-svg?populate=*"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card5-text"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec4-card5-svg?populate=*")
        ])

        const dataWhy = await resWhy.json()
        const dataSimple = await resSimple.json()
        const dataTeach = await resTeach.json()
        const dataHence = await resHence.json()
        const dataHeader = await resHeader.json()
        const dataCard1Text = await resCard1Text.json()
        const dataCard1Svg = await resCard1Svg.json()
        const dataCard2Text = await resCard2Text.json()
        const dataCard2Svg = await resCard2Svg.json()
        const dataCard3Text = await resCard3Text.json()
        const dataCard3Svg = await resCard3Svg.json()
        const dataCard4Text = await resCard4Text.json()
        const dataCard4Svg = await resCard4Svg.json()
        const dataCard5Text = await resCard5Text.json()
        const dataCard5Svg = await resCard5Svg.json()

        if (dataWhy?.data?.text) setWhyText(dataWhy.data.text)
        if (dataSimple?.data?.text) setSimpleIdeaText(dataSimple.data.text)
        if (dataTeach?.data?.text) setLetTeachersTeachText(dataTeach.data.text)
        if (dataHence?.data?.text) setHenceText(dataHence.data.text)
        if (dataHeader?.data?.heading) setHeaderText(dataHeader.data.heading)

        setBenefits(prev => {
          const newBenefits = [...prev]

          // Card 1
          const benefit1 = { ...newBenefits[0] }
          if (dataCard1Text?.data?.text) {
            benefit1.text = dataCard1Text.data.text
          }
          const svg1Field = dataCard1Svg?.data?.svg || dataCard1Svg?.data?.SVG || dataCard1Svg?.data?.icon || dataCard1Svg?.data?.Icon;
          if (svg1Field?.url) {
            const url = svg1Field.url.startsWith("http")
              ? svg1Field.url
              : `https://strapi.schoolforschools.ai${svg1Field.url}`
            benefit1.icon = url
          }
          newBenefits[0] = benefit1

          // Card 2
          const benefit2 = { ...newBenefits[1] }
          if (dataCard2Text?.data?.text) {
            benefit2.text = dataCard2Text.data.text
          }
          const svg2Field = dataCard2Svg?.data?.svg || dataCard2Svg?.data?.SVG || dataCard2Svg?.data?.icon || dataCard2Svg?.data?.Icon;
          if (svg2Field?.url) {
            const url = svg2Field.url.startsWith("http")
              ? svg2Field.url
              : `https://strapi.schoolforschools.ai${svg2Field.url}`
            benefit2.icon = url
          }
          newBenefits[1] = benefit2

          // Card 3
          const benefit3 = { ...newBenefits[2] }
          if (dataCard3Text?.data?.text) {
            benefit3.text = dataCard3Text.data.text
          }
          const svg3Field = dataCard3Svg?.data?.svg || dataCard3Svg?.data?.SVG || dataCard3Svg?.data?.icon || dataCard3Svg?.data?.Icon;
          if (svg3Field?.url) {
            const url = svg3Field.url.startsWith("http")
              ? svg3Field.url
              : `https://strapi.schoolforschools.ai${svg3Field.url}`
            benefit3.icon = url
          }
          newBenefits[2] = benefit3

          // Card 4
          const benefit4 = { ...newBenefits[3] }
          if (dataCard4Text?.data?.text) {
            benefit4.text = dataCard4Text.data.text
          }
          const svg4Field = dataCard4Svg?.data?.svg || dataCard4Svg?.data?.SVG || dataCard4Svg?.data?.icon || dataCard4Svg?.data?.Icon;
          if (svg4Field?.url) {
            const url = svg4Field.url.startsWith("http")
              ? svg4Field.url
              : `https://strapi.schoolforschools.ai${svg4Field.url}`
            benefit4.icon = url
          }
          newBenefits[3] = benefit4

          // Card 5
          const benefit5 = { ...newBenefits[4] }
          if (dataCard5Text?.data?.text) {
            benefit5.text = dataCard5Text.data.text
          }
          const svg5Field = dataCard5Svg?.data?.svg || dataCard5Svg?.data?.SVG || dataCard5Svg?.data?.icon || dataCard5Svg?.data?.Icon;
          if (svg5Field?.url) {
            const url = svg5Field.url.startsWith("http")
              ? svg5Field.url
              : `https://strapi.schoolforschools.ai${svg5Field.url}`
            benefit5.icon = url
          }
          newBenefits[4] = benefit5

          return newBenefits
        })

      } catch (error) {
        console.error("Failed to fetch content:", error)
      }
    }
    fetchContent()
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full bg-white py-12 md:py-16 lg:py-20 xl:py-24 overflow-hidden">
      <div className="w-full max-w-[1400px] xl:max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Top Section: Why did we make it? */}
        <motion.div
          key={isInView ? "in-view" : "out-of-view"}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-10 md:mb-12 lg:mb-16 xl:mb-20"
        >
          {/* Mobile/Tablet: Stacked layout */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 sm:gap-6 md:gap-0">
            {/* Container for braces and text with flex layout */}
            <div className="relative w-full flex items-center justify-center">
              {/* Text content wrapper - used as reference for brace positioning */}
              <div className="relative flex items-center w-full">
                {/* Opening brace - starts at center, moves to left of text */}
                <motion.p
                  key={isInView ? "brace-open-in" : "brace-open-out"}
                  initial={{ left: "50%", x: "-50%", top: "50%", y: "-50%", opacity: 1 }}
                  animate={isInView ? { left: 0, x: "-100%", top: 0, y: 0, opacity: 1 } : { left: "50%", x: "-50%", top: "50%", y: "-50%", opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                  className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl text-[#A0A0A0] font-normal leading-none flex-shrink-0 z-20"
                >
                  {`{`}
                </motion.p>

                {/* Text content - hidden initially, revealed as braces move */}
                <motion.div
                  key={isInView ? "text-in" : "text-out"}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                  className="relative z-10 flex flex-col md:flex-row items-start justify-center gap-4 md:gap-8 lg:gap-12 px-4 md:px-4"
                >
                  {/* Question text */}
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-[#353535] leading-tight text-left lg:pr-30 md:pr-5 sm:pr-20 pr-20">
                    {headerText}
                  </h2>
                  <p className="text-sm sm:text-base md:text-md lg:text-lg xl:text-xl 2xl:text-2xl text-[#353535] font-normal leading-relaxed text-right md:text-right md:self-end">
                    {whyText}
                  </p>
                </motion.div>

                {/* Closing brace - starts at center, moves to right of text */}
                <motion.p
                  key={isInView ? "brace-close-in" : "brace-close-out"}
                  initial={{ left: "50%", x: "-50%", top: "50%", y: "-50%", opacity: 1 }}
                  animate={isInView ? { left: "100%", x: 0, bottom: 0, top: "auto", y: 0, opacity: 1 } : { left: "50%", x: "-50%", top: "50%", y: "-50%", bottom: "auto", opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                  className="absolute text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl text-[#A0A0A0] leading-none flex-shrink-0 text-end z-20"
                  style={{ fontWeight: 50 }}
                >
                  {`}`}
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Middle Section: The idea was simple */}
        <motion.div
          key={isInView ? "middle-in" : "middle-out"}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16 xl:mb-20"
        >
          <p className="text-sm sm:text-base md:text-md lg:text-lg xl:text-xl 2xl:text-2xl text-[#353535] font-normal">
            {simpleIdeaText}
          </p>
          <p className="text-sm sm:text-md md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-bold text-[#F48120] leading-tight px-2 sm:px-0">
            {letTeachersTeachText}
          </p>
        </motion.div>

        {/* Bottom Section: Hence, this ERP was built to */}
        <motion.div
          key={isInView ? "bottom-in" : "bottom-out"}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-6 sm:mb-8 md:mb-12"
        >
          <p className="text-sm sm:text-base md:text-md lg:text-lg xl:text-xl 2xl:text-2xl text-[#353535] font-normal mb-6 sm:mb-8 md:mb-8 lg:mb-12">
            {henceText}
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6 mx-auto ">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={`${isInView ? "benefit-in" : "benefit-out"}-${index}`}
                  initial={{
                    opacity: 0,
                    y: 100,
                    scale: 0.5,
                    rotate: -10,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
                  }}
                  animate={isInView ? {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotate: 0,
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
                  } : {
                    opacity: 0,
                    y: 100,
                    scale: 0.5,
                    rotate: -10,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
                  }}
                  transition={{
                    opacity: {
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      delay: 0.6 + index * 0.12,
                    },
                    y: {
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      delay: 0.6 + index * 0.12,
                    },
                    scale: {
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      delay: 0.6 + index * 0.12,
                    },
                    rotate: {
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                      delay: 0.6 + index * 0.12,
                    },
                    boxShadow: {
                      delay: 0.6 + index * 0.12 + 0.7,
                      duration: 0.8,
                      ease: "easeOut"
                    }
                  }}
                  className={`group relative bg-[#EAEAEA] hover:bg-[#F48120] transition-colors duration-300 m-3 sm:m-0 sm:px-4 sm:py-4 md:px-4 md:py-4 lg:px-6 lg:py-4 xl:px-8 xl:py-6 2xl:px-10 2xl:py-8 flex flex-col items-center text-center h-full ${benefit.highlighted ? "bg-[#F48120]" : ""
                    }`}
                >
                  <div className="flex items-center justify-center h-[3rem] sm:h-[4rem] md:h-[5rem] lg:h-[6rem] w-full flex-shrink-0 ">
                    {typeof benefit.icon === "string" ? (
                      <img
                        color="#353535"
                        src={benefit.icon}
                        alt={benefit.text}
                        className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 transition-colors duration-300 text-[#353535] group-hover:text-white"
                      />
                    ) : (
                      <Icon
                        aria-label={benefit.text}
                      />
                    )}
                  </div>
                  <p
                    className={`text-xs sm:text-sm md:text-base lg:text-md xl:text-xl font-normal transition-colors duration-300 leading-relaxed px-2 sm:px-0 ${benefit.highlighted
                      ? "text-white"
                      : "text-[#353535] group-hover:text-white"
                      }`}
                  >
                    {benefit.text}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
