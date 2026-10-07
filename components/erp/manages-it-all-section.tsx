"use client"

import Image from "next/image"
import ManageCard from "./manage-card"
import { List } from "lucide-react"
import { useEffect, useState } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface CardData {
    id: number
    title: string
    features: string[]
}

interface ManagesItAllData {
    title: string
    description: string
    image: string
    cards: CardData[]
}

export default function ManagesItAllSection() {
    const [data, setData] = useState<ManagesItAllData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchHeroData = async () => {
            try {
                const response = await fetch("/api/manages-it-all")
                const json = await response.json()

                if (json?.data) {
                    setData({
                        title: json.data.title,
                        description: json.data.description,
                        image: ensureHttpsImageUrl(json.data.image),
                        cards: json.data.cards
                    })
                }
            } catch (error) {
                console.error("Failed to fetch Manages It All section data:", error)
            } finally {
                setIsLoading(false)
            }
        }

        fetchHeroData()
    }, [])

    if (isLoading) {
        return (
            <section className="w-full bg-white flex flex-col items-center justify-start pt-16 md:pt-20 pb-16 md:pb-20 animate-pulse">
                <div className="w-full max-w-[1400px] mx-auto px-4 h-[500px] bg-gray-100 rounded-2xl"></div>
            </section>
        )
    }

    if (!data) return null

    // Separate the cards: first two go in the grid, the third (or last) is the wide bottom card
    const gridCards = data.cards.slice(0, 2)
    const wideCard = data.cards[2] || (data.cards.length > 2 ? data.cards[data.cards.length - 1] : null)

    return (
        <section
            className="w-full bg-white flex flex-col items-center justify-start pt-16 md:pt-20 mt-10 sm:mt-16 md:mt-24 lg:mt-32 pb-16 md:pb-20"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Part 1: Title and Description */}
                <div className="text-left mb-16">
                    <h2 className="text-[#353535] font-semibold text-4xl md:text-5xl lg:text-[52px] leading-tight mb-6">
                        {data.title}
                    </h2>
                    <p className="text-[#353535] text-base md:text-lg lg:text-xl leading-relaxed max-w-4xl">
                        {data.description}
                    </p>
                </div>

                {/* Part 2: Image and Cards Section */}
                <div className="w-full flex flex-col lg:flex-row gap-4 xl:gap-8 items-center lg:items-start">
                    {/* Left Side Image */}
                    <div className="w-full lg:w-1/2 flex-shrink-0 flex justify-center lg:justify-start">
                        <Image
                            src={data.image || "/images/Manage it All.svg"}
                            alt={data.title}
                            width={628}
                            height={541}
                            className="w-full h-auto rounded-3xl"
                            style={{ maxWidth: '628px', maxHeight: '541px' }}
                        />
                    </div>

                    {/* Right Side - Cards */}
                    <div className="flex-1 flex flex-col gap-6">
                        {/* Top Row - Two Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {gridCards.map((card, index) => {
                                const isCoordination = card.title.toLowerCase().includes('coordination')
                                return (
                                    <ManageCard
                                        key={card.id}
                                        icon={isCoordination ? (
                                            <Image src="/images/Group_light.svg" alt={card.title} width={64} height={64} className="w-16 h-16" />
                                        ) : (
                                            <List className="w-16 h-16 text-[#F48120]" />
                                        )}
                                        title={card.title}
                                        items={card.features}
                                        backgroundColor={isCoordination ? "#F5F0E8" : undefined}
                                    />
                                )
                            })}
                        </div>

                        {/* Bottom Row - Wide Card */}
                        {wideCard && (
                            <div
                                className="bg-[#E8F0FF] p-4 lg:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:gap-6 w-full lg:w-full xl:max-w-[628px] rounded-[24px]"
                            >
                                {/* Icon Container */}
                                <div className="bg-white rounded-full flex items-center justify-center flex-shrink-0 w-[72px] h-[72px] lg:w-[92px] lg:h-[92px]">
                                    <Image src="/images/Teach.svg" alt={wideCard.title} width={64} height={64} className="w-[40px] h-[40px] lg:w-16 lg:h-16" />
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <h3 className="text-[#353535] font-semibold text-xl mb-3">
                                        {wideCard.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {wideCard.features.map((feature, fIdx) => (
                                            <span key={fIdx} className="px-3 py-1.5 rounded text-sm bg-white text-[#353535] cursor-pointer transition-colors duration-300 hover:bg-[#F48120] hover:text-white">
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
