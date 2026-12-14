"use client";

import { AnimatePresence, motion, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { getStrapiMediaUrl } from "@/lib/strapi";

const MotionImage = motion(Image);

interface DeviceImage {
  id: string;
  desktop: string;
  mobile: string | string[];
  fullImage?: string;
}

interface DeviceMockupComponentProps {
  device: DeviceImage
  index: number
  totalDevices: number
  scrollProgress: MotionValue<number>
  isLastTwoVisible: boolean
  isScrolledToBottom: boolean
  isActive: boolean
  onNextItem?: () => void // Function to cycle to next sidebar item (mobile only)
}

export function DeviceMockupComponent({
  device,
  index,
  totalDevices,
  scrollProgress,
  isLastTwoVisible,
  isScrolledToBottom,
  isActive,
  onNextItem,
}: DeviceMockupComponentProps) {
  // Calculate opacity: partially visible devices get 20% opacity (unless at bottom or active)
  const targetOpacity = isScrolledToBottom ? 1 : (isActive ? 1 : (isLastTwoVisible ? 0.2 : 1))

  // Handle multiple mobile images with auto-scroll
  const mobileImages = Array.isArray(device.mobile) ? device.mobile : [device.mobile]
  const [currentMobileImageIndex, setCurrentMobileImageIndex] = useState(0)
  const mobileScrollIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Auto-scroll through mobile images if there are multiple
  useEffect(() => {
    if (mobileImages.length > 1 && isActive) {
      // Clear any existing interval
      if (mobileScrollIntervalRef.current) {
        clearInterval(mobileScrollIntervalRef.current)
      }

      // Set up auto-scroll interval (change image every 3 seconds)
      mobileScrollIntervalRef.current = setInterval(() => {
        setCurrentMobileImageIndex((prevIndex) => (prevIndex + 1) % mobileImages.length)
      }, 3000)

      // Reset to first image after the effect has committed
      const resetFrame = requestAnimationFrame(() => {
        setCurrentMobileImageIndex(0)
      })

      return () => {
        cancelAnimationFrame(resetFrame)
        if (mobileScrollIntervalRef.current) {
          clearInterval(mobileScrollIntervalRef.current)
          mobileScrollIntervalRef.current = null
        }
      }
    } else {
      // Reset to first image after the effect has committed
      const resetFrame = requestAnimationFrame(() => {
        setCurrentMobileImageIndex(0)
      })
      if (mobileScrollIntervalRef.current) {
        clearInterval(mobileScrollIntervalRef.current)
        mobileScrollIntervalRef.current = null
      }

      return () => cancelAnimationFrame(resetFrame)
    }
  }, [mobileImages.length, isActive])

  const currentMobileImage = mobileImages[currentMobileImageIndex]

  if (device.fullImage) {
    return (
      <div className="flex justify-center items-center w-full mt-3">
        <motion.div
          className="flex justify-center items-center flex-shrink-0 w-full max-w-[900px]"
          animate={{ opacity: targetOpacity }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <Image
            src={device.fullImage}
            width={900}
            height={600}
            sizes="(max-width: 900px) 100vw, 900px"
            alt={`ERP View ${index + 1}`}
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex flex-row gap-2 xs:gap-3 sm:gap-4 md:gap-5 lg:gap-4 xl:gap-6 2xl:gap-8 mt-2 sm:mt-3 lg:mt-0 items-center lg:items-end xl:items-center justify-center w-full max-w-full overflow-hidden">
      {/* Desktop/Tablet Mockup - Using SVG Frame */}
      <motion.div
        className="flex justify-center lg:items-end xl:items-center flex-shrink-0 w-full lg:w-full xl:w-full h-[150px] xs:h-[190px] sm:h-[250px] md:h-[330px] lg:h-[430px] xl:h-[530px] 2xl:h-[620px] max-w-[160px] xs:max-w-[210px] sm:max-w-[290px] md:max-w-[410px] lg:max-w-[510px] xl:max-w-[650px] 2xl:max-w-[760px]"
        animate={{
          opacity: targetOpacity, // Apply opacity animation on all screen sizes
        }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
      >
        <div className="relative w-full h-full min-w-0 flex flex-col lg:justify-end xl:justify-start">
          {/* SVG Frame Container */}
          <div className="relative w-full " style={{ aspectRatio: '346/275', minWidth: 0, minHeight: 0 }}>
            {/* SVG Frame Background */}
            <Image
              src="/images/desktop-frame.svg" alt="Desktop Frame" fill sizes="(max-width: 1024px) 100vw, 70vw"
              className="w-full h-full object-contain"
              style={{ minWidth: 0, minHeight: 0 }}
            />

            {/* Desktop image positioned inside the frame's screen area */}
            {/* Screen area: x: 10.043, y: 21.3994, width: 325.475, height: 243.314 (from SVG) */}
            <div
              className="absolute bg-gray-100 flex items-center justify-center overflow-hidden rounded-sm"
              style={{
                left: '3.2%',
                top: '7.9%',
                width: '93.6%',
                height: '88%',
                minWidth: 0,
                minHeight: 0,
              }}
            >
              <Image
                src={device.desktop}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                alt={`ERP Desktop View ${index + 1}`}
                className="w-full h-full"
                style={{
                  objectFit: 'contain',
                  maxWidth: '100%',
                  maxHeight: '100%',
                }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mobile Mockup Container with Chevron - Wrapped for mobile layout */}
      <div className="flex-shrink-0 flex flex-row lg:flex-col items-center lg:items-end xl:items-center gap-0 lg:gap-0">
        <motion.div
          className="w-14 xs:w-18 sm:w-24 md:w-32 lg:w-36 xl:w-48 2xl:w-56 flex justify-center lg:items-end xl:items-center h-[150px] xs:h-[190px] sm:h-[250px] md:h-[330px] lg:h-[350px] xl:h-[440px] 2xl:h-[510px] max-w-[75px] xs:max-w-[100px] sm:max-w-[140px] md:max-w-[180px] lg:max-w-[200px] xl:max-w-[250px] 2xl:max-w-[290px]"
          animate={{
            opacity: targetOpacity,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
        >
          <div className="relative w-full min-w-0 flex flex-col lg:justify-end xl:justify-start lg:mt-0 xl:mt-4">
            {/* SVG Frame Container */}
            <div className="relative w-full " style={{ aspectRatio: '132/245', minWidth: 0, minHeight: 0 }}>
              {/* SVG Frame Background */}
              <img
                src="/images/mobile-frame.svg"
                alt="Mobile Frame"
                className="w-full h-full object-contain"
                style={{ minWidth: 0, minHeight: 0 }}
              />

              {/* Mobile image positioned inside the frame's screen area */}
              {/* Screen area: x: 6.718, y: 6.717, width: 118.148, height: 252.464 (from SVG) */}
              {/* Calculated: left=5.09%, top=2.53%, width=89.51%, height=94.91% */}
              <div
                className="absolute bg-gray-100 flex items-center justify-center overflow-hidden rounded-sm"
                style={{
                  left: '9.09%',
                  top: '2.9%',
                  width: '81.5%',
                  height: '94.5%',
                  minWidth: 0,
                  minHeight: 0,
                }}
              >
                {mobileImages.length > 1 ? (
                  // Multiple images with auto-scroll - use AnimatePresence for smooth transitions
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentMobileImageIndex}
                      src={currentMobileImage}
                      alt={`ERP Mobile View ${index + 1} - Image ${currentMobileImageIndex + 1}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      style={{
                        objectFit: 'contain',
                        maxWidth: '100%',
                        maxHeight: '100%',
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                      }}
                    />
                  </AnimatePresence>
                ) : (
                  // Single image - no animation needed
                  <Image
                    src={currentMobileImage}
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    alt={`ERP Mobile View ${index + 1}`}
                    style={{
                      objectFit: 'contain',
                      maxWidth: '100%',
                      maxHeight: '100%',
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

