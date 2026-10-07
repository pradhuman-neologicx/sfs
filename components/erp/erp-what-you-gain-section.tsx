"use client"

import { useEffect, useState } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"
import Image from "next/image"
import { LeftVector, RightVector } from "@/components/ui/vectors"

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
            className="w-full relative bg-cover bg-center bg-no-repeat py-10 sm:py-14 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 font-montserrat"
            style={{
                backgroundImage: `url('${data.backgroundImage}')`,
            }}
        >
            <div className="w-full h-full flex flex-col items-center justify-center max-w-6xl mx-auto">
                <h2 
                    className="text-white font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-tight lg:leading-[64px] tracking-normal mb-8 sm:mb-10 md:mb-12 text-center capitalize font-montserrat"
                    dangerouslySetInnerHTML={{ __html: data.title.replace(/\b(You)\b/g, '<span class="text-[#F48120]">$1</span>') }}
                />

                <div className="w-full flex justify-center items-center">
                    <div className="flex flex-row flex-wrap justify-center items-center gap-[20px] w-full max-w-[960px]">
                        {data.items.map((item, index) => (
                            <div
                                key={index}
                                className="bg-[#00000040] backdrop-blur-md rounded-[16px] flex items-center justify-center pt-[12px] pr-[21px] pb-[12px] pl-[21px] gap-[15px] w-full sm:w-[292.5px] min-h-[87.75px] sm:h-[87.75px] shadow-[0px_5px_18px_0px_#1810100D] transition-all duration-300 hover:scale-[1.02] cursor-default"
                            >
                                {item.icon ? (
                                    <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
                                        <LeftVector className="absolute left-0 h-[90%] w-auto text-[#F48120] pointer-events-none z-0" />
                                        <Image
                                            src={item.icon}
                                            alt={item.title}
                                            width={24}
                                            height={24}
                                            className="w-6 h-6 object-contain filter brightness-0 invert relative z-10"
                                        />
                                        <RightVector className="absolute right-0 h-[90%] w-auto text-[#F48120] pointer-events-none z-0" />
                                    </div>
                                ) : null}
                                <span className="text-white font-montserrat font-medium text-base sm:text-[18px] leading-tight text-center">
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
