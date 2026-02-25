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
                    className="w-full max-w-[1280px] min-h-[600px] lg:h-[863px] mx-auto px-4 lg:px-8 flex items-center rounded-[24px] lg:rounded-[42px] overflow-hidden py-12 lg:py-0"
                    style={{ background: 'linear-gradient(180deg, #D9CBBA 0%, #FFFFFF 25%)' }}
                >
                    <div className="w-full h-full flex justify-center items-center">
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
                className="w-full max-w-[1280px] min-h-[600px] lg:h-[863px] mx-auto px-4 lg:px-8 flex items-center rounded-[24px] lg:rounded-[42px] overflow-hidden py-12 lg:py-0"
                style={{ background: 'linear-gradient(180deg, #D9CBBA 0%, #FFFFFF 25%)' }}
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full h-full">

                    {/* Part 1 & 1.1: Left Content */}
                    <div className="flex flex-col space-y-12 h-full justify-center">

                        {/* Part 1: Header */}
                        <div className="space-y-4 lg:space-y-6 text-center lg:text-left">
                            <h2
                                className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight"
                                dangerouslySetInnerHTML={{
                                    __html: (sectionData.sectionTitle || "").replace(/\b(for|For)\b/gi, '<span class="text-[#F48120]">$1</span>')
                                }}
                            />
                            <p className="text-lg lg:text-xl text-gray-600 max-w-lg mx-auto lg:mx-0">
                                {sectionData.sectionDescription}
                            </p>
                        </div>

                        {/* Part 1: Stages List */}
                        <div className="space-y-6 lg:space-y-8">
                            {stages.map((stage, idx) => (
                                <div key={idx} className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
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
                        <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[800px]">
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
        </section>
    )
}
