"use client"

import Image from "next/image"
import { useState, useEffect, useCallback } from "react"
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

export default function VouchingSection() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [cardsToShow, setCardsToShow] = useState(3)
    const [sectionData, setSectionData] = useState<SectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null)
    const [activeCardId, setActiveCardId] = useState<number | null>(null)
    const [isPaused, setIsPaused] = useState(false)

    // Touch swipe states
    const [touchStart, setTouchStart] = useState<number | null>(null)
    const [touchEnd, setTouchEnd] = useState<number | null>(null)

    const minSwipeDistance = 40

    // Handle responsive cards count:
    // Mobile (< 768px): 1 card
    // Tablet & Laptop (768px - 1279px): 2 cards
    // Desktop (>= 1280px): 3 cards
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth
            if (width < 768) {
                setCardsToShow(1)
            } else if (width < 1280) {
                setCardsToShow(2)
            } else {
                setCardsToShow(3)
            }
        }

        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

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

    const testimonials = sectionData?.testimonials || []
    const maxIndex = Math.max(0, testimonials.length - cardsToShow)

    // Adjust currentIndex when cardsToShow changes or testimonials update
    useEffect(() => {
        if (currentIndex > maxIndex) {
            setCurrentIndex(maxIndex)
        }
    }, [cardsToShow, maxIndex, currentIndex])

    // Navigation functions
    const handleNext = useCallback(() => {
        setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1))
    }, [maxIndex])

    const handlePrev = useCallback(() => {
        setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1))
    }, [maxIndex])

    // Auto change slider every 10 seconds (10000ms)
    useEffect(() => {
        if (!testimonials.length || isPaused) return

        const timer = setInterval(() => {
            handleNext()
        }, 10000)

        return () => clearInterval(timer)
    }, [testimonials.length, isPaused, handleNext])

    // Touch handlers for mobile / tablet swiping
    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchEnd(null)
        setTouchStart(e.targetTouches[0].clientX)
    }

    const handleTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX)
    }

    const handleTouchEnd = () => {
        if (!touchStart || !touchEnd) return
        const distance = touchStart - touchEnd
        const isLeftSwipe = distance > minSwipeDistance
        const isRightSwipe = distance < -minSwipeDistance

        if (isLeftSwipe) {
            handleNext()
        } else if (isRightSwipe) {
            handlePrev()
        }
    }

    if (isLoading || !sectionData) {
        return (
            <section className="w-full bg-[#4A4A4A] py-16 lg:py-24 overflow-hidden min-h-[600px] flex items-center justify-center">
                <div className="container mx-auto px-4 lg:px-8 text-center animate-pulse">
                    <div className="h-10 w-64 bg-gray-600/50 mx-auto rounded mb-4"></div>
                    <div className="h-6 w-96 bg-gray-600/30 mx-auto rounded"></div>
                </div>
            </section>
        )
    }

    const cardStyle = (isActive: boolean, isMobile: boolean) => ({
        minHeight: isMobile ? '330px' : `${CARD_HEIGHT}px`,
        border: '1px solid transparent',
        backgroundImage: isActive
            ? 'linear-gradient(180deg, rgba(244, 129, 32, 0.15) 0%, rgba(35, 31, 32, 0) 100%), linear-gradient(#4A4A4A, #4A4A4A), linear-gradient(180deg, #F48120 0%, #545656 80.8%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.075) 0%, rgba(35, 31, 32, 0) 100%), linear-gradient(#4A4A4A, #4A4A4A), linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(84, 86, 86, 0) 100%)',
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, padding-box, border-box',
    })

    const totalDots = maxIndex + 1

    return (
        <section className="w-full bg-[#4A4A4A] py-10 sm:py-14 md:py-16 lg:py-24 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header (Centered at top) */}
                <div className="flex flex-col items-center justify-center text-center z-10 w-full mb-8 sm:mb-12 lg:mb-16">
                    <h2
                        className="font-montserrat font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-tight lg:leading-[100%] tracking-normal text-center capitalize w-full max-w-[90vw] sm:max-w-[480px] lg:max-w-[550px] text-white mb-3 sm:mb-4 xl:mb-6 mx-auto"
                        dangerouslySetInnerHTML={{
                            __html: (sectionData.sectionTitle || "").replace(/\b(for|For)\b/gi, '<span class="text-[#F48120]">$1</span>')
                        }}
                    />
                    <p className="font-montserrat font-medium text-sm sm:text-base md:text-xl lg:text-[24px] leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle text-white w-full max-w-[90vw] sm:max-w-[646px] mx-auto mt-3 sm:mt-4 lg:mt-6">
                        {sectionData.sectionDescription}
                    </p>
                </div>

                {/* Carousel Container */}
                <div
                    className="relative w-full max-w-[1280px] mx-auto"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => {
                        setIsPaused(false)
                        setActiveCardId(null)
                    }}
                >
                    {/* Slider Viewport */}
                    <div
                        className="overflow-hidden w-full py-6 px-1"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <div
                            className="flex"
                            style={{
                                width: `${(testimonials.length / cardsToShow) * 100}%`,
                                transform: `translateX(-${currentIndex * (100 / testimonials.length)}%)`,
                                transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)'
                            }}
                        >
                            {testimonials.map((testimonial, idx) => {
                                const isCardActive = activeCardId !== null
                                    ? activeCardId === testimonial.id
                                    : idx === currentIndex

                                return (
                                    <div
                                        key={testimonial.id}
                                        style={{ width: `${100 / testimonials.length}%` }}
                                        className="flex justify-center items-center px-2 sm:px-3 lg:px-4"
                                    >
                                        <div
                                            onClick={() => setActiveCardId(testimonial.id)}
                                            onMouseEnter={() => setActiveCardId(testimonial.id)}
                                            className={`flex-shrink-0 rounded-[24px] flex flex-col items-center pt-6 sm:pt-8 pb-4 transition-all duration-300 ease-out cursor-pointer w-full max-w-[380px] lg:max-w-none ${isCardActive ? 'scale-100 shadow-2xl' : 'scale-95 opacity-90'}`}
                                            style={{
                                                ...cardStyle(isCardActive, cardsToShow === 1)
                                            }}
                                        >
                                            {testimonial.image && testimonial.image !== "" ? (
                                                <Image
                                                    src={testimonial.image}
                                                    alt={testimonial.name || "Profile Placeholder"}
                                                    width={100}
                                                    height={100}
                                                    className={`object-cover mb-3 -mt-6 rounded-[100px] w-[80px] h-[80px] sm:w-[90px] sm:h-[90px] lg:w-[100px] lg:h-[100px] border-2 transition-colors duration-300 ${isCardActive ? 'border-[#F48120]' : 'border-transparent'}`}
                                                />
                                            ) : (
                                                <div className={`w-[80px] h-[80px] sm:w-[90px] sm:h-[90px] lg:w-[100px] lg:h-[100px] bg-gray-200 rounded-[100px] mb-3 -mt-6 flex items-center justify-center border-2 transition-colors duration-300 ${isCardActive ? 'border-[#F48120]' : 'border-transparent'}`} />
                                            )}

                                            <h3 className="font-montserrat font-semibold text-[15px] sm:text-[16px] lg:text-[18px] leading-[110%] tracking-normal text-[#DDC28B] text-center w-full mx-auto mb-2 px-3 sm:px-4">
                                                {testimonial.name}
                                                {testimonial.designation && (
                                                    <span className="block font-medium text-[13px] sm:text-[14px] lg:text-[16px] leading-[20px] lg:leading-[24px] mt-1 text-white">
                                                        {testimonial.designation}
                                                    </span>
                                                )}
                                                {testimonial.branch && (
                                                    <span className="block font-normal italic text-[12px] sm:text-[13px] lg:text-[14px] leading-[20px] lg:leading-[24px] text-white">
                                                        {testimonial.branch}
                                                    </span>
                                                )}
                                            </h3>

                                            <p
                                                className="text-white/80 text-center text-[12px] sm:text-[13px] lg:text-[14px] font-normal leading-relaxed px-3 sm:px-4 mb-3"
                                                style={{
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: 5,
                                                    WebkitBoxOrient: 'vertical',
                                                    overflow: 'hidden'
                                                }}
                                            >
                                                &quot;{testimonial.quote}&quot;
                                            </p>

                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    setSelectedTestimonial(testimonial)
                                                }}
                                                className="text-[#F48120] text-xs sm:text-sm font-semibold hover:underline mt-auto mb-4 sm:mb-6 lg:mb-8 z-20"
                                            >
                                                Read More
                                            </button>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Pagination Dots (Always visible when testimonials > 1) */}
                    {testimonials.length > 1 && (
                        <div className="flex flex-row justify-center items-center gap-4 mt-8 sm:mt-10 z-20 w-full h-8">
                            {testimonials.map((t, dotIdx) => {
                                const isDotActive = activeCardId !== null
                                    ? activeCardId === t.id
                                    : dotIdx === currentIndex

                                return (
                                    <button
                                        key={t.id || dotIdx}
                                        onClick={() => {
                                            setActiveCardId(t.id)
                                            const targetSlide = Math.min(dotIdx, maxIndex)
                                            setCurrentIndex(targetSlide)
                                        }}
                                        className="relative flex items-center justify-center cursor-pointer"
                                        aria-label={`Go to slide ${dotIdx + 1}`}
                                        style={{ width: '24px', height: '24px' }}
                                    >
                                        {isDotActive && (
                                            <div
                                                className="absolute rounded-full border-2 border-[#F48120] transition-all duration-300"
                                                style={{ width: '22px', height: '22px' }}
                                            />
                                        )}
                                        <div
                                            className={`rounded-full transition-all duration-300 ${isDotActive ? 'bg-[#F48120] w-[7px] h-[7px]' : 'bg-[#A6A6A6] hover:bg-gray-300 w-[6px] h-[6px]'}`}
                                        />
                                    </button>
                                )
                            })}
                        </div>
                    )}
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
