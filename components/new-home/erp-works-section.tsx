"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"

interface ErpCard {
    title: string
    desc: string
    button_text: string
    illustration: string
}

interface SectionData {
    sectionTitle: string
    sectionDescription: string
    cards: ErpCard[]
}

export default function ErpWorksSection() {
    const [selectedCard, setSelectedCard] = useState(0)
    const [sectionData, setSectionData] = useState<SectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/sfs-erp-works-for-everyone')
                const json = await res.json()
                if (json?.data) {
                    setSectionData(json.data)
                }
            } catch (error) {
                console.error("Error fetching ERP Works data:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [])

    if (isLoading || !sectionData) {
        return (
            <section className="w-full bg-white py-16 lg:py-24 h-full">
                <div className="container mx-auto px-4 lg:px-8 text-center animate-pulse">
                    <div className="h-12 w-64 bg-gray-200 mx-auto rounded mb-6"></div>
                    <div className="h-6 w-96 bg-gray-100 mx-auto rounded mb-16"></div>
                    <div className="flex justify-center gap-4 hidden lg:flex">
                        <div className="w-full max-w-[410px] h-[480px] bg-gray-100 rounded-[24px]"></div>
                        <div className="w-full max-w-[410px] h-[480px] bg-gray-100 rounded-[24px]"></div>
                        <div className="w-full max-w-[410px] h-[480px] bg-gray-100 rounded-[24px]"></div>
                    </div>
                </div>
            </section>
        )
    }

    const cards = sectionData.cards || []

    return (
        <section className="w-full bg-white py-16 lg:py-24">
            <div className="container mx-auto px-4 lg:px-8">

                {/* Part 1: Header */}
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <h2
                        className="text-3xl lg:text-5xl font-bold mb-6 text-gray-900"
                        dangerouslySetInnerHTML={{ __html: sectionData.sectionTitle.replace(/\b(for|For)\b/gi, '<span class="text-[#E05300]">$1</span>') }}
                    />
                    <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
                        {sectionData.sectionDescription}
                    </p>
                </div>

                {/* Part 2: Cards Grid */}
                <div className="flex justify-center">
                    <div className="flex flex-nowrap overflow-x-auto gap-4 md:gap-8 p-4 md:p-10 scrollbar-hide no-scrollbar max-w-full snap-x snap-mandatory">
                        {cards.map((card, idx) => {
                            const isSelected = selectedCard === idx
                            return (
                                <div
                                    key={idx}
                                    onClick={() => setSelectedCard(idx)}
                                    className={`
                  relative flex-shrink-0 snap-center
                  flex flex-col items-center text-center 
                  p-6 md:p-8 rounded-[24px] shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer
                  ${isSelected ? 'scale-105 z-10' : 'scale-100 z-0'}
                  w-[85vw] sm:w-[320px] md:w-[310px] lg:w-[410.67px]
                  min-h-[440px] md:min-h-[480px] lg:min-h-[480px] h-auto
                `}
                                    style={{
                                        background: isSelected
                                            ? 'linear-gradient(180deg, #F48120 25%, #B95500 100%)'
                                            : 'linear-gradient(180deg, #D9CBBA 0%, #FFFFFF 100%)'
                                    }}
                                >
                                    {/* Illustration */}
                                    <div className="w-full h-48 mb-4 flex items-center justify-center">
                                        <div className="relative w-[138.16px] h-[132.35px]">
                                            {(card.illustration && card.illustration !== '') ? (
                                                <Image
                                                    src={card.illustration}
                                                    alt={card.title}
                                                    fill
                                                    className="object-contain"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-200 rounded-lg"></div>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className={`text-2xl font-bold mb-3 ${isSelected ? 'text-white' : 'text-[#E05300]'}`}>
                                        <span className={isSelected ? "text-white" : "text-[#E05300]"}>For</span> {card.title.replace("For ", "")}
                                    </h3>

                                    <p className={`leading-relaxed mb-6 px-4 flex-grow text-sm ${isSelected ? 'text-white/90' : 'text-gray-600'}`}>
                                        {card.desc}
                                    </p>

                                    <div className="mt-auto">
                                        {/* Determine role based on card title for reliability */}
                                        {(() => {
                                            const getRoleFromTitle = (title: string) => {
                                                const t = title.toLowerCase();
                                                if (t.includes('teacher')) return 'teachers';
                                                if (t.includes('parent')) return 'parents';
                                                if (t.includes('admin')) return 'admin';
                                                return 'teachers';
                                            };
                                            const targetRole = getRoleFromTitle(card.title);
                                            return (
                                                <Link
                                                    href={`/SchoolsOS?role=${targetRole}#role-selection`}
                                                    aria-label={`${card.button_text} about SchoolsOS for ${card.title.replace("For ", "")}`}
                                                    className={`flex items-center gap-2 font-semibold transition-all duration-300 ${isSelected
                                                        ? "justify-center text-white bg-white/10 backdrop-blur-md border border-white/30 rounded-xl shadow-lg hover:bg-white/20 w-[176px] h-[56px]"
                                                        : "text-[#E05300] hover:text-[#E67010]"
                                                        }`}
                                                >
                                                    {card.button_text}
                                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </Link>
                                            );
                                        })()}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

            </div>
        </section >
    )
}
