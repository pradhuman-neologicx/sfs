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
            <section className="w-full bg-white flex justify-center items-center py-10">
                <div
                    className="w-full min-h-[600px] lg:h-[863px] flex items-center overflow-hidden rounded-[42px] py-12 lg:py-0"
                    style={{ background: 'linear-gradient(180deg, rgba(255, 226, 202, 0.25) 0%, rgba(255, 255, 255, 0.25) 65%)' }}
                >
                    <div className="container mx-auto px-4 lg:px-8 w-full h-full flex justify-center items-center">
                        <div className="animate-pulse space-y-8 w-full">
                            <div className="h-10 bg-gray-300 rounded w-1/3 mx-auto"></div>
                            <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto"></div>
                            <div className="h-64 bg-gray-300 rounded w-full mt-4"></div>
                        </div>
                    </div>
                </div>
            </section>
        )
    }

    const stages = sectionData.stages || []

    return (
        <section className="w-full bg-white flex justify-center items-center py-10">
            <div
                className="w-full min-h-[600px] lg:h-[863px] flex items-center overflow-hidden rounded-[42px] py-12 lg:py-0"
                style={{ background: 'linear-gradient(180deg, rgba(255, 226, 202, 0.25) 0%, rgba(255, 255, 255, 0.25) 65%)' }}
            >
                <div className="container mx-auto px-4 lg:px-8 flex flex-col w-full h-full">

                    {/* Part 1: Header (Centered at the top) */}
                    <div className="w-full flex flex-col items-center mb-0 mt-8 relative z-10">
                        <h2
                            className="font-montserrat font-extrabold text-[48px] leading-[57.6px] tracking-[-1.25px] align-middle capitalize text-center w-full max-w-[734px] text-gray-900"
                            dangerouslySetInnerHTML={{
                                __html: (sectionData.sectionTitle || "").replace(/\b(for|For)\b/gi, '<span class="text-[#F48120]">$1</span>')
                            }}
                        />
                        <p className="font-montserrat font-medium text-[24px] leading-[36px] tracking-normal text-center text-[#000000BF] w-full max-w-[1282px] mt-6">
                            {sectionData.sectionDescription}
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-[898px] lg:h-[419px] gap-8 lg:gap-[64px] mx-auto flex-grow pb-8 -mt-16 lg:-mt-48 relative z-0">
                        {/* Part 1.1: Left Content (Stages) */}
                        <div className="flex flex-col h-full justify-center lg:items-start items-center w-full">

                            {/* Part 1: Stages List */}
                            <div className="flex flex-col w-full max-w-[420px] h-[419px] gap-[24px]">
                                {stages.map((stage, idx) => (
                                    <div key={idx} className="flex flex-row items-center w-full max-w-[399px] h-[115px] gap-[10px] text-left">
                                        {/* Icon GIF */}
                                        <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center">
                                            <div className="relative w-14 h-14 sm:w-16 sm:h-16">
                                                {(stage.icon && stage.icon !== "") ? (
                                                    <Image
                                                        src={stage.icon}
                                                        alt={stage.title || "Icon"}
                                                        fill
                                                        className="object-contain"
                                                        unoptimized
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gray-200 rounded-full"></div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <h3 className="text-xl lg:text-2xl font-bold text-[#D97706]">{stage.title}</h3>
                                            <p className="text-gray-600 leading-relaxed max-w-md text-sm lg:text-base">
                                                {stage.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>

                        {/* Part 2: Right Image */}
                        <div className="relative w-full h-full flex justify-center items-center order-first lg:order-last">
                            <div className="relative w-full max-w-[414px] h-[415px]">
                                {(sectionData.rightImage && sectionData.rightImage !== "") ? (
                                    <Image
                                        src={sectionData.rightImage}
                                        alt={sectionData.sectionTitle || "Labs Designed For The Future Illustration"}
                                        fill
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
