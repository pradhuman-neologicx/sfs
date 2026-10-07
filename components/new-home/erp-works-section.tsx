"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"

interface ErpCard {
    title: string
    desc: string
    button_text: string
    illustration: string
    onHoverIllustration?: string
}

interface SectionData {
    sectionTitle: string
    sectionDescription: string
    cards: ErpCard[]
}

export default function ErpWorksSection() {
    const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(0)
    const [sectionData, setSectionData] = useState<SectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const scrollContainerRef = useRef<HTMLDivElement>(null)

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

    const handleHoverCard = (index: number) => {
        setHoveredCardIndex(index)
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current
            const cardElements = container.children
            if (cardElements[index]) {
                cardElements[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
            }
        }
    }

    if (isLoading || !sectionData) {
        return (
            <section className="w-full bg-white py-12 sm:py-16 lg:py-24 h-full">
                <div className="container mx-auto px-4 lg:px-8 text-center animate-pulse">
                    <div className="h-10 sm:h-12 w-64 sm:w-80 bg-gray-200 mx-auto rounded mb-4 sm:mb-6"></div>
                    <div className="h-5 sm:h-6 w-72 sm:w-96 bg-gray-100 mx-auto rounded mb-10 sm:mb-16"></div>
                    <div className="flex flex-wrap justify-center gap-6">
                        <div className="w-[280px] sm:w-[302px] h-[520px] sm:h-[586px] bg-gray-100 rounded-[24px]"></div>
                        <div className="w-[280px] sm:w-[302px] h-[520px] sm:h-[586px] bg-gray-100 rounded-[24px]"></div>
                        <div className="w-[280px] sm:w-[302px] h-[520px] sm:h-[586px] bg-gray-100 rounded-[24px]"></div>
                        <div className="w-[280px] sm:w-[302px] h-[520px] sm:h-[586px] bg-gray-100 rounded-[24px]"></div>
                    </div>
                </div>
            </section>
        )
    }

    const cards = sectionData.cards || []

    return (
        <section className="w-full bg-white py-12 sm:py-16 lg:py-24 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">

                {/* Part 1: Header */}
                <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14 lg:mb-16">
                    <h2
                        className="font-montserrat font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-[48px] mb-4 sm:mb-6 text-gray-900 leading-tight lg:leading-[64px] tracking-normal text-center capitalize"
                        dangerouslySetInnerHTML={{ __html: (sectionData.sectionTitle || "").replace(/\b(for|For)\b/gi, '<span class="text-[#E05300]">$1</span>') }}
                    />
                    <p className="font-montserrat font-medium text-base sm:text-lg md:text-xl lg:text-[24px] text-gray-600 leading-relaxed lg:leading-[36px] tracking-normal max-w-3xl mx-auto text-center align-middle">
                        {sectionData.sectionDescription}
                    </p>
                </div>

                {/* Part 2: Cards Container */}
                <div className="flex flex-col items-center justify-center w-full">
                    <div
                        ref={scrollContainerRef}
                        className="flex md:flex-wrap xl:flex-nowrap items-center overflow-x-auto md:overflow-visible gap-4 sm:gap-6 xl:gap-8 p-3 sm:p-6 scrollbar-hide no-scrollbar w-full max-w-[1440px] justify-start md:justify-center snap-x snap-mandatory"
                    >
                        {cards.map((card, idx) => {
                            const isHovered = hoveredCardIndex === idx
                            return (
                                <div
                                    key={idx}
                                    onMouseEnter={() => handleHoverCard(idx)}
                                    onTouchStart={() => handleHoverCard(idx)}
                                    className={`
                                        relative flex-shrink-0 snap-center
                                        flex flex-col items-center text-center 
                                        px-4 xs:px-[31px] py-6 xs:py-[38px] gap-4 xs:gap-[30px] rounded-[24px] 
                                        shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer
                                        w-[280px] xs:w-[302px] xl:w-[290px] 2xl:w-[302px] min-h-[520px] xs:min-h-[586px]
                                    `}
                                    style={{
                                        border: '1px solid transparent',
                                        backgroundImage: 'linear-gradient(#FFFFFF, #FFFFFF), linear-gradient(180deg, rgba(162, 158, 149, 0.25) 52.75%, rgba(255, 255, 255, 0) 100%)',
                                        backgroundOrigin: 'border-box',
                                        backgroundClip: 'padding-box, border-box',
                                    }}
                                >
                                    {/* Hover State Overlay for Smooth Transition */}
                                    <div 
                                        className={`absolute inset-[-1px] rounded-[24px] pointer-events-none transition-opacity duration-500 ease-in-out z-0 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                                        style={{
                                            border: '1px solid transparent',
                                            backgroundImage: 'linear-gradient(180deg, rgba(244, 129, 32, 0.25) 0%, rgba(255, 255, 255, 0.25) 100%), linear-gradient(180deg, #F48120 52.75%, rgba(255, 255, 255, 0) 100%)',
                                            backgroundOrigin: 'border-box',
                                            backgroundClip: 'padding-box, border-box',
                                        }}
                                    />

                                    {/* Illustration Container with Hover Cross-fade */}
                                    <div className="w-[180px] xs:w-[220px] h-[150px] xs:h-[180px] flex items-center justify-center gap-[10px] relative z-10">
                                        <div className="relative w-full h-full">
                                            {/* Default Illustration */}
                                            {card.illustration && card.illustration !== '' && (
                                                <Image
                                                    src={card.illustration}
                                                    alt={card.title}
                                                    fill
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                                                    className={`object-contain transition-opacity duration-300 ${isHovered && card.onHoverIllustration ? 'opacity-0' : 'opacity-100'}`}
                                                />
                                            )}
                                            {/* OnHover Illustration */}
                                            {card.onHoverIllustration && card.onHoverIllustration !== '' && (
                                                <Image
                                                    src={card.onHoverIllustration}
                                                    alt={`${card.title} hover`}
                                                    fill
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                                                    className={`object-contain transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                                                />
                                            )}
                                            {/* Fallback if no images are present */}
                                            {!card.illustration && !card.onHoverIllustration && (
                                                <div className="w-full h-full bg-gray-200 rounded-lg"></div>
                                            )}
                                        </div>
                                    </div>

                                    <h3 
                                        className={`font-montserrat font-extrabold text-[20px] xs:text-[24px] leading-[28px] xs:leading-[34px] tracking-[-0.5px] text-center w-[210px] transition-colors duration-300 relative z-10 ${isHovered ? 'text-black' : 'text-[#F48120]'}`}
                                    >
                                        For <span className="text-black">{card.title.replace(/^for\s+/i, "")}</span>
                                    </h3>

                                    <p 
                                        className={`font-montserrat font-medium text-[14px] xs:text-[16px] leading-[22px] xs:leading-[24px] tracking-[-0.2px] text-center w-full max-w-[240px] opacity-75 text-black relative z-10`}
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
                                                    aria-label={`${card.button_text} about SchoolsOS for ${card.title.replace(/^for\s+/i, "")}`}
                                                    className={`flex items-center justify-center gap-2 font-semibold transition-all duration-500 ease-in-out rounded-xl w-[150px] xs:w-[176px] h-[48px] xs:h-[56px] text-sm xs:text-base ${isHovered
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

                    {/* Dots indicator for Mobile / Small Screens */}
                    {cards.length > 1 && (
                        <div className="flex md:hidden flex-row justify-center items-center gap-1 mt-4 z-20">
                            {cards.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleHoverCard(idx)}
                                    className="p-2 inline-flex items-center justify-center min-w-[28px] min-h-[28px]"
                                    aria-label={`Go to card ${idx + 1}`}
                                >
                                    <span className={`rounded-full transition-all duration-300 block ${hoveredCardIndex === idx ? 'bg-[#F48120] w-6 h-2' : 'bg-gray-300 w-2 h-2'}`} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </section >
    )
}
