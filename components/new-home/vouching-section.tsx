"use client"

import Image from "next/image"
import { useState } from "react"

const testimonials = [
    {
        id: 1,
        name: "Irene Strong",
        image: "/images/V1.svg",
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
        id: 2,
        name: "Jonas Kakaroto",
        image: "/images/V2.svg",
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
        id: 3,
        name: "Sarah Johnson",
        image: "/images/V1.svg",
        quote: "Exceptional service and outstanding results. The team went above and beyond to deliver exactly what we needed."
    },
    {
        id: 4,
        name: "Michael Chen",
        image: "/images/V2.svg",
        quote: "Working with this team has been a game-changer for our business. Highly professional and results-driven."
    },
    {
        id: 5,
        name: "Emily Rodriguez",
        image: "/images/V1.svg",
        quote: "The attention to detail and commitment to excellence is truly remarkable. I couldn't be happier with the outcome."
    },
    {
        id: 6,
        name: "David Thompson",
        image: "/images/V2.svg",
        quote: "Innovative solutions and exceptional customer service. They truly understand what clients need and deliver."
    }
]

const CARD_HEIGHT = 377
const ROW_GAP = 24
const NUM_ROWS = Math.ceil(testimonials.length / 2)

export default function VouchingSection() {
    // mobileIndex: individual card (0-5), rowIndex: row (0-2)
    const [mobileIndex, setMobileIndex] = useState(0)
    const [rowIndex, setRowIndex] = useState(0)

    const cardStyle = (isActive: boolean) => ({
        height: `${CARD_HEIGHT}px`,
        backgroundImage: isActive
            ? 'linear-gradient(180deg, rgba(244, 129, 32, 0.48) 0%, rgba(35, 31, 32, 0.54) 100%), linear-gradient(180deg, rgba(244, 129, 32, 0.36) 0%, rgba(244, 129, 32, 0.24) 81%)'
            : 'linear-gradient(180deg, rgba(96, 96, 96, 0.36) 0%, rgba(74, 74, 74, 0.48) 100%)',
        backgroundOrigin: isActive ? 'border-box' as const : undefined,
        backgroundClip: isActive ? 'padding-box, border-box' as const : undefined,
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)'
    })

    return (
        <section className="w-full bg-[#4A4A4A] py-16 lg:py-24 overflow-hidden">
            <div className="container mx-auto px-4 lg:px-8">

                {/* Stacked layout for tablet/laptop, side-by-side for large desktop */}
                <div className="flex flex-col xl:grid xl:grid-cols-[40%_60%] xl:items-center gap-10 xl:gap-0">

                    {/* Part 1: Header (Top on tablet/laptop, Left on xl+) */}
                    <div className="text-left z-10">
                        <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold text-white mb-4 lg:mb-6 leading-tight">
                            Vouching <br />
                            <span className="text-[#F48120]">For</span> Us
                        </h2>
                        <p className="text-base sm:text-lg lg:text-[24px] font-normal text-gray-300 max-w-lg leading-relaxed">
                            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.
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
                                                <Image src={testimonial.image} alt="Profile Placeholder" width={160} height={160} className="object-contain mb-2 -mt-6" />
                                                <h3 className="text-[16px] font-bold text-[#F07521] text-center mb-1 px-4 -mt-6">{testimonial.name}</h3>
                                                <p className="text-white/80 text-center text-[15px] font-normal leading-relaxed px-6">"{testimonial.quote}"</p>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                            {/* Mobile dots: 1 per card */}
                            <div className="flex flex-row justify-center gap-4 mt-4">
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
                                                        <Image src={testimonial.image} alt="Profile Placeholder" width={180} height={180} className="object-contain mb-2 -mt-6" />
                                                        <h3 className="text-[18px] font-bold text-[#F07521] text-center mb-1 px-4 -mt-6">{testimonial.name}</h3>
                                                        <p className="text-white/80 text-center text-[18px] font-normal leading-relaxed px-6">"{testimonial.quote}"</p>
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
        </section>
    )
}
