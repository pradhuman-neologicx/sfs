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
                    <div className="flex justify-center gap-[30px] hidden lg:flex">
                        <div className="w-[302px] h-[586px] bg-gray-100 rounded-[24px]"></div>
                        <div className="w-[302px] h-[586px] bg-gray-100 rounded-[24px]"></div>
                        <div className="w-[302px] h-[586px] bg-gray-100 rounded-[24px]"></div>
                        <div className="w-[302px] h-[586px] bg-gray-100 rounded-[24px]"></div>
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
                  px-[31px] py-[38px] gap-[30px] rounded-[24px] shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer
                  w-[302px] h-[586px]
                `}
                                    style={{
                                        border: '1px solid transparent',
                                        backgroundImage: 'linear-gradient(#FFFFFF, #FFFFFF), linear-gradient(180deg, rgba(162, 158, 149, 0.25) 52.75%, rgba(255, 255, 255, 0) 100%)',
                                        backgroundOrigin: 'border-box',
                                        backgroundClip: 'padding-box, border-box',
                                    }}
                                >
                                    {/* Selected State Overlay for Smooth Transition */}
                                    <div 
                                        className={`absolute inset-[-1px] rounded-[24px] pointer-events-none transition-opacity duration-500 ease-in-out z-0 ${isSelected ? 'opacity-100' : 'opacity-0'}`}
                                        style={{
                                            border: '1px solid transparent',
                                            backgroundImage: 'linear-gradient(180deg, rgba(244, 129, 32, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(180deg, #F48120 52.75%, rgba(255, 255, 255, 0) 100%)',
                                            backgroundOrigin: 'border-box',
                                            backgroundClip: 'padding-box, border-box',
                                        }}
                                    />

                                    {/* Illustration */}
                                    <div className="w-[220px] h-[180px] flex items-center justify-center gap-[10px] relative z-10">
                                        <div className="relative w-full h-full">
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

                                    <h3 
                                        className={`font-montserrat font-bold text-[24px] leading-[34px] tracking-[-0.5px] text-center w-[210px] transition-colors duration-300 relative z-10 ${isSelected ? 'text-black' : 'text-[#F48120]'}`}
                                    >
                                        For <span className="text-black">{card.title.replace("For ", "")}</span>
                                    </h3>

                                    <p 
                                        className={`font-montserrat font-normal text-[16px] leading-[24px] tracking-[-0.2px] text-center w-[240px] h-[144px] opacity-75 text-black relative z-10`}
                                    >
                                        {card.desc}
                                    </p>

                                    <div className="mt-auto relative z-10">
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
                                                    className={`flex items-center justify-center gap-2 font-semibold transition-all duration-500 ease-in-out rounded-xl w-[176px] h-[56px] ${isSelected
                                                        ? "text-white bg-[#F48120] shadow-lg hover:bg-[#E05300]"
                                                        : "text-[#E05300] bg-transparent hover:text-[#E67010]"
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
