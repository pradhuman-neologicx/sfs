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
            <section className="w-full bg-white py-16 lg:py-24 min-h-[600px] flex items-center justify-center">
                <div className="container mx-auto px-4 lg:px-8 text-center animate-pulse">
                    <div className="h-12 w-64 bg-gray-200 mx-auto rounded mb-6"></div>
                    <div className="h-6 w-96 bg-gray-100 mx-auto rounded mb-16"></div>
                    <div className="flex justify-center gap-8 hidden lg:flex">
                        <div className="w-[410px] h-[400px] bg-gray-100 rounded-3xl"></div>
                        <div className="w-[410px] h-[400px] bg-gray-100 rounded-3xl"></div>
                        <div className="w-[410px] h-[400px] bg-gray-100 rounded-3xl"></div>
                    </div>
                </div>
            </section>
        )
    }

    const cards = sectionData.cards || []

    return (
        <section className="w-full bg-white py-16 lg:py-24">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Heading */}
                <div className="text-center mb-32">
                    <h2
                        className="text-[52px] font-semibold text-gray-900 mb-4"
                        dangerouslySetInnerHTML={{
                            __html: (sectionData.sectionTitle || "").replace(/\b(for|For)\b/gi, '<span class="text-[#F48120]">$1</span>')
                        }}
                    />
                    {/*
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        {sectionData.sectionDescription}
                    </p>
                    */}
                </div>

                {/* Background Boxes + Card Overlay Container */}
                <div className="relative w-full max-w-[1280px] mx-auto mb-32">
                    {/* Background Boxes - Hidden on small screens if they cause issues, or kept as decorative */}
                    <div className="hidden lg:block absolute top-0 left-0 w-full h-full z-0">
                        <div className="h-[176px] bg-[#F48120] rounded-none"></div>
                        <div className="h-[176px] bg-gradient-to-b from-[#D9CBBA] to-[#FFFFFF] rounded-none"></div>
                    </div>

                    {/* Testimonial Profile Cards - Responsive Container */}
                    <div className="relative z-10 flex flex-nowrap lg:gap-8 gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide no-scrollbar pb-10 lg:pb-0 px-4 lg:px-0 lg:justify-center">
                        {cards.map((member) => (
                            <div
                                key={member.id}
                                className="flex-shrink-0 w-[85vw] sm:w-[350px] lg:w-[410.67px] h-auto min-h-[557px] bg-transparent relative flex flex-col items-center snap-center pt-8"
                            >
                                {/* Image - Top Center with Offsets */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                                    <div className="relative w-[240px] h-[220px] lg:w-[287.5px] lg:h-[268px]">
                                        {(member.profile_image && member.profile_image !== "") ? (
                                            <Image
                                                src={member.profile_image}
                                                alt={member.name || "Team Member"}
                                                fill
                                                className="object-contain"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-gray-400">No Image</div>
                                        )}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="mt-[200px] lg:mt-[220px] w-full text-center px-6 lg:px-8 bg-white/50 lg:bg-transparent rounded-3xl lg:rounded-none pt-12 pb-8 lg:pt-[45px] lg:pb-0">
                                    <h3 className="text-xl lg:text-[24px] font-bold text-gray-900 mb-1 tracking-tight">{member.name}</h3>
                                    <p className="text-[#F48120] font-medium uppercase text-base lg:text-[18px] mb-3">{member.designation}</p>
                                    <p className="text-gray-600 text-sm lg:text-[14px] leading-relaxed tracking-tight">
                                        {member.description}
                                    </p>

                                    {/* Social Icons
                                    <div className="flex justify-center items-center gap-4 mt-6">
                                        {member.social_icons.map((iconUrl, iIdx) => (
                                            <a key={iIdx} href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                                <Image src={iconUrl} alt="Social Icon" width={20} height={20} className="w-5 h-5 object-contain" />
                                            </a>
                                        ))}
                                    </div>
                                    */}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
