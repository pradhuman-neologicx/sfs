"use client"

import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion"
import { useRef, useEffect, useState } from "react"

export default function ErpWhatIsSection() {
  const [headerText, setHeaderText] = useState("What is the ERP Platform?")
  const [tagline, setTagline] = useState("Technology shouldn't complicate school life. It should quietly support it.")
  const [description, setDescription] = useState("ERP stands for Enterprise Resource Planning, and the School For Schools ERP platform is designed to remove friction and allow learning and teaching to move forward effortlessly.")
  const [imageUrl, setImageUrl] = useState("/images/erp_market.png")
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [resHeader, resTagline, resDesc, resImage] = await Promise.all([
          fetch("https://strapi.schoolforschools.ai/api/erp-sec3-header"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec3-text1"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec3-text2"),
          fetch("https://strapi.schoolforschools.ai/api/erp-sec3-image?populate=*")
        ])

        const dataHeader = await resHeader.json()
        const dataTagline = await resTagline.json()
        const dataDesc = await resDesc.json()
        const dataImage = await resImage.json()

        if (dataHeader?.data?.text) setHeaderText(dataHeader.data.text)
        if (dataTagline?.data?.text) setTagline(dataTagline.data.text)
        if (dataDesc?.data?.text) setDescription(dataDesc.data.text)

        // Handle Image
        const imageField = dataImage?.data?.image || dataImage?.data?.Image || dataImage?.data?.img || dataImage?.data?.Img;
        if (imageField?.url) {
          const url = imageField.url.startsWith("http")
            ? imageField.url
            : `https://strapi.schoolforschools.ai${imageField.url}`
          setImageUrl(url)
        }

      } catch (error) {
        console.error("Failed to fetch content:", error)
      }
    }
    fetchContent()
  }, [])

  // Scroll progress tracking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Check if section is in view
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" })

  // Parallax animation for image - moves based on scroll progress
  const imageY = useTransform(scrollYProgress, [0, 1], [150, -150])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])

  // Scroll direction tracking for responsive image movement
  const scrollDirection = useMotionValue(0)
  const springScrollDirection = useSpring(scrollDirection, { stiffness: 100, damping: 30 })
  const combinedY = useMotionValue(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const direction = currentScrollY > lastScrollY.current ? 1 : -1

      if (Math.abs(currentScrollY - lastScrollY.current) > 5) {
        scrollDirection.set(direction * 50)
      } else {
        scrollDirection.set(0)
      }

      lastScrollY.current = currentScrollY
    }

    const unsubscribeY = imageY.on("change", (latest) => {
      combinedY.set(latest + springScrollDirection.get())
    })

    const unsubscribeDir = springScrollDirection.on("change", (latest) => {
      combinedY.set(imageY.get() + latest)
    })

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      unsubscribeY()
      unsubscribeDir()
    }
  }, [imageY, springScrollDirection, combinedY, scrollDirection])

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white sm:py-4 md:py-6 lg:py-12 xl:py-16 overflow-hidden"
    >
      <div className="relative flex flex-row w-full mx-auto px-0 max-h-[200px] sm:min-h-[300px] md:min-h-[400px] lg:min-h-[420px] xl:min-h-[700px] 2xl:min-h-[800px]">
        {/* Left Side: Orange Content Block */}
        <div className="w-[60%] sm:w-[50%] md:w-[50%] lg:w-[55%] xl:w-[60%] bg-[#F48120] flex px-4 sm:p-6 md:p-10 lg:p-12 xl:p-12 2xl:p-20 relative z-0 min-h-[300px] sm:min-h-[450px] md:min-h-[380px] lg:max-h-[400px] xl:min-h-[700px] 2xl:min-h-[800px]">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -80 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full xl:max-w-[600px] lg:max-w-[500px] 2xl:max-w-[750px] 2xl:px-20 py-6 sm:py-4 md:py-8 lg:py-4 pr-10 sm:pr-12 xl:pr-28 lg:pr-9 xl:ml-10 xl:mr-10 2xl:ml-5 2xl:mr-20"
          >
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-[14px] sm:text-[20px] md:text-[25px] lg:text-[48px] xl:text-[60px] 2xl:text-[80px] font-bold text-white leading-tight mb-3 sm:mb-4 md:mb-5 lg:mb-6 xl:mb-8 xl:pr-10 lg:pr-20 md:pr-17"
            >
              {headerText}
            </motion.h2>
            <div className="space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-[5px] sm:text-[10px] md:text-[12px] lg:text-[14px] xl:text-[20px] 2xl:text-[24px] text-white leading-relaxed font-normal"
              >
                {tagline}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-[5px] sm:text-[10px] md:text-[12px] lg:text-[14px] xl:text-[20px] 2xl:text-[24px] text-white leading-relaxed font-normal lg:pr-8"
              >
                {description}
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Image with Parallax and Scroll Direction */}
        <div className="w-[55%] sm:w-[55%] md:w-[55%] lg:w-[55%] xl:w-[55%] 2xl:w-[55%] absolute inset-y-0 right-0 z-10 flex items-center justify-center -ml-4 sm:-ml-6 md:-ml-12 lg:-ml-28 xl:-ml-28 2xl:-ml-40 pr-0">
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: 80, scale: 0.9 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 80, scale: 0.9 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              y: combinedY,
              scale: imageScale,
              boxShadow: '-40px 40px 0px 0px rgba(0, 0, 0, 0.1), -45px 45px 5px 0px rgba(0, 0, 0, 0.3 )'
            }}
            className="relative w-full h-[450px] min-h-[280px] sm:min-h-[320px] md:min-h-[420px] lg:min-h-[480px] xl:min-h-[600px] 2xl:min-h-[700px]"
          >
            <img
              src={imageUrl}
              alt="ERP Platform Visualization"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
