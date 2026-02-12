"use client"

import { motion } from "framer-motion"

export default function ErpHeroSection() {
  return (
    <section 
      className="relative w-full bg-[#EAEAEA] overflow-hidden min-h-[400px] sm:min-h-[550px] md:min-h-[600px] lg:min-h-[650px] xl:min-h-[600px] flex items-center justify-center"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="flex flex-col justify-center items-center text-center gap-40">
          {/* Main Heading with Overlay Block */}
          <div className="relative mb-8 sm:mb-10 md:mb-12 lg:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              {/* Two Line Heading with Overlay Block */}
              <div className="relative inline-block">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#353535] leading-[1.1] tracking-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
                  <span className="block">The Unseen</span>
                  <span className="relative inline-block">
                    Engine of Learning.
                    {/* Dark Gray Overlay Block - covers "Engine of Learning." with angled left edge and notch */}
                    
                  </span>
                </h1>
              </div>
            </motion.div>
          </div>

          {/* Description Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className=" mx-auto space-y-2 sm:space-y-3"
          >
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#353535] leading-relaxed font-normal" style={{ fontFamily: "'Inter', sans-serif" }}>
              Every school runs on motion Classes, messages, reports, reminders, and more.
            </p>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#353535] leading-relaxed font-normal" style={{ fontFamily: "'Inter', sans-serif" }}>
              Our ERP turns that motion into momentum, keeping everything running without missing a beat.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

