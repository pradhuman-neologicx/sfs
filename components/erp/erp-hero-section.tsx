"use client"

import { motion } from "framer-motion"

export default function ErpHeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden flex items-center justify-center pt-24"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="w-full mx-auto">
        <div className="relative w-full flex justify-center">
          {/* Main Cover Image - Edge to Edge */}
          <img
            src="/images/ERP Cover.png"
            alt="ERP Cover"
            style={{ height: '706.31px' }}
            className="w-full object-cover"
          />

          {/* Centered Overlay Image (Group.svg) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="/images/Group.svg"
              alt="Overlay"
              style={{ width: '295.73px', height: '177.01px' }}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

