"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

interface Card {
  title: string
  description: string
  bgColor: string
  textColor: string
}

interface StrapiItem {
  id: number
  header: string
  text: string
}

export default function ErpProblemsSection() {
  const [cards, setCards] = useState<Card[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        const response = await fetch("https://strapi.schoolforschools.ai/api/erp-sec8s")
        const data = await response.json()

        if (data?.data && Array.isArray(data.data)) {
          const sortedData = data.data.sort((a: StrapiItem, b: StrapiItem) => a.id - b.id);

          const newCards = sortedData.map((item: StrapiItem, index: number) => {
            // Determine colors based on index % 3 pattern
            // 0: Black/White, 1: Gray/Black, 2: Orange/White
            let bgColor = "bg-black"
            let textColor = "text-white"

            if (index % 3 === 1) {
              bgColor = "bg-[#EAEAEA]"
              textColor = "text-black"
            } else if (index % 3 === 2) {
              bgColor = "bg-[#F48120]"
              textColor = "text-white"
            }

            return {
              title: item.header,
              description: item.text,
              bgColor,
              textColor
            }
          })

          if (newCards.length > 0) {
            setCards(newCards)
            setCurrentIndex(0)
          }
        }
      } catch (error) {
        console.error("Failed to fetch ErpProblemsSection content:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  // Auto-rotate cards every 5 seconds
  useEffect(() => {
    if (cards.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % cards.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [cards.length])

  // Don't render if loading or no cards
  if (isLoading || cards.length === 0) {
    return (
      <section className="relative w-full overflow-hidden bg-white">
        <div className="relative w-full min-h-[200px] flex items-center justify-center">
          {isLoading ? (
            <div className="text-gray-400">Loading...</div>
          ) : null}
        </div>
      </section>
    )
  }

  const currentCard = cards[currentIndex]

  return (
    <section className="relative w-full overflow-hidden bg-white">
      <div className="relative w-full lg:min-h-[200px] md:min-h-[100px] min-h-[100px] h-full">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ x: "100%", opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className={`${currentCard.bgColor} ${currentCard.textColor} w-full absolute inset-0`}
          >
            <div className="w-full max-w-[1400px] xl:max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-4 py-4 items-center justify-center md:py-0 sm:px-6 md:px-6 lg:px-8 xl:px-12 2xl:px-16 h-full flex flex-col items-center md:py-6 lg:py-12">
              <h3 className="text-[18px] md:text-md lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold leading-tight text-center">
                {currentCard.title}
              </h3>
              <p className="text-[8px] md:text-sm lg:text-md xl:text-lg 2xl:text-xl font-normal leading-relaxed max-w-5xl mx-auto text-center">
                {currentCard.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

