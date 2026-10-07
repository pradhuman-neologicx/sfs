"use client"

import Image from "next/image"
import { useState, useEffect } from "react"

interface Stage {
    title: string
    desc: string
    icon: string
}

interface SectionData {
    sectionTitle: string
    sectionDescription: string
    rightImage: string
    stages: Stage[]
}

export default function LabDesignedSection() {
    const [sectionData, setSectionData] = useState<SectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/labs-designed-for-the-future')
                const json = await res.json()
                if (json?.data) {
                    setSectionData(json.data)
                }
            } catch (error) {
                console.error("Error fetching Labs Designed data:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [])

    if (isLoading || !sectionData) {
        return (
            <section className="w-full bg-white flex justify-center items-center py-6 sm:py-10">
                <div
                    className="w-full min-h-fit rounded-[24px] sm:rounded-[36px] lg:rounded-[42px] py-8 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8"
                    style={{ background: 'linear-gradient(180deg, rgba(255, 226, 202, 0.25) 0%, rgba(255, 255, 255, 0.25) 65%)' }}
                >
                    <div className="container mx-auto flex flex-col w-full h-full">
                        {/* Part 1: Header Skeleton — matches real "w-full flex flex-col items-center mb-6 sm:mb-8 lg:mb-10 relative z-10" */}
                        <div className="w-full flex flex-col items-center mb-6 sm:mb-8 lg:mb-10 relative z-10 animate-pulse">
                            <div className="h-10 sm:h-12 w-3/4 max-w-lg bg-gray-200 rounded mx-auto mb-3 sm:mb-5"></div>
                            <div className="h-5 sm:h-6 w-full max-w-2xl bg-gray-100 rounded mx-auto"></div>
                        </div>

                        <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-[1280px] gap-8 lg:gap-12 xl:gap-16 mx-auto flex-grow relative z-0 pb-2 sm:pb-4 lg:pb-6">
                            {/* Part 1.1: Stages List Skeleton */}
                            <div className="flex flex-col justify-center lg:items-start items-center w-full lg:w-auto">
                                <div className="flex flex-col w-full max-w-[420px] gap-6 sm:gap-8 animate-pulse">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="flex flex-row items-start sm:items-center w-full max-w-[399px] min-h-[80px] gap-3 sm:gap-4 text-left">
                                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-200 flex-shrink-0"></div>
                                            <div className="space-y-2 flex-1">
                                                <div className="h-5 w-32 bg-gray-200 rounded"></div>
                                                <div className="h-4 w-full bg-gray-100 rounded"></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Part 2: Right Image Skeleton (order-first on mobile, order-last on desktop) */}
                            <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[460px] xl:max-w-[500px] aspect-[485/487] flex justify-center items-center order-first lg:order-last animate-pulse">
                                <div className="w-full h-full bg-gray-100 rounded-2xl"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        )
    }

    const stages = sectionData.stages || []

    return (
        <section className="w-full bg-white flex justify-center items-center py-6 sm:py-10">
            <div
                className="w-full min-h-fit rounded-[24px] sm:rounded-[36px] lg:rounded-[42px] py-8 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8"
                style={{ background: 'linear-gradient(180deg, rgba(255, 226, 202, 0.25) 0%, rgba(255, 255, 255, 0.25) 65%)' }}
            >
                <div className="container mx-auto flex flex-col w-full h-full">

                    {/* Part 1: Header (Centered at the top) */}
                    <div className="w-full flex flex-col items-center mb-6 sm:mb-8 lg:mb-10 relative z-10">
                        <h2
                            className="font-montserrat font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-tight lg:leading-[100%] tracking-normal text-center capitalize w-full max-w-none xl:whitespace-nowrap text-gray-900"
                            dangerouslySetInnerHTML={{
                                __html: (sectionData.sectionTitle || "").replace(/\b(for|For)\b/gi, '<span class="text-[#F48120]">$1</span>')
                            }}
                        />
                        <p className="font-montserrat font-medium text-sm sm:text-base md:text-xl lg:text-[24px] leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle text-[#000000BF] w-full max-w-[1282px] mt-3 sm:mt-5">
                            {sectionData.sectionDescription}
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center justify-between w-full max-w-[1280px] gap-8 lg:gap-12 xl:gap-16 mx-auto flex-grow relative z-0 pb-2 sm:pb-4 lg:pb-6">
                        {/* Part 1.1: Left Content (Stages) */}
                        <div className="flex flex-col justify-center lg:items-start items-center w-full lg:w-auto">

                            {/* Part 1: Stages List */}
                            <div className="flex flex-col w-full max-w-[420px] gap-6 sm:gap-8">
                                {stages.map((stage, idx) => (
                                    <div key={idx} className="flex flex-row items-start sm:items-center w-full max-w-[399px] min-h-[80px] gap-3 sm:gap-4 text-left">
                                        {/* Icon GIF */}
                                        <div className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0 flex items-center justify-center">
                                            <div className="relative w-10 h-10 sm:w-14 sm:h-14">
                                                {(stage.icon && stage.icon !== "") ? (
                                                    <Image
                                                        src={stage.icon}
                                                        alt={stage.title || "Icon"}
                                                        fill
                                                        sizes="56px"
                                                        className="object-contain"
                                                        unoptimized
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gray-200 rounded-full"></div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-1 sm:space-y-2">
                                            <h3 className="font-montserrat font-extrabold text-lg sm:text-xl lg:text-2xl text-[#D97706]">{stage.title}</h3>
                                            <p className="font-montserrat font-medium text-gray-600 leading-relaxed max-w-md text-xs sm:text-sm lg:text-base">
                                                {stage.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>

                        {/* Part 2: Right Image */}
                        <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[460px] xl:max-w-[500px] aspect-[485/487] flex justify-center items-center order-first lg:order-last">
                            <div className="relative w-full h-full">
                                {(sectionData.rightImage && sectionData.rightImage !== "") ? (
                                    <Image
                                        src={sectionData.rightImage}
                                        alt={sectionData.sectionTitle || "Labs Designed For The Future Illustration"}
                                        fill
                                        sizes="(max-width: 640px) 340px, (max-width: 1024px) 460px, 500px"
                                        className="object-contain"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-200 rounded-2xl flex items-center justify-center">
                                        <span className="text-gray-400">No Image Provided</span>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
