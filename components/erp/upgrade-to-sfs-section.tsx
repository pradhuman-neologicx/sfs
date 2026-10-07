"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface UpgradeSectionData {
    title: string
    description: string
    section_image: string
}

export default function UpgradeToSfsSection() {
    const [data, setData] = useState<UpgradeSectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("/api/upgrade-sfs-erp-section")
                const json = await response.json()
                if (json?.data) {
                    setData({
                        title: json.data.title,
                        description: json.data.description,
                        section_image: ensureHttpsImageUrl(json.data.section_image)
                    })
                }
            } catch (error) {
                console.error("Failed to fetch Upgrade SFS ERP data:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [])

    if (isLoading) {
        return (
            <section className="w-full bg-[#F48120] animate-pulse py-32">
                <div className="w-full max-w-[1400px] mx-auto h-[400px] bg-orange-400/50 rounded-lg"></div>
            </section>
        )
    }

    if (!data) return null

    return (
        <section
            className="w-full bg-[#F48120] flex flex-col items-center justify-start pt-10 sm:pt-16 md:pt-24 pb-20 sm:pb-32 md:pb-44 lg:pb-56 relative mb-8 xs:mb-12 sm:mb-24 md:mb-40 lg:mb-56 font-montserrat"
        >
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20 pb-8 sm:pb-16">
                <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-extrabold leading-tight lg:leading-[64px] tracking-normal text-center capitalize font-montserrat mb-4 sm:mb-6 md:mb-8">
                    {data.title}
                </h2>
                <p className="text-white text-base sm:text-lg md:text-xl lg:text-[24px] font-medium leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle font-montserrat max-w-5xl mx-auto mb-8 sm:mb-12 md:mb-16">
                    {data.description}
                </p>

                <div className="absolute left-0 right-0 w-full flex justify-center top-[90%] sm:top-[95%] lg:top-[98%] z-10">
                    <div className="relative w-[90%] sm:w-[85%] md:w-full max-w-[1280px]">
                        {data.section_image ? (
                            <Image
                                src={data.section_image}
                                alt={data.title}
                                width={1280}
                                height={720}
                                sizes="(max-width: 1280px) 90vw, 1280px"
                                className="w-full h-auto drop-shadow-2xl relative z-10"
                            />
                        ) : null}
                    </div>
                </div>
            </div>
        </section>
    )
}
