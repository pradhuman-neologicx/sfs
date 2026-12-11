"use client"

import { motion } from "framer-motion"

const PRIMARY_STATS = [
  { value: "12,500+", label: "Students" },
  { value: "25,000+", label: "Parents" },
  { value: "750+", label: "Educators" },
  { value: "220+", label: "Administrators" },
]

const LEADERSHIP_STATS = [
  { value: "3", label: "Principals" },
  { value: "3", label: "Schools" },
  { value: "3", label: "School leaders" },
]

export default function ErpAdoptionStatsSection() {
  return (
    <section className="w-full bg-white font-montserrat pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[1100px] mx-auto text-center"
      >
        {/* Row 1: 4 primary metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 pb-8 sm:pb-10 border-b border-gray-200/80">
          {PRIMARY_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#F48120] tracking-tight">
                {stat.value}
              </span>
              <span className="mt-1 text-sm sm:text-base md:text-lg font-semibold text-[#353535]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2: 3 leadership / school metrics */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 md:gap-20 pt-8 sm:pt-10">
          {LEADERSHIP_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#F48120] tracking-tight">
                {stat.value}
              </span>
              <span className="mt-1 text-sm sm:text-base md:text-lg font-semibold text-[#353535]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Closing line */}
        <p className="mt-8 sm:mt-10 text-base sm:text-lg md:text-xl font-semibold text-[#353535]">
          Are already using <span className="text-[#F48120] font-bold">SchoolsOS.</span>
        </p>
      </motion.div>
    </section>
  )
}
