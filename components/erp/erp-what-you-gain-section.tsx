"use client"

import { useEffect, useState } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface GainItem {
    title: string
    icon: string
}

interface WhatYouGainData {
    title: string
    backgroundImage: string
    items: GainItem[]
}

export default function ErpWhatYouGainSection() {
    const [data, setData] = useState<WhatYouGainData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchHeroData = async () => {
            try {
                const response = await fetch("/api/what-you-gain")
                const json = await response.json()

                if (json?.data) {
                    setData({
                        title: json.data.title,
                        backgroundImage: ensureHttpsImageUrl(json.data.backgroundImage),
                        items: json.data.items.map((item: any) => ({
                            title: item.title,
                            icon: ensureHttpsImageUrl(item.icon)
                        }))
                    })
                }
            } catch (error) {
                console.error("Failed to fetch What You Gain section data:", error)
            } finally {
                setIsLoading(false)
            }
        }

        fetchHeroData()
    }, [])

    if (isLoading) {
        return (
            <section className="w-full bg-[#231F20] animate-pulse py-32">
                <div className="w-full max-w-[1400px] mx-auto h-[400px] bg-gray-600/30 rounded-lg"></div>
            </section>
        )
    }

    if (!data) return null

    return (
        <section
            className="w-full relative bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: `url('${data.backgroundImage}')`,
                minHeight: '400px', // Flexible height
                paddingBottom: '80px' // Add padding for content
            }}
        >
            <div className="w-full h-full flex flex-col items-center justify-start pt-16 px-4">
                <h2 className="text-white font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-tight mb-12 text-center">
                    {data.title}
                </h2>

                <div className="flex flex-col items-center gap-4 sm:gap-6 w-full max-w-5xl">
                    <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 sm:gap-4 lg:gap-6 w-full">
                        {data.items.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white/20 rounded-xl flex items-center justify-center px-4 sm:px-6 gap-3 shadow-lg hover:bg-[#F48120] hover:scale-105 transition-all duration-300 cursor-default group w-full sm:w-auto h-auto min-h-[50px] sm:min-h-[60px] py-2 sm:py-0 min-w-0 sm:min-w-[220px]"
                            >
                                {item.icon ? (
                                    <img
                                        src={item.icon}
                                        alt={item.title}
                                        className="w-5 h-5 sm:w-6 sm:h-6 object-contain filter brightness-0 invert"
                                    />
                                ) : null}
                                <span className={`text-white font-medium text-base sm:text-lg text-center leading-tight ${item.title.length > 20 ? 'max-w-[250px]' : ''}`}>
                                    {item.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
