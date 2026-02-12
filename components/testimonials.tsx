"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface Testimonial {
  id: number | string
  name: string
  title: string
  organization: string
  image: string
  text: string
  rating: number
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [startIndex, setStartIndex] = useState(0)
  const [hoveredCard, setHoveredCard] = useState<number | string | null>(null)
  const itemsPerPage = 3

  // Fetch testimonials from API
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        // Use Next.js API route instead of direct Strapi call
        const res = await fetch("/api/testimonials", {
          headers: { Accept: "application/json" },
        })

        if (!res.ok) throw new Error(`Testimonials API status ${res.status}`)
        const json = await res.json()

        const items = Array.isArray(json?.data) ? json.data : []
        const mapped = items
          .filter((item: any) => {
            // Only include items that have an avatar image
            const attrs = item?.attributes ?? item ?? {}
            const avatarUrl =
              attrs?.avatar?.data?.attributes?.url ||
              attrs?.avatar?.data?.url ||
              attrs?.avatar?.url ||
              attrs?.avatar ||
              ""
            return !!avatarUrl
          })
          .map((item: any, index: number): Testimonial => {
            const attrs = item?.attributes ?? item ?? {}

            // Normalize rating 0-5
            const rawRating = Number(attrs?.rating ?? 0)
            const rating = Number.isFinite(rawRating)
              ? Math.min(5, Math.max(0, Math.round(rawRating)))
              : 0

            // Resolve media URL - handle both nested and direct formats
            const avatarData = attrs?.avatar?.data || attrs?.avatar
            const avatarAttrs = avatarData?.attributes || avatarData || {}
            const avatarUrl = avatarAttrs?.url || attrs?.avatar?.url || ""

            // Ensure HTTPS to prevent Mixed Content errors
            const image = ensureHttpsImageUrl(avatarUrl)

            return {
              id: item?.id ?? attrs?.id ?? index,
              name: attrs?.name ?? "",
              title: attrs?.role ?? "",
              organization: attrs?.company ?? "",
              text: attrs?.quote ?? "",
              rating,
              image,
            }
          })

        setTestimonials(mapped)
        setError(null)
      } catch (err: any) {
        console.error("Failed to load testimonials:", err)
        setTestimonials([])
        setError("Failed to load testimonials")
      } finally {
        setIsLoading(false)
      }
    }

    fetchTestimonials()
  }, [])

  const nextSlide = () => {
    if (testimonials.length === 0) return
    setStartIndex((prev) => (prev + 1) % Math.max(1, testimonials.length))
  }

  const prevSlide = () => {
    if (testimonials.length === 0) return
    setStartIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  // Sliding window over testimonials
  const visibleTestimonials: Testimonial[] = []
  const visibleCount = Math.min(itemsPerPage, testimonials.length)
  for (let i = 0; i < visibleCount; i++) {
    const index = (startIndex + i) % Math.max(1, testimonials.length || 1)
    const item = testimonials[index]
    if (item) visibleTestimonials.push(item)
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="w-full bg-[#EAEAEA] py-16 px-4 md:py-24">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#353535] text-center mb-16">
          Testimonials
        </h2>

        <div className="relative flex items-center justify-center">
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-1 xs:left-2 sm:left-3 md:left-4 lg:left-2 xl:-left-16 top-1/2 -translate-y-1/2 z-10 p-1.5 sm:p-2 md:p-2.5 lg:p-2 xl:p-2.5 rounded-full bg-[#353535] text-white hover:bg-[#F48120] transition-colors shadow-md"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-5 lg:h-5 xl:w-5 xl:h-5" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-1 xs:right-2 sm:right-3 md:right-4 lg:right-2 xl:-right-16 top-1/2 -translate-y-1/2 z-10 p-1.5 sm:p-2 md:p-2.5 lg:p-2 xl:p-2.5 rounded-full bg-[#353535] text-white hover:bg-[#F48120] transition-colors shadow-md"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-5 lg:h-5 xl:w-5 xl:h-5" />
          </button>

          {/* Carousel Viewport */}
          <div className="w-full overflow-visible">
            {isLoading && (
              <div className="text-center py-10 text-[#353535]">Loading testimonials...</div>
            )}
            {!isLoading && testimonials.length === 0 && (
              <div className="text-center py-10 text-[#353535]">
                No testimonials available at the moment.
              </div>
            )}
            <div className="flex justify-center lg:grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {visibleTestimonials.map((testimonial, index) => (
                  <motion.div
                    key={`${testimonial.id}-${startIndex}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className={`h-full w-full max-w-[400px] lg:max-w-none ${index > 0 ? 'hidden lg:block' : ''} ${index > 1 ? 'xl:block hidden lg:hidden' : ''}`}
                  >
                    <motion.div
                      className="h-full cursor-pointer"
                      onMouseEnter={() => setHoveredCard(testimonial.id)}
                      onMouseLeave={() => setHoveredCard(null)}
                      animate={{
                        y: hoveredCard === testimonial.id ? -8 : 0,
                        scale: hoveredCard === testimonial.id ? 1.02 : 1,
                      }}
                      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <motion.div
                        className="w-full h-full min-h-[480px] p-6 md:p-8 flex flex-col items-center justify-center relative overflow-hidden bg-transparent"
                        animate={{
                          borderColor: hoveredCard === testimonial.id ? "#F48120" : "#D1D5DB",
                          boxShadow: hoveredCard === testimonial.id
                            ? "0 20px 40px rgba(0, 0, 0, 0.15)"
                            : "0 0 0 rgba(0, 0, 0, 0)",
                        }}
                        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                        style={{ borderWidth: 1, borderStyle: "solid" }}
                      >

                        {testimonial.image && (
                          <div className="absolute inset-0 z-0">
                            <Image
                              src={testimonial.image}
                              alt={testimonial.name}
                              fill
                              sizes="(max-width: 768px) 100vw, 400px"
                              className="object-cover"
                            />
                          </div>
                        )}

                        <motion.div
                          className="absolute inset-0 z-10"
                          animate={{
                            // Keep image sharp initially; apply a light tint only on hover
                            backgroundColor:
                              hoveredCard === testimonial.id
                                ? "rgba(255,255,255,0.5)"
                                : "rgba(255,255,255,0)",
                          }}
                          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                        />

                        {/* Content Container - Slides up with staggered children */}
                        <motion.div
                          className="w-full flex flex-col items-center text-center mt-auto pointer-events-none relative z-20"
                          initial={false}
                          animate={
                            hoveredCard === testimonial.id
                              ? { opacity: 1, y: 0 }
                              : { opacity: 0, y: 60 }
                          }
                          transition={{
                            duration: 0.5,
                            ease: [0.4, 0, 0.2, 1],
                            delay: hoveredCard === testimonial.id ? 0.1 : 0
                          }}
                        >


                          {/* Text with fade and slide animation */}
                          <motion.p
                            className="font-serif text-[#353535] text-sm leading-relaxed mb-6 text-justify"
                            initial={false}
                            animate={{
                              opacity: hoveredCard === testimonial.id ? 1 : 0,
                              y: hoveredCard === testimonial.id ? 0 : 20,
                            }}
                            transition={{
                              duration: 0.4,
                              ease: [0.4, 0, 0.2, 1],
                              delay: hoveredCard === testimonial.id ? 0.3 : 0
                            }}
                          >
                            {testimonial.text}
                          </motion.p>

                          {/* Divider with width animation */}
                          <motion.div
                            className="w-full h-px bg-gray-300 mb-6 mt-auto"
                            initial={false}
                            animate={{
                              opacity: hoveredCard === testimonial.id ? 1 : 0,
                              scaleX: hoveredCard === testimonial.id ? 1 : 0,
                            }}
                            transition={{
                              duration: 0.4,
                              ease: [0.4, 0, 0.2, 1],
                              delay: hoveredCard === testimonial.id ? 0.35 : 0
                            }}
                            style={{ transformOrigin: "center" }}
                          />

                          <div className="w-full flex flex-row items-center text-center mt-auto pointer-events-none relative z-20">
                            {/* Author Info with slide up */}
                            <motion.div
                              className="w-full text-left"
                              initial={false}
                              animate={{
                                opacity: hoveredCard === testimonial.id ? 1 : 0,
                                y: hoveredCard === testimonial.id ? 0 : 20,
                              }}
                              transition={{
                                duration: 0.4,
                                ease: [0.4, 0, 0.2, 1],
                                delay: hoveredCard === testimonial.id ? 0.4 : 0
                              }}
                            >
                              <h4 className="font-bold text-[#353535] text-lg mb-1">
                                {testimonial.name}
                              </h4>
                              <div className="text-[#555] text-sm">
                                <p>{testimonial.title}</p>
                                <p>{testimonial.organization}</p>
                              </div>
                            </motion.div>

                            {/* Star Rating with staggered animation */}
                            <motion.div
                              className="flex gap-1 mb-6 mt-4"
                              initial={false}
                              animate={{
                                opacity: hoveredCard === testimonial.id ? 1 : 0,
                                y: hoveredCard === testimonial.id ? 0 : 20,
                              }}
                              transition={{
                                duration: 0.4,
                                ease: [0.4, 0, 0.2, 1],
                                delay: hoveredCard === testimonial.id ? 0.2 : 0
                              }}
                            >
                              {Array.from({ length: 5 }).map((_, i) => {
                                const isFilled = i < testimonial.rating
                                return (
                                  <motion.div
                                    key={i}
                                    initial={false}
                                    animate={{
                                      scale: hoveredCard === testimonial.id ? 1 : 0.8,
                                      opacity: hoveredCard === testimonial.id ? 1 : 0,
                                    }}
                                    transition={{
                                      duration: 0.3,
                                      delay: hoveredCard === testimonial.id ? 0.25 + i * 0.05 : 0,
                                      ease: [0.4, 0, 0.2, 1]
                                    }}
                                  >
                                    <Star
                                      size={18}
                                      className={
                                        isFilled
                                          ? "fill-[#F48120] text-[#F48120]"
                                          : "fill-transparent text-[#D1D5DB]"
                                      }
                                      strokeWidth={1.5}
                                    />
                                  </motion.div>
                                )
                              })}
                            </motion.div>
                          </div>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
