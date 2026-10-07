"use client"

import Image from "next/image"
import { useState, useEffect } from "react"

interface HereCard {
    id: string | number
    name: string
    designation: string
    description: string
    profile_image: string
    social_icons: string[]
}

interface SectionData {
    sectionTitle: string
    sectionDescription: string
    cards: HereCard[]
}

export default function TeamShowcaseSection() {
    const [sectionData, setSectionData] = useState<SectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/here-for-you')
                const json = await res.json()
                if (json?.data) {
                    setSectionData(json.data)
                }
            } catch (error) {
                console.error("Error fetching Here For You data:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [])

    if (isLoading || !sectionData) {
        return (
            <section className="w-full bg-white py-16 lg:py-24 font-montserrat">
                {/* Heading Skeleton */}
                <div className="container mx-auto px-4 lg:px-8 mb-16 lg:mb-32">
                    <div className="text-center animate-pulse">
                        <div className="h-12 w-64 bg-gray-200 mx-auto rounded mb-4 lg:mb-6"></div>
                        <div className="h-6 w-96 max-w-full bg-gray-100 mx-auto rounded"></div>
                    </div>
                </div>

                {/* Background Boxes + Card Overlay Container */}
                <div className="relative w-full mb-16 lg:mb-32">
                    {/* Background Boxes - EXACT same as real layout to avoid layout shift */}
                    <div className="absolute top-[103px] lg:top-[151px] left-0 w-full z-0 pointer-events-none block">
                        <div className="h-[117px] w-full bg-[#F48120]"></div>
                        <div className="h-[275px] w-full" style={{ background: 'linear-gradient(180deg, rgba(217, 203, 186, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%)' }}></div>
                    </div>

                    {/* Testimonial Profile Cards Skeleton */}
                    <div 
                        className="relative z-10 w-full max-w-[1280px] mx-auto flex flex-nowrap gap-0 sm:gap-8 lg:gap-10 xl:gap-12 overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory scrollbar-hide no-scrollbar pb-10 lg:pb-0 px-0 sm:px-6 lg:px-8 justify-start lg:justify-center"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        <div className="flex-shrink-0 w-full min-w-full sm:w-[340px] sm:min-w-0 md:w-[350px] lg:w-[calc((100%-80px)/3)] xl:w-[410.67px] h-auto min-h-[557px] bg-transparent relative flex flex-col items-center snap-center pt-8 animate-pulse">
                            {/* Image Placeholder */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                                <div className="relative w-[240px] h-[220px] lg:w-[287.5px] lg:h-[268px] bg-gray-200 rounded-full"></div>
                            </div>

                            {/* Content Placeholder */}
                            <div className="mt-[200px] lg:mt-[220px] w-full max-w-[347.3px] min-h-[233px] text-center flex flex-col items-center justify-start gap-[16px] bg-transparent pt-12 lg:pt-[45px] px-2 sm:px-0">
                                <div className="flex flex-col items-center gap-2 w-full">
                                    <div className="h-6 w-40 bg-gray-200 rounded mx-auto"></div>
                                    <div className="h-4 w-28 bg-gray-100 rounded mx-auto"></div>
                                </div>
                                <div className="h-16 w-full max-w-[280px] bg-gray-100 rounded mx-auto"></div>
                            </div>
                        </div>

                        {/* Additional card skeletons for larger screens */}
                        <div className="flex-shrink-0 w-[340px] md:w-[350px] lg:w-[calc((100%-80px)/3)] xl:w-[410.67px] h-auto min-h-[557px] bg-transparent relative flex flex-col items-center pt-8 animate-pulse hidden sm:flex">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                                <div className="relative w-[240px] h-[220px] lg:w-[287.5px] lg:h-[268px] bg-gray-200 rounded-full"></div>
                            </div>
                            <div className="mt-[200px] lg:mt-[220px] w-full max-w-[347.3px] min-h-[233px] text-center flex flex-col items-center justify-start gap-[16px] bg-transparent pt-12 lg:pt-[45px] px-2 sm:px-0">
                                <div className="flex flex-col items-center gap-2 w-full">
                                    <div className="h-6 w-40 bg-gray-200 rounded mx-auto"></div>
                                    <div className="h-4 w-28 bg-gray-100 rounded mx-auto"></div>
                                </div>
                                <div className="h-16 w-full max-w-[280px] bg-gray-100 rounded mx-auto"></div>
                            </div>
                        </div>

                        <div className="flex-shrink-0 w-[340px] md:w-[350px] lg:w-[calc((100%-80px)/3)] xl:w-[410.67px] h-auto min-h-[557px] bg-transparent relative flex flex-col items-center pt-8 animate-pulse hidden lg:flex">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                                <div className="relative w-[240px] h-[220px] lg:w-[287.5px] lg:h-[268px] bg-gray-200 rounded-full"></div>
                            </div>
                            <div className="mt-[200px] lg:mt-[220px] w-full max-w-[347.3px] min-h-[233px] text-center flex flex-col items-center justify-start gap-[16px] bg-transparent pt-12 lg:pt-[45px] px-2 sm:px-0">
                                <div className="flex flex-col items-center gap-2 w-full">
                                    <div className="h-6 w-40 bg-gray-200 rounded mx-auto"></div>
                                    <div className="h-4 w-28 bg-gray-100 rounded mx-auto"></div>
                                </div>
                                <div className="h-16 w-full max-w-[280px] bg-gray-100 rounded mx-auto"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        )
    }

    const cards = sectionData.cards || []

    return (
        <section className="w-full bg-white py-16 lg:py-24 font-montserrat">
            {/* Heading */}
            <div className="container mx-auto px-4 lg:px-8 mb-16 lg:mb-32">
                <div className="text-center">
                    <h2
                        className="font-montserrat font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-tight lg:leading-[100%] tracking-normal text-center capitalize text-[#333535] mb-4 lg:mb-6 mx-auto"
                        dangerouslySetInnerHTML={{
                            __html: (sectionData.sectionTitle || "").replace(/\b(for|For)\b/gi, '<span class="text-[#F48120]">$1</span>')
                        }}
                    />
                    {sectionData.sectionDescription && (
                        <p className="font-montserrat font-medium text-sm sm:text-base md:text-xl lg:text-[24px] leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle text-[#333535] w-full max-w-[794px] mx-auto">
                            {sectionData.sectionDescription}
                        </p>
                    )}
                </div>
            </div>

            {/* Background Boxes + Card Overlay Container */}
            <div className="relative w-full mb-16 lg:mb-32">
                {/* Background Boxes - Spanning Full Screen Width on all Viewports */}
                <div className="absolute top-[103px] lg:top-[151px] left-0 w-full z-0 pointer-events-none block">
                    <div className="h-[117px] w-full bg-[#F48120]"></div>
                    <div className="h-[275px] w-full" style={{ background: 'linear-gradient(180deg, rgba(217, 203, 186, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%)' }}></div>
                </div>

                {/* Testimonial Profile Cards - Full width on Mobile for 1-at-a-time slide view */}
                <div 
                    className="relative z-10 w-full max-w-[1280px] mx-auto flex flex-nowrap gap-0 sm:gap-8 lg:gap-10 xl:gap-12 overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory scrollbar-hide no-scrollbar pb-10 lg:pb-0 px-0 sm:px-6 lg:px-8 justify-start lg:justify-center"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {cards.map((member) => (
                        <div
                            key={member.id}
                            className="flex-shrink-0 w-full min-w-full sm:w-[340px] sm:min-w-0 md:w-[350px] lg:w-[calc((100%-80px)/3)] xl:w-[410.67px] h-auto min-h-[557px] bg-transparent relative flex flex-col items-center snap-center pt-8"
                        >
                            {/* Image - Top Center with Offsets */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                                <div className="relative w-[240px] h-[220px] lg:w-[287.5px] lg:h-[268px]">
                                    {(member.profile_image && member.profile_image !== "") ? (
                                        <Image
                                            src={member.profile_image}
                                            alt={member.name || "Team Member"}
                                            fill
                                            sizes="(max-width: 640px) 240px, 288px"
                                            className="object-contain"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-gray-400">No Image</div>
                                    )}
                                </div>
                            </div>

                            {/* Content / Info Frame (width: 347.3px, height: 233px, gap: 16px, bg-transparent) */}
                            <div className="mt-[200px] lg:mt-[220px] w-full max-w-[347.3px] min-h-[233px] text-center flex flex-col items-center justify-start gap-[16px] bg-transparent pt-12 lg:pt-[45px] px-2 sm:px-0">
                                <div className="flex flex-col items-center gap-1">
                                    <h3 className="font-montserrat font-extrabold text-[18px] lg:text-[24px] leading-[32px] tracking-[-0.5px] text-center text-[#333535]">{member.name}</h3>
                                    <p className="font-montserrat text-[#E05300] font-medium text-base lg:text-[18px]">{member.designation}</p>
                                </div>
                                <p className="font-montserrat font-medium text-gray-600 text-sm lg:text-[14px] leading-relaxed tracking-tight">
                                    {member.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
