"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

interface Feature {
  number: string
  title: string
  para1: string
  para2: string
}

interface StrapiFeatureItem {
  id: number
  head: string
  Subhead: string
  subtext1: string
  subtext2: string
}

interface FeatureCellProps {
  feature: Feature
  delay: number
}

function FeatureCell({ feature, delay }: FeatureCellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="text-left transition-colors duration-300 group flex flex-col h-full min-w-0 overflow-hidden"
    >
      <div className="flex flex-col flex-1 space-y-4 md:space-y-5 lg:space-y-6 xl:space-y-8 w-full">
        {/* Number */}
        <div className="flex flex-row items-end ">
          <div className="text-[90px] sm:text-[100px] md:text-[110px] lg:text-[130px] xl:text-[180px] 2xl:text-[200px] group-hover:text-[#F48120] font-bold text-gray-300 leading-[0.9] ">
            {feature.number}
          </div>
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-end md:w-3 md:h-3 lg:w-4 lg:h-4 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6 bg-gray-300 group-hover:bg-[#F48120] transition-colors duration-300 flex-shrink-0 xl:mb-[18px] lg:mb-3 md:mb-2 sm:mb-2"></div>
        </div>

        {/* Title */}
        <div className="flex-shrink-0 w-full min-w-0">
          <h3 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold text-gray-800 leading-[1.2]  flex-wrap xl:min-h-[200px] lg:max-h-[160px] md:min-h-[120px]">
            {feature.title}
          </h3>
        </div>

        {/* Paragraphs - Consistent spacing */}
        <div className="space-y-2 w-full  min-w-0 flex-wrap">
          <p className="text-[8px] sm:text-[10px] md:text-[12px] lg:text-[14px] xl:text-[14px] 2xl:text-[16px] text-gray-600 leading-relaxed break-words flex-wrap">
            {feature.para1}
          </p>
          <p className="text-[8px] sm:text-[10px] md:text-[12px] lg:text-[14px] xl:text-[14px] 2xl:text-[16px] text-gray-600 leading-relaxed break-words flex-wrap  ">
            {feature.para2}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function ErpFeaturesSection() {
  const [heading, setHeading] = useState("Key Features & What Problems They Solve")
  const [featuresList, setFeaturesList] = useState<Feature[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        
        // Fetch Heading
        const headingRes = await fetch("https://strapi.schoolforschools.ai/api/erp-sec6-heading")
        const headingData = await headingRes.json()
        if (headingData?.data?.text) {
          setHeading(headingData.data.text)
        }

        // Fetch Features
        const featuresRes = await fetch("https://strapi.schoolforschools.ai/api/erp-sec6s")
        const featuresData = await featuresRes.json()

        if (featuresData?.data && Array.isArray(featuresData.data)) {
          const mappedFeatures = featuresData.data
            .sort((a: StrapiFeatureItem, b: StrapiFeatureItem) => parseInt(a.head) - parseInt(b.head))
            .map((item: StrapiFeatureItem) => ({
              number: item.head,
              title: item.Subhead,
              para1: item.subtext1,
              para2: item.subtext2,
            }))

          if (mappedFeatures.length > 0) {
            setFeaturesList(mappedFeatures)
          }
        }
      } catch (error) {
        console.error("Failed to fetch features content:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  const [visibleCount, setVisibleCount] = useState(4)
  const featuresToShow = featuresList.slice(0, visibleCount)
  const hasMore = visibleCount < featuresList.length

  const handleViewMore = () => {
    setVisibleCount(featuresList.length)
  }

  // Show loading state
  if (isLoading) {
    return (
      <section className="relative w-full bg-gray-100 py-12 md:py-16 lg:py-20 xl:py-24 overflow-hidden">
        <div className="w-full max-w-[1400px] xl:max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-gray-400">Loading...</div>
          </div>
        </div>
      </section>
    )
  }

  // Don't render if no features
  if (featuresList.length === 0) {
    return null
  }

  return (
    <section className="relative w-full bg-gray-100 py-12 md:py-16 lg:py-20 xl:py-24 overflow-hidden">
      <div className="w-full max-w-[1400px] xl:max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="space-y-8 md:space-y-10 lg:space-y-12"
        >
          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-[64px] xl:text-[80px] 2xl:text-7xl font-bold text-[#353535] text-center leading-tight mx-[60px]">
            {heading.includes("&") ? (
              <>
                {heading.split("&")[0]} & <br /> {heading.split("&")[1]}
              </>
            ) : (
              heading
            )}
          </h2>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 md:gap-8 items-start px-4 md:px-6 lg:px-8 xl:px-10 2xl:px-12">
            {featuresToShow.map((feature, index) => (
              <FeatureCell
                key={`${feature.number}-${index}`}
                feature={feature}
                delay={index * 0.1}
              />
            ))}
          </div>

          {/* View More Button */}
          {hasMore && (
            <div className="flex justify-center pt-8 md:pt-10 lg:pt-12">
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleViewMore}
                className="px-8 md:px-10 lg:px-12 py-3 md:py-4 lg:py-5 bg-[#F48120] text-white font-semibold text-base md:text-lg lg:text-xl rounded-lg hover:bg-[#e6731a] transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                View More
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

