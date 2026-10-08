"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import Image from "next/image"

interface TabContent {
    id: number
    tabTitle: string
    title: string
    description: string
    gifUrl: string
}

interface SectionData {
    sectionTitle: string
    sectionDescription: string
    tabs: TabContent[]
}

export default function WhyGoForUsSection({ initialData }: { initialData?: SectionData | null }) {
    const [sectionData, setSectionData] = useState<SectionData | null>(initialData || null)
    const [activeTabId, setActiveTabId] = useState<number | null>(initialData?.tabs?.[0]?.id ?? null)
    const [isLoading, setIsLoading] = useState(!initialData)

    const containerRef = useRef<HTMLDivElement | null>(null)
    const tabRefs = useRef<{ [key: number]: HTMLButtonElement | null }>({})

    useEffect(() => {
        if (initialData) return // Skip fetch if server already provided data

        const fetchData = async () => {
            try {
                const res = await fetch("/api/why-go-for-us")
                const json = await res.json()
                if (json?.data) {
                    setSectionData(json.data)
                    if (json.data.tabs && json.data.tabs.length > 0) {
                        setActiveTabId(json.data.tabs[0].id)
                    }
                }
            } catch (error) {
                console.error("Error fetching WhyGoForUs data:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [initialData])

    const tabs = useMemo(() => sectionData?.tabs || [], [sectionData?.tabs])
    const activeIndex = tabs.findIndex(item => item.id === activeTabId)
    const activeContent = tabs[activeIndex]

    // Auto rotate tabs every 5 seconds
    useEffect(() => {
        if (tabs.length <= 1) return

        const interval = setInterval(() => {
            setActiveTabId((prevId) => {
                const currIndex = tabs.findIndex(item => item.id === prevId)
                const nextIndex = (currIndex + 1) % tabs.length
                return tabs[nextIndex].id
            })
        }, 5000)

        return () => clearInterval(interval)
    }, [tabs])

    // Auto scroll tab container so active tab is always centered and visible (requestAnimationFrame avoids forced reflow)
    useEffect(() => {
        if (activeTabId === null) return
        const activeEl = tabRefs.current[activeTabId]
        const containerEl = containerRef.current
        if (activeEl && containerEl) {
            const rafId = requestAnimationFrame(() => {
                const tabOffsetLeft = activeEl.offsetLeft
                const tabWidth = activeEl.offsetWidth
                const containerWidth = containerEl.offsetWidth
                const targetScrollLeft = tabOffsetLeft - (containerWidth / 2) + (tabWidth / 2)
                containerEl.scrollTo({
                    left: targetScrollLeft,
                    behavior: "smooth"
                })
            })
            return () => cancelAnimationFrame(rafId)
        }
    }, [activeTabId])

    const handlePrev = () => {
        if (tabs.length === 0) return
        const prevIndex = (activeIndex - 1 + tabs.length) % tabs.length
        setActiveTabId(tabs[prevIndex].id)
    }

    const handleNext = () => {
        if (tabs.length === 0) return
        const nextIndex = (activeIndex + 1) % tabs.length
        setActiveTabId(tabs[nextIndex].id)
    }

    if (isLoading || !sectionData || tabs.length === 0) {
        return (
            <section className="w-full bg-white py-16 lg:py-24">
                <div className="container mx-auto px-4 lg:px-8">
                    {/* Skeleton matches real layout structure exactly to prevent CLS */}
                    <div className="text-center mb-16">
                        <div className="animate-pulse">
                            <div className="h-12 w-64 bg-gray-200 rounded mx-auto mb-6"></div>
                            <div className="h-6 w-96 max-w-full bg-gray-100 rounded mx-auto"></div>
                        </div>
                    </div>
                    <div className="flex justify-center mb-16">
                        <div className="flex gap-4 animate-pulse">
                            <div className="h-10 w-32 bg-gray-200 rounded-lg"></div>
                            <div className="h-10 w-32 bg-gray-100 rounded-lg hidden sm:block"></div>
                            <div className="h-10 w-32 bg-gray-100 rounded-lg hidden sm:block"></div>
                        </div>
                    </div>
                    {/* LCP-critical: Render the banner background immediately even during loading */}
                    <div
                        className="relative w-full max-w-[1440px] mx-auto overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat min-h-[600px] md:min-h-[500px] lg:h-[513px]"
                        style={{ backgroundImage: "url('/images/banner vector.svg')" }}
                    >
                        <div className="animate-pulse p-12">
                            <div className="h-10 w-72 bg-gray-200/50 rounded mb-4"></div>
                            <div className="h-6 w-96 max-w-full bg-gray-100/50 rounded"></div>
                        </div>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section className="w-full bg-white py-16 lg:py-24">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Part 1: Header Section */}
                <div className="text-center mb-16">
                    <h2
                        className="font-montserrat font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] text-gray-900 leading-tight lg:leading-[100%] tracking-normal text-center capitalize mb-6"
                        dangerouslySetInnerHTML={{ __html: sectionData.sectionTitle.replace(/\b(For|for)\b/g, '<span class="text-[#E05300]">$1</span>') }}
                    />
                    <p
                        className="font-montserrat font-medium text-sm sm:text-base md:text-xl lg:text-[24px] text-gray-600 leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle max-w-3xl mx-auto"
                        dangerouslySetInnerHTML={{ __html: sectionData.sectionDescription }}
                    />
                </div>

                {/* Part 2: Tab Controller */}
                <div className="w-full mb-16 relative z-10">
                    <div
                        ref={containerRef}
                        className="flex flex-nowrap overflow-x-auto gap-4 pb-4 scrollbar-hide no-scrollbar max-w-full w-max mx-auto scroll-smooth"
                    >
                        {tabs.map((item) => {
                            const isActive = activeTabId === item.id
                            return (
                                <button
                                    key={item.id}
                                    ref={(el) => { tabRefs.current[item.id] = el }}
                                    onClick={() => setActiveTabId(item.id)}
                                    className={`
                                        relative px-6 py-3 text-sm font-semibold uppercase tracking-wide
                                        transition-all duration-300 rounded-lg border whitespace-nowrap min-w-[120px] shrink-0
                                        ${isActive
                                            ? "border-[#F48120] text-[#E05300] bg-white shadow-sm after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-8 after:border-t-[#F48120] after:border-transparent after:pointer-events-none"
                                            : "border-gray-100 text-gray-500 bg-white hover:border-gray-200 hover:text-gray-700"
                                        }
                                    `}
                                >
                                    {item.tabTitle}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Part 3: Dynamic Content Banner */}
                <div
                    className="relative w-full max-w-[1440px] mx-auto overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat min-h-[600px] md:min-h-[500px] lg:h-[513px] h-auto shadow-lg"
                    style={{ backgroundImage: "url('/images/banner vector.svg')" }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 h-full px-6 md:px-12 py-12 lg:py-0">
                        {/* Left Column - Dynamic Content */}
                        <div className="flex flex-col justify-center h-full px-6 py-8 md:pl-16 lg:pl-32 lg:py-0">
                            <div className="max-w-xl animate-fade-in transition-all duration-300">
                                <h3
                                    className="font-montserrat font-extrabold text-2xl md:text-3xl lg:text-[40px] leading-tight text-black"
                                    dangerouslySetInnerHTML={{ __html: activeContent.title }}
                                />
                                <p className="font-montserrat font-medium text-base md:text-xl lg:text-[24px] text-gray-600 mt-6 leading-relaxed">
                                    {activeContent.description}
                                </p>
                            </div>
                        </div>

                        {/* Right Column - Dynamic GIF */}
                        <div className="relative flex items-center justify-center min-h-[300px] md:min-h-[400px]">
                            <div className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center p-4">
                                {activeContent.gifUrl && (
                                    <Image
                                        src={activeContent.gifUrl}
                                        alt={`${activeContent.tabTitle} animation`}
                                        fill
                                        sizes="(max-width: 640px) 300px, (max-width: 1024px) 384px, 450px"
                                        className="object-contain mix-blend-multiply"
                                        style={{ mixBlendMode: 'multiply' }}
                                        priority={activeIndex === 0}
                                        unoptimized
                                    />
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={handlePrev}
                        className="absolute left-2 md:left-4 lg:left-8 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center z-20 hover:scale-110 transition-transform cursor-pointer"
                    >
                        <Image
                            src="/images/left.svg"
                            alt="Previous"
                            width={30}
                            height={18}
                            className="w-4 h-3 md:w-[29.73px] md:h-[17.47px]"
                        />
                    </button>
                    <button
                        onClick={handleNext}
                        className="absolute right-2 md:right-4 lg:right-8 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center z-20 hover:scale-110 transition-transform cursor-pointer"
                    >
                        <Image
                            src="/images/Righ.svg"
                            alt="Next"
                            width={30}
                            height={18}
                            className="w-4 h-3 md:w-[29.73px] md:h-[17.47px]"
                        />
                    </button>
                </div>
            </div>
        </section>
    )
}
