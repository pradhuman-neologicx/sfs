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

export default function VouchingSection() {
    const [activeIndex, setActiveIndex] = useState(0)

    return (
        <section className="w-full bg-[#4A4A4A] py-16 lg:py-24 overflow-hidden">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] items-center">

                    {/* Part 1: Header (Left Side) */}
                    <div className="text-left z-10">
                        <h2 className="text-[52px] font-semibold text-white mb-6 leading-tight">
                            Vouching <br />
                            <span className="text-[#F48120]">For</span> Us
                        </h2>
                        <p className="text-[24px] font-normal text-gray-300 max-w-lg leading-relaxed">
                            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.
                        </p>
                    </div>

                    {/* Part 2 & 3: Cards and Navigation (Right Side) */}
                    <div className="relative flex items-center justify-start gap-4">

                        {/* Testimonial Cards */}
                        <div className="overflow-hidden" style={{ maxWidth: '100%', height: '417px', paddingTop: '20px', paddingBottom: '20px' }}>
                            <div className="flex flex-col gap-6"
                                style={{
                                    transform: `translateY(-${activeIndex * (377 + 24)}px)`, // Scroll based on row index
                                    transition: 'transform 0.5s ease-in-out'
                                }}
                            >
                                {/* Group testimonials into rows of 2 */}
                                {Array.from({ length: Math.ceil(testimonials.length / 2) }).map((_, rowIndex) => (
                                    <div key={rowIndex} className="flex gap-6">
                                        {testimonials.slice(rowIndex * 2, rowIndex * 2 + 2).map((testimonial, colIndex) => {
                                            // Determine if this card should be active
                                            // Since we scroll by rows, activeIndex represents the current visible row
                                            // We want the left card (colIndex 0) of the current row (activeIndex) to be active
                                            const isRowActive = rowIndex === activeIndex;
                                            const isActive = isRowActive && colIndex === 0;

                                            // Calculate actual index for unique keys/logic if needed
                                            const idx = rowIndex * 2 + colIndex;

                                            return (
                                                <div
                                                    key={testimonial.id}
                                                    className={`flex-shrink-0 rounded-[42px] flex flex-col items-center pt-8 transition-all duration-500 ${isActive
                                                        ? 'opacity-100 scale-100 border-2 border-transparent z-10'
                                                        : 'opacity-100 scale-90 border-[0.5px] border-transparent z-0'
                                                        }`}
                                                    style={{
                                                        width: '345.12px',
                                                        height: '377px',
                                                        backgroundImage: isActive
                                                            ? 'linear-gradient(180deg, rgba(244, 129, 32, 0.48) 0%, rgba(35, 31, 32, 0.54) 100%), linear-gradient(180deg, rgba(244, 129, 32, 0.36) 0%, rgba(244, 129, 32, 0.24) 81%)'
                                                            : 'linear-gradient(180deg, rgba(96, 96, 96, 0.36) 0%, rgba(74, 74, 74, 0.48) 100%)',
                                                        backgroundOrigin: isActive ? 'border-box' : undefined,
                                                        backgroundClip: isActive ? 'padding-box, border-box' : undefined,
                                                        // Add gradient mask to fade border at bottom
                                                        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
                                                        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)'
                                                    }}
                                                >
                                                    <Image
                                                        src={testimonial.image}
                                                        alt="Profile Placeholder"
                                                        width={180}
                                                        height={180}
                                                        className="object-contain mb-2 -mt-6"
                                                    />

                                                    {/* Title */}
                                                    <h3 className="text-[18px] font-bold text-[#F07521] text-center mb-1 px-4 -mt-6">
                                                        {testimonial.name}
                                                    </h3>

                                                    {/* Description */}
                                                    <p className="text-white/80 text-center text-[18px] font-normal leading-relaxed px-6">
                                                        "{testimonial.quote}"
                                                    </p>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Part 3: Scroll-Spy Navigation Dots */}
                        <div className="flex flex-col gap-4 ml-6 z-20 relative">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveIndex(idx)}
                                    className="relative flex items-center justify-center"
                                    aria-label={`View testimonial ${idx + 1}`}
                                >
                                    {/* Orange ring for active state */}
                                    {idx === activeIndex && (
                                        <div
                                            className="absolute rounded-full ring-2 ring-[#F48120] animate-pulse"
                                            style={{ width: '19.76px', height: '19.76px' }}
                                        />
                                    )}

                                    {/* Dot */}
                                    <div
                                        className={`rounded-full transition-all duration-300 ${idx === activeIndex
                                            ? 'bg-[#F48120]'
                                            : 'bg-gray-400 hover:bg-gray-300'
                                            }`}
                                        style={{ width: '4.94px', height: '4.94px' }}
                                    />
                                </button>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
