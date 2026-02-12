"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function ErpWhoSection() {
  const [heading, setHeading] = useState("Who it's for")
  const [description, setDescription] = useState("This ERP is designed for everyone who keeps a school running:")
  const [footerText, setFooterText] = useState("Everyone works on the same system. Everyone sees the same information. Nothing gets lost in between.")
  const [stakeholders, setStakeholders] = useState([
    "School administrators & management",
    "Teachers",
    "Students",
    "Office teams",
    "Accounts & finance",
    "Transport department",
    "Parents",
    "Library, store, estate & visitor management teams",
  ])

  // Desktop grid layout: [colSpan, stakeholderIndex]
  // Row 1: 2,1,1 | Row 2: 1,1,2 | Row 3: 1,3
  const desktopGridLayout = [
    [2, 0], [1, 1], [1, 2], // Row 1: 2,1,1
    [1, 3], [1, 4], [2, 5], // Row 2: 1,1,2
    [1, 6], [3, 7],         // Row 3: 1,3
  ]

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://strapi.schoolforschools.ai/api/erp-sec5s")
        const data = await response.json()

        if (data?.data && data.data.length > 0) {
          const item = data.data[0]

          if (item.Heading) setHeading(item.Heading)
          if (item.text1) setDescription(item.text1)
          if (item.text10) setFooterText(item.text10)

          const newStakeholders = [
            item.text2, item.text3, item.text4, item.text5,
            item.text6, item.text7, item.text8, item.text9
          ].filter(Boolean) // Filter out any undefines if fields are missing

          if (newStakeholders.length > 0) {
            setStakeholders(newStakeholders)
          }
        }
      } catch (error) {
        console.error("Failed to fetch ErpWhoSection content:", error)
      }
    }
    fetchData()
  }, [])

  return (
    <section className="relative w-full bg-[#353535] py-6 sm:py-7 md:py-7 lg:py-10 xl:py-12 2xl:py-14 overflow-hidden">
      <div className="w-full max-w-[1400px] xl:max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-20 2xl:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white leading-tight">
            {heading}
          </h2>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white font-normal leading-relaxed px-2 sm:px-0">
            {description}
          </p>

          <div className="w-full mt-6 sm:mt-8 md:mt-10 lg:mt-12">
            {/* Mobile: 3-column grid layout (3 rows: 3-3-2) */}
            <div className="lg:hidden">
              <div className="grid grid-cols-3 min-w-0 border-b-2 border-white/20">
                {stakeholders.map((stakeholder, index) => {
                  // Calculate row and column position (3 columns, 3 rows)
                  const row = Math.floor(index / 3)
                  const col = index % 3
                  const isLastRow = row === 2 // 3 rows (0-2), last row is row 2
                  const isLastCol = col === 2
                  const isLastItem = index === stakeholders.length - 1

                  // Add dividers: right border except for last column or last item, bottom border except for last row
                  const showRightDivider = !isLastCol && !isLastItem
                  const showBottomDivider = !isLastRow

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`relative overflow-hidden min-w-0 ${showBottomDivider ? 'border-b-2 border-white/20' : ''
                        } ${isLastItem ? 'col-span-2' : ''
                        }`}
                      style={{ minWidth: 0 }}
                    >
                      {/* Column divider with vertical padding to not touch row lines */}
                      {showRightDivider && (
                        <div
                          className="absolute right-0 w-px bg-white/20 top-3 bottom-3 sm:top-4 sm:bottom-4 z-10"
                        />
                      )}
                      <div className="w-full h-full text-center py-3 sm:py-4 px-2 sm:px-3 transition-colors duration-300 cursor-pointer group flex items-center justify-center">
                        <span
                          className="text-xs sm:text-sm font-bold leading-relaxed transition-colors duration-300 text-white group-hover:text-[#F48120] break-words"
                          style={{
                            wordBreak: 'break-word',
                            overflowWrap: 'break-word',
                            overflow: 'hidden',
                            minWidth: 0,
                            maxWidth: '100%',
                          }}
                        >
                          {stakeholder}
                        </span>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Desktop: Custom grid layout with colSpan */}
            <div className="hidden lg:grid lg:grid-cols-4 w-full border-b-3 border-white/20">
              {desktopGridLayout.map(([colSpan, idx], index) => {
                const colSpanClass = colSpan === 2 ? 'lg:col-span-2' : colSpan === 3 ? 'lg:col-span-3' : 'lg:col-span-1'
                const isFirstRow = index < 3
                const isLastRow = index >= 6
                const isLastInRow = index === 2 || index === 5 || index === 7
                const shouldShowDivider = idx !== 2 // no vertical line on Students

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`relative px-6 py-5 text-center transition-colors duration-300 cursor-pointer group ${colSpanClass} flex items-center justify-center ${isFirstRow ? 'border-t-3 border-white/20' : ''
                      } ${!isLastRow ? 'border-b-3 border-white/20' : ''
                      } ${shouldShowDivider && !isLastInRow
                        ? 'after:absolute after:top-2 after:bottom-2 after:right-0 after:w-[3px] after:bg-white/25 after:rounded-full'
                        : ''
                      }`}
                  >
                    <span className="text-xl xl:text-2xl 2xl:text-3xl font-bold leading-relaxed transition-colors duration-300 text-white group-hover:text-[#F48120]">
                      {stakeholders[idx]}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-[8px] sm:text-[10px] md:text-[12px] lg:text-[14px] xl:text-[16px] 2xl:text-[18px] text-white font-normal leading-relaxed xl:mt-[43px] lg:mt-[35px] md:mt-[28px] sm:mt-[20px] mt-[20px] px-2 sm:px-0 md:mt-4 lg:my-0">
              {footerText}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
