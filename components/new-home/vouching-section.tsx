"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

interface Testimonial {
    id: number
    name: string
    quote: string
    image: string
    designation?: string
    branch?: string
}

interface SectionData {
    sectionTitle: string
    sectionDescription: string
    testimonials: Testimonial[]
}

const CARD_HEIGHT = 395
const ROW_GAP = 24

export default function VouchingSection() {
    const [mobileIndex, setMobileIndex] = useState(0)
    const [rowIndex, setRowIndex] = useState(0)
    const [sectionData, setSectionData] = useState<SectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null)

    // Touch swipe states for mobile/tablet carousel
    const [touchStart, setTouchStart] = useState<number | null>(null)
    const [touchEnd, setTouchEnd] = useState<number | null>(null)

    const minSwipeDistance = 40

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchEnd(null)
        setTouchStart(e.targetTouches[0].clientX)
    }

    const handleTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX)
    }

    const handleTouchEnd = (testimonialsLength: number) => {
        if (!touchStart || !touchEnd) return
        const distance = touchStart - touchEnd
        const isLeftSwipe = distance > minSwipeDistance
        const isRightSwipe = distance < -minSwipeDistance
        if (isLeftSwipe && mobileIndex < testimonialsLength - 1) {
            setMobileIndex(prev => prev + 1)
        }
        if (isRightSwipe && mobileIndex > 0) {
            setMobileIndex(prev => prev - 1)
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/vouching-for-us')
                const json = await res.json()
                if (json?.data) {
                    setSectionData(json.data)
                }
            } catch (error) {
                console.error("Error fetching Vouching data:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [])

    if (isLoading || !sectionData) {
        return (
            <section className="w-full bg-[#4A4A4A] py-16 lg:py-24 overflow-hidden min-h-[600px] flex items-center justify-center">
                <div className="container mx-auto px-4 lg:px-8 text-center animate-pulse">
                    <div className="h-10 w-64 bg-gray-600/50 mx-auto lg:mx-0 lg:mb-4 rounded"></div>
                    <div className="h-6 w-96 bg-gray-600/30 mx-auto lg:mx-0 mt-4 rounded"></div>
                </div>
            </section>
        )
    }

    const testimonials = sectionData.testimonials || []
    const NUM_ROWS = Math.ceil(testimonials.length / 3)

    const cardStyle = (isActive: boolean, isMobile: boolean = false) => ({
        height: isMobile ? '320px' : `${CARD_HEIGHT}px`,
        border: '1px solid transparent',
        backgroundImage: isActive
            ? 'linear-gradient(180deg, rgba(244, 129, 32, 0.15) 0%, rgba(35, 31, 32, 0) 100%), linear-gradient(#4A4A4A, #4A4A4A), linear-gradient(180deg, #F48120 0%, #545656 80.8%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.075) 0%, rgba(35, 31, 32, 0) 100%), linear-gradient(#4A4A4A, #4A4A4A), linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(84, 86, 86, 0) 100%)',
        backgroundOrigin: 'border-box',
        backgroundClip: isActive ? 'padding-box, padding-box, border-box' : 'padding-box, padding-box, border-box',
    })

    return (
        <section className="w-full bg-[#4A4A4A] py-10 sm:py-14 md:py-16 lg:py-24 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">

                {/* Part 1: Header (Centered at the top) */}
                <div className="flex flex-col items-center justify-center text-center z-10 w-full mb-8 sm:mb-12 lg:mb-16">
                    <h2
                        className="font-montserrat font-extrabold text-[28px] xs:text-[32px] sm:text-[36px] md:text-[42px] lg:text-[48px] leading-[110%] sm:leading-[100%] tracking-normal text-center capitalize w-full max-w-[90vw] sm:max-w-[480px] lg:max-w-[550px] text-white mb-3 sm:mb-4 xl:mb-6 mx-auto"
                        dangerouslySetInnerHTML={{
                            __html: (sectionData.sectionTitle || "").replace(/\b(for|For)\b/gi, '<span class="text-[#F48120]">$1</span>')
                        }}
                    />
                    <p className="font-montserrat font-medium text-[15px] sm:text-[18px] md:text-[20px] lg:text-[24px] leading-[22px] sm:leading-[28px] md:leading-[32px] lg:leading-[36px] tracking-normal text-center text-white w-full max-w-[90vw] sm:max-w-[646px] mx-auto mt-3 sm:mt-4 lg:mt-6">
                        {sectionData.sectionDescription}
                    </p>
                </div>

                {/* Content block: Testimonials */}
                <div className="flex flex-col items-center gap-6 sm:gap-10">
                    <div className="flex flex-col items-center xl:items-start gap-6 w-full">

                        {/* ── MOBILE & SMALL TABLET (< md): 1 card at a time, horizontal slide with touch swipe ── */}
                        <div className="md:hidden w-full">
                            <div 
                                className="overflow-hidden w-full" 
                                style={{ height: `${CARD_HEIGHT + 20}px`, paddingTop: '20px', paddingBottom: '20px' }}
                                onTouchStart={handleTouchStart}
                                onTouchMove={handleTouchMove}
                                onTouchEnd={() => handleTouchEnd(testimonials.length)}
                            >
                                <div
                                    className="flex"
                                    style={{
                                        transform: `translateX(-${mobileIndex * (100 / testimonials.length)}%)`,
                                        transition: 'transform 0.5s ease-in-out',
                                        width: `${testimonials.length * 100}%`
                                    }}
                                >
                                    {testimonials.map((testimonial, idx) => {
                                        const isActive = idx === mobileIndex
                                        return (
                                            <div
                                                key={testimonial.id}
                                                style={{ width: `${100 / testimonials.length}%` }}
                                                className="flex justify-center items-center px-3 sm:px-6"
                                            >
                                                <div
                                                    onClick={() => setMobileIndex(idx)}
                                                    className={`flex-shrink-0 rounded-[24px] flex flex-col items-center pt-6 transition-all duration-300 ease-out cursor-pointer w-full max-w-[310px] xs:max-w-[340px] sm:max-w-[380px] ${isActive ? 'scale-100' : 'scale-95'}`}
                                                    style={{
                                                        ...cardStyle(isActive, true)
                                                    }}
                                                >
                                                    {(testimonial.image && testimonial.image !== "") ? (
                                                        <Image src={testimonial.image} alt={testimonial.name || "Profile Placeholder"} width={100} height={100} className={`object-cover mb-2 -mt-6 rounded-[100px] w-[90px] h-[90px] sm:w-[100px] sm:h-[100px] border-2 transition-colors duration-300 ${isActive ? 'border-[#F48120]' : 'border-transparent'}`} />
                                                    ) : (
                                                        <div className={`w-[90px] h-[90px] sm:w-[100px] sm:h-[100px] bg-gray-200 rounded-[100px] mb-2 -mt-6 flex items-center justify-center border-2 transition-colors duration-300 ${isActive ? 'border-[#F48120]' : 'border-transparent'}`}></div>
                                                    )}
                                                    <h3 className="font-montserrat font-semibold text-[16px] sm:text-[18px] leading-[100%] tracking-normal text-[#DDC28B] text-center w-full mx-auto mb-2 px-4">
                                                        {testimonial.name}
                                                        {testimonial.designation && (
                                                            <span className="block font-medium text-[14px] sm:text-[16px] leading-[20px] sm:leading-[24px] mt-1 text-white">
                                                                {testimonial.designation}
                                                            </span>
                                                        )}
                                                        {testimonial.branch && (
                                                            <span className="block font-normal italic text-[13px] sm:text-[14px] leading-[20px] sm:leading-[24px] text-white">
                                                                {testimonial.branch}
                                                            </span>
                                                        )}
                                                    </h3>
                                                    <p
                                                        className="text-white/80 text-center text-[13px] sm:text-[14px] font-normal leading-relaxed px-4"
                                                        style={{
                                                            display: '-webkit-box',
                                                            WebkitLineClamp: 5,
                                                            WebkitBoxOrient: 'vertical',
                                                            overflow: 'hidden'
                                                        }}
                                                    >&quot;{testimonial.quote}&quot;</p>
                                                    <button
                                                        onClick={() => setSelectedTestimonial(testimonial)}
                                                        className="text-[#F48120] text-xs sm:text-sm font-semibold hover:underline mt-auto mb-6"
                                                    >
                                                        Read More
                                                    </button>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                            {/* Mobile dots: 1 per card */}
                            <div className="flex flex-row justify-center gap-4 mt-4 w-full">
                                {testimonials.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setMobileIndex(idx)}
                                        className="relative flex items-center justify-center w-6 h-6"
                                        aria-label={`View testimonial ${idx + 1}`}
                                    >
                                        {idx === mobileIndex && (
                                            <div className="absolute rounded-full ring-2 ring-[#F48120] animate-pulse" style={{ width: '19.76px', height: '19.76px' }} />
                                        )}
                                        <div
                                            className={`rounded-full transition-all duration-300 ${idx === mobileIndex ? 'bg-[#F48120]' : 'bg-gray-400 hover:bg-gray-300'}`}
                                            style={{ width: '4.94px', height: '4.94px' }}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* ── TABLET / LAPTOP / DESKTOP (>= md): 3 cards per row, vertical scroll ── */}
                        <div className="hidden md:flex flex-col items-center justify-center w-full mt-4">
                            <div className="overflow-hidden w-full flex justify-center" style={{ height: `${CARD_HEIGHT + 40}px`, paddingTop: '20px', paddingBottom: '20px' }}>
                                <div
                                    className="flex flex-col gap-6"
                                    style={{
                                        transform: `translateY(-${rowIndex * (CARD_HEIGHT + ROW_GAP)}px)`,
                                        transition: 'transform 0.5s ease-in-out'
                                    }}
                                >
                                    {Array.from({ length: NUM_ROWS }).map((_, rIdx) => (
                                        <div key={rIdx} className="flex gap-3 lg:gap-6 justify-center w-full">
                                            {testimonials.slice(rIdx * 3, rIdx * 3 + 3).map((testimonial, colIndex) => {
                                                const isActive = rIdx === rowIndex && colIndex === mobileIndex // Repurposing mobileIndex as activeColIndex for desktop
                                                return (
                                                    <div
                                                        key={testimonial.id}
                                                        onClick={() => setMobileIndex(colIndex)}
                                                        className={`flex-shrink-0 rounded-[24px] flex flex-col items-center pt-8 transition-all duration-300 ease-out cursor-pointer ${isActive ? 'scale-100' : 'scale-95'} w-[224px] lg:w-[300px] xl:w-[410.67px]`}
                                                        style={{ ...cardStyle(isActive) }}
                                                    >
                                                        {(testimonial.image && testimonial.image !== "") ? (
                                                            <Image src={testimonial.image} alt={testimonial.name || "Profile Placeholder"} width={100} height={100} className={`object-cover mb-2 -mt-6 rounded-[100px] w-[80px] h-[80px] lg:w-[100px] lg:h-[100px] border-2 transition-colors duration-300 ${isActive ? 'border-[#F48120]' : 'border-transparent'}`} />
                                                        ) : (
                                                            <div className={`w-[80px] h-[80px] lg:w-[100px] lg:h-[100px] bg-gray-200 rounded-[100px] mb-2 -mt-6 flex items-center justify-center border-2 transition-colors duration-300 ${isActive ? 'border-[#F48120]' : 'border-transparent'}`}></div>
                                                        )}
                                                        <h3 className="font-montserrat font-semibold text-[15px] lg:text-[18px] leading-[100%] tracking-normal text-[#DDC28B] text-center w-full mx-auto mb-3 lg:mb-4 px-3 lg:px-6">
                                                            {testimonial.name}
                                                            {testimonial.designation && (
                                                                <span className="block font-medium text-[13px] lg:text-[16px] leading-[20px] lg:leading-[24px] mt-1 text-white">
                                                                    {testimonial.designation}
                                                                </span>
                                                            )}
                                                            {testimonial.branch && (
                                                                <span className="block font-normal italic text-[12px] lg:text-[14px] leading-[20px] lg:leading-[24px] text-white">
                                                                    {testimonial.branch}
                                                                </span>
                                                            )}
                                                        </h3>
                                                        <p
                                                            className="text-white/80 text-center text-[13px] lg:text-[15px] font-normal leading-relaxed px-3 lg:px-6 mb-2"
                                                            style={{
                                                                display: '-webkit-box',
                                                                WebkitLineClamp: 5,
                                                                WebkitBoxOrient: 'vertical',
                                                                overflow: 'hidden'
                                                            }}
                                                        >&quot;{testimonial.quote}&quot;</p>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setSelectedTestimonial(testimonial);
                                                            }}
                                                            className="text-[#F48120] text-[12px] lg:text-[13px] font-semibold hover:underline mt-auto mb-6 lg:mb-8 z-30"
                                                        >
                                                            Read More
                                                        </button>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Center bottom dots (Controls active card highlight) */}
                            <div className="flex flex-row justify-center items-center gap-2 mt-8 z-20 w-full">
                                {testimonials.slice(rowIndex * 3, rowIndex * 3 + 3).map((_, colIndex) => (
                                    <button
                                        key={colIndex}
                                        onClick={() => setMobileIndex(colIndex)}
                                        className="relative flex items-center justify-center cursor-pointer"
                                        style={{
                                            width: colIndex === mobileIndex ? '19.76px' : '5px',
                                            height: colIndex === mobileIndex ? '19.76px' : '5px',
                                            transition: 'width 0.3s ease, height 0.3s ease'
                                        }}
                                        aria-label={`Highlight card ${colIndex + 1}`}
                                    >
                                        <div
                                            className={`rounded-full transition-all duration-300 ${colIndex === mobileIndex ? 'bg-transparent border border-[#F48120]' : 'bg-[#D9D9D9] hover:bg-gray-300'}`}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                borderWidth: colIndex === mobileIndex ? '1.24px' : '0px'
                                            }}
                                        />
                                        {colIndex === mobileIndex && (
                                            <div className="absolute rounded-full bg-[#F48120]" style={{ width: '5px', height: '5px' }} />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Modal for Full Testimonial */}
            <Dialog open={!!selectedTestimonial} onOpenChange={(open) => !open && setSelectedTestimonial(null)}>
                <DialogContent className="bg-[#4A4A4A] border-gray-600 text-white w-[95vw] sm:max-w-[600px] md:max-w-[700px] lg:max-w-2xl p-4 sm:p-6 overflow-hidden flex flex-col max-h-[90vh]">
                    <DialogHeader className="flex-shrink-0">
                        <DialogTitle className="text-[#F07521] text-xl sm:text-2xl font-bold flex items-center gap-3 sm:gap-4">
                            {selectedTestimonial?.image && (
                                <Image
                                    src={selectedTestimonial.image}
                                    alt={selectedTestimonial.name || "Testimonial"}
                                    width={50}
                                    height={50}
                                    className="rounded-full w-[40px] h-[40px] sm:w-[60px] sm:h-[60px] object-cover"
                                />
                            )}
                            <span className="truncate">{selectedTestimonial?.name}</span>
                        </DialogTitle>
                    </DialogHeader>
                    <div className="mt-4 overflow-y-auto pr-2 custom-scrollbar">
                        <p className="text-gray-200 text-base sm:text-lg leading-relaxed italic">
                            &quot;{selectedTestimonial?.quote}&quot;
                        </p>
                    </div>
                </DialogContent>
            </Dialog>
        </section>
    )
}
