"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Lightbulb, BookOpen, Bot, Users, TrendingUp } from "lucide-react"

import heroFallback from "./hero-fallback.json"
// JSON file is empty by default, so assert the expected shape to avoid `never`
const fallbackData: ApiCard[] = heroFallback as ApiCard[]

// Icons mapping to match the order of API response
const ICONS = [Lightbulb, BookOpen, Bot, Users, TrendingUp]

type ApiCard = {
  cardtitle?: string
  carddescription?: string
  svg_icon?: string | null
}

type ApiResponse = {
  heading?: string
  description?: string
  cards?: ApiCard[]
}

export default function HeroSection() {
  const [features, setFeatures] = useState<{ icon?: any; svg?: string; title: string; description: string }[]>([])
  const [heading, setHeading] = useState("Why SFS")
  const [description, setDescription] = useState("We combine expertise in education with cutting-edge technology to deliver solutions that truly make a difference.")
  
  // Refs for scroll-triggered animations
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  
  // Detect when heading comes into view (once: false so animation triggers every time)
  const headingInView = useInView(headingRef, { once: false, margin: "-100px" })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/whysfs")
        if (!response.ok) throw new Error("API failed")

        const json: ApiResponse = await response.json()

        if (json.heading) setHeading(json.heading)
        if (json.description) setDescription(json.description)

        const mappedFeatures = (json.cards ?? []).map((item: ApiCard, index: number) => ({
          svg: item.svg_icon || undefined,
          icon: ICONS[index % ICONS.length], // fallback icon if svg missing
          title: item.cardtitle || "Feature",
          description: item.carddescription || "",
        }))

        // Swap positions: move 5th to 2nd and 2nd to 5th when available
        if (mappedFeatures.length >= 5) {
          const temp = mappedFeatures[1]
          mappedFeatures[1] = mappedFeatures[4]
          mappedFeatures[4] = temp
        }

        if (mappedFeatures.length === 0) {
          throw new Error("No data found")
        }

        setFeatures(mappedFeatures)
      } catch (error) {
        console.warn("Failed to fetch Why SFS content, using fallback:", error)
        // Use Fallback
        const mappedFeatures = fallbackData.map((item, index) => ({
          icon: ICONS[index % ICONS.length],
          title: item.cardtitle || "Feature",
          description: item.carddescription || "",
        }))

        if (mappedFeatures.length >= 5) {
          const temp = mappedFeatures[1]
          mappedFeatures[1] = mappedFeatures[4]
          mappedFeatures[4] = temp
        }
        setFeatures(mappedFeatures)
      }
    }

    fetchData()
  }, [])


  if (features.length === 0) {
    return (
      <section ref={sectionRef} className="w-full bg-white py-12 md:py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 lg:mb-20">
            <motion.h1
              ref={headingRef}
              initial={{ opacity: 0, y: 30 }}
              animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#353535] mb-6 leading-tight"
            >
              {heading}
            </motion.h1>
            {/* Loading state placeholder */}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} className="w-full bg-white py-12 md:py-20 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <motion.h1
            ref={headingRef}
            initial={{ opacity: 0, y: 30 }}
            animate={headingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#353535] mb-6 leading-tight"
          >
            {heading}
            
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="text-base md:text-lg text-[#353535] max-w-2xl mx-auto leading-relaxed"
          >
            {description}
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 bg-white">
          {features.map((feature, index) => {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.05 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -30,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                className="group bg-[#E8E8E8] hover:bg-[#F48120] p-6 flex flex-col justify-start transition-colors duration-300 min-h-[220px] cursor-pointer rounded-sm shadow-sm hover:shadow-lg"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 flex items-center justify-start">
                    {feature.svg ? (
                      <motion.span
                        aria-hidden
                        dangerouslySetInnerHTML={{ __html: feature.svg }}
                        className="block w-14 h-14 text-[#353535] group-hover:text-white transition-colors duration-300 [&>svg]:w-full [&>svg]:h-full [&>svg]:fill-none [&>svg]:stroke-current [&>svg]:shrink-0 [&>svg]:[stroke-width:1]"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      />
                    ) : (
                      feature.icon && (
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <feature.icon
                            strokeWidth={1}
                            className="w-14 h-14 text-[#353535] group-hover:text-white transition-colors duration-300 shrink-0"
                          />
                        </motion.div>
                      )
                    )}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-4 leading-tight text-[#353535] group-hover:text-white transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#353535]/80 group-hover:text-white/90 transition-colors duration-300">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
