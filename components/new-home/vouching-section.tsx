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
    id: string | number
    name: string
    quote: string
    image: string
}

interface SectionData {
    sectionTitle: string
    sectionDescription: string
    testimonials: Testimonial[]
}

const CARD_HEIGHT = 377
const ROW_GAP = 24

export default function VouchingSection() {
    const [mobileIndex, setMobileIndex] = useState(0)
    const [rowIndex, setRowIndex] = useState(0)
    const [sectionData, setSectionData] = useState<SectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null)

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
    const NUM_ROWS = Math.ceil(testimonials.length / 2)

    const cardStyle = (isActive: boolean) => ({
        height: `${CARD_HEIGHT}px`,
        backgroundImage: isActive
            ? 'linear-gradient(180deg, rgba(244, 129, 32, 0.48) 0%, rgba(35, 31, 32, 0.54) 100%), linear-gradient(180deg, rgba(244, 129, 32, 0.36) 0%, rgba(244, 129, 32, 0.24) 81%)'
            : 'linear-gradient(180deg, rgba(96, 96, 96, 0.36) 0%, rgba(74, 74, 74, 0.48) 100%)',
        backgroundOrigin: isActive ? 'border-box' as const : undefined,
        backgroundClip: isActive ? 'padding-box, border-box' as const : undefined,
    })

    return (
        <section className="w-full bg-[#4A4A4A] py-16 lg:py-24 overflow-hidden">
            <div className="container mx-auto px-4 lg:px-8">

                {/* Stacked layout for tablet/laptop, side-by-side for large desktop */}
                <div className="flex flex-col xl:grid xl:grid-cols-[40%_60%] xl:items-center gap-10 xl:gap-0">

                    {/* Part 1: Header (Top on tablet/laptop, Left on xl+) */}
                    <div className="text-left z-10">
                        <h2
                            className="text-3xl sm:text-4xl lg:text-[52px] font-semibold text-white mb-4 lg:mb-6 leading-tight"
                            dangerouslySetInnerHTML={{
                                __html: (sectionData.sectionTitle || "").replace(/\b(for|For)\b/gi, '<span class="text-[#F48120]">$1</span>')
                            }}
                        />
                        <p className="text-base sm:text-lg lg:text-[24px] font-normal text-gray-300 max-w-lg leading-relaxed">
                            {sectionData.sectionDescription}
                        </p>
                    </div>

                    {/* Part 2 & 3: Cards and Navigation (Below on tablet/laptop, Right on xl+) */}
                    <div className="flex flex-col items-start gap-6 w-full">

                        {/* ── MOBILE: 1 card at a time, horizontal slide ── */}
                        <div className="sm:hidden w-full">
                            <div className="overflow-hidden w-full" style={{ height: `${CARD_HEIGHT + 40}px`, paddingTop: '20px', paddingBottom: '20px' }}>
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
                                                className={`flex-shrink-0 rounded-[42px] flex flex-col items-center pt-8 transition-all duration-500 ${isActive ? 'scale-100' : 'scale-90'}`}
                                                style={{
                                                    width: `${100 / testimonials.length}%`,
                                                    ...cardStyle(isActive)
                                                }}
                                            >
                                                {(testimonial.image && testimonial.image !== "") ? (
                                                    <Image src={testimonial.image} alt={testimonial.name || "Profile Placeholder"} width={70} height={70} className="object-contain mb-2 -mt-6 rounded-full" />
                                                ) : (
                                                    <div className="w-[70px] h-[70px] bg-gray-200 rounded-full mb-2 -mt-6 flex items-center justify-center"></div>
                                                )}
                                                <h3 className="text-[14px] font-bold text-[#F07521] text-center mb-1 px-4">{testimonial.name}</h3>
                                                <p className="text-white/80 text-center text-[13px] font-normal leading-relaxed px-6 line-clamp-7">&quot;{testimonial.quote}&quot;</p>
                                                <button
                                                    onClick={() => setSelectedTestimonial(testimonial)}
                                                    className="text-[#F48120] text-xs font-semibold hover:underline mt-auto mb-10"
                                                >
                                                    Read More
                                                </button>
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

                        {/* ── SM+: 2 cards per row, vertical scroll ── */}
                        <div className="hidden sm:flex items-center justify-start gap-4 w-full">
                            <div className="overflow-hidden" style={{ maxWidth: '100%', height: `${CARD_HEIGHT + 40}px`, paddingTop: '20px', paddingBottom: '20px' }}>
                                <div
                                    className="flex flex-col gap-6"
                                    style={{
                                        transform: `translateY(-${rowIndex * (CARD_HEIGHT + ROW_GAP)}px)`,
                                        transition: 'transform 0.5s ease-in-out'
                                    }}
                                >
                                    {Array.from({ length: NUM_ROWS }).map((_, rIdx) => (
                                        <div key={rIdx} className="flex gap-6">
                                            {testimonials.slice(rIdx * 2, rIdx * 2 + 2).map((testimonial, colIndex) => {
                                                const isActive = rIdx === rowIndex && colIndex === 0
                                                return (
                                                    <div
                                                        key={testimonial.id}
                                                        className={`flex-shrink-0 rounded-[42px] flex flex-col items-center pt-8 transition-all duration-500 ${isActive ? 'scale-100' : 'scale-90'}`}
                                                        style={{ width: '345.12px', ...cardStyle(isActive) }}
                                                    >
                                                        {(testimonial.image && testimonial.image !== "") ? (
                                                            <Image src={testimonial.image} alt={testimonial.name || "Profile Placeholder"} width={80} height={80} className="object-contain mb-2 -mt-6 rounded-full" />
                                                        ) : (
                                                            <div className="w-[80px] h-[80px] bg-gray-200 rounded-full mb-2 -mt-6 flex items-center justify-center"></div>
                                                        )}
                                                        <h3 className="text-[16px] font-bold text-[#F07521] text-center mb-1 px-4">{testimonial.name}</h3>
                                                        <p className="text-white/80 text-center text-[15px] font-normal leading-relaxed px-6 mb-2 line-clamp-7">&quot;{testimonial.quote}&quot;</p>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setSelectedTestimonial(testimonial);
                                                            }}
                                                            className="text-[#F48120] text-[13px] font-semibold hover:underline mt-auto mb-10 z-30"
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

                            {/* Side dots: 1 per row */}
                            <div className="flex flex-col gap-4 ml-2 z-20 relative">
                                {Array.from({ length: NUM_ROWS }).map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setRowIndex(idx)}
                                        className="relative flex items-center justify-center w-6 h-6"
                                        aria-label={`View testimonial row ${idx + 1}`}
                                    >
                                        {idx === rowIndex && (
                                            <div className="absolute rounded-full ring-2 ring-[#F48120] animate-pulse" style={{ width: '19.76px', height: '19.76px' }} />
                                        )}
                                        <div
                                            className={`rounded-full transition-all duration-300 ${idx === rowIndex ? 'bg-[#F48120]' : 'bg-gray-400 hover:bg-gray-300'}`}
                                            style={{ width: '4.94px', height: '4.94px' }}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Modal for Full Testimonial */}
            <Dialog open={!!selectedTestimonial} onOpenChange={(open) => !open && setSelectedTestimonial(null)}>
                <DialogContent className="bg-[#4A4A4A] border-gray-600 text-white max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-[#F07521] text-2xl font-bold flex items-center gap-4">
                            {selectedTestimonial?.image && (
                                <Image
                                    src={selectedTestimonial.image}
                                    alt={selectedTestimonial.name || "Testimonial"}
                                    width={60}
                                    height={60}
                                    className="rounded-full"
                                />
                            )}
                            {selectedTestimonial?.name}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="mt-4">
                        <p className="text-gray-200 text-lg leading-relaxed italic">
                            &quot;{selectedTestimonial?.quote}&quot;
                        </p>
                    </div>
                </DialogContent>
            </Dialog>
        </section>
    )
}
