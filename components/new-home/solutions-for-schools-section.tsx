"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

// --- Interfaces for Strapi Data ---
interface FeatureItem {
    icon: string
    title: string
    desc: string
}

interface TabData {
    id: string
    tabId: string // e.g. "erp", "labs"
    tabTitle: string
    centerMedia: string
    leftFeatures: FeatureItem[]
    rightFeatures: FeatureItem[]
    leftFloatingImages: string[]
    rightFloatingImages: string[]
}

interface SectionData {
    sectionTitle: string
    sectionDescription: string
    buttonText: string
    tags: string[]
    tabs: TabData[]
}

// Segmented Button Toggle Component
interface SegmentedToggleProps {
    tabs: TabData[]
    activeTabId: string
    onTabChange: (tabId: string) => void
}

function SegmentedToggle({ tabs, activeTabId, onTabChange }: SegmentedToggleProps) {
    if (!tabs || tabs.length === 0) return null

    return (
        <div className="inline-flex items-stretch rounded-t-2xl border border-gray-300 bg-white overflow-hidden">
            {tabs.map((tab, idx) => (
                <div key={tab.id} className="flex items-stretch">
                    <button
                        onClick={() => onTabChange(tab.tabId)}
                        className={`h-full flex items-center justify-center px-8 py-4 text-base font-semibold transition-colors duration-300 ${activeTabId === tab.tabId
                            ? `bg-[#F48120] text-black ${idx === 0 ? 'rounded-tl-2xl' : ''} ${idx === tabs.length - 1 ? 'rounded-tr-2xl' : ''}`
                            : 'bg-white text-black hover:bg-gray-50'
                            }`}
                    >
                        {tab.tabTitle}
                    </button>
                    {idx < tabs.length - 1 && <div className="w-[1px] bg-gray-300 self-stretch" />}
                </div>
            ))}
        </div>
    )
}

export default function SolutionsForSchoolsSection({ onTabChange }: { onTabChange?: (tabId: string) => void }) {

    const [sectionData, setSectionData] = useState<SectionData | null>(null)
    const [activeTabId, setActiveTabId] = useState<string>('')
    const [isLoading, setIsLoading] = useState(true)
    const [isMoreOpen, setIsMoreOpen] = useState(false)
    const [canLoadVideo, setCanLoadVideo] = useState(false)

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setCanLoadVideo(window.matchMedia('(min-width: 1024px)').matches)
        }, 0)

        return () => window.clearTimeout(timer)
    }, [])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("/api/solutions-for-schools")
                const json = await res.json()
                if (json?.data) {
                    setSectionData(json.data)
                    if (json.data.tabs && json.data.tabs.length > 0) {
                        const initialTabId = json.data.tabs[0].tabId
                        setActiveTabId(initialTabId)
                        if (onTabChange) onTabChange(initialTabId)
                    }
                }
            } catch (error) {
                console.error("Error fetching Solutions For Schools data:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [onTabChange])

    if (isLoading || !sectionData) {
        return (
            <section className="w-full bg-white py-16 lg:py-24">
                <div className="max-w-[1280px] mx-auto px-6 text-center flex flex-col items-center gap-12">
                    {/* Part 1: Title/Desc skeleton — matches real "flex flex-col space-y-6 max-w-3xl" */}
                    <div className="flex flex-col space-y-6 max-w-3xl w-full">
                        <div className="h-12 w-64 bg-gray-200 mx-auto rounded animate-pulse"></div>
                        <div className="h-6 w-96 max-w-full bg-gray-100 mx-auto rounded animate-pulse"></div>
                    </div>

                    {/* Part 2: Toggle skeleton — matches real "flex justify-center pt-2 relative z-30" */}
                    <div className="flex justify-center pt-2 relative z-30">
                        <div className="inline-flex items-stretch rounded-t-2xl border border-gray-300 bg-white overflow-hidden animate-pulse">
                            <div className="h-12 w-28 sm:w-32 bg-gray-200"></div>
                            <div className="w-[1px] bg-gray-300 self-stretch"></div>
                            <div className="h-12 w-28 sm:w-32 bg-gray-100"></div>
                        </div>
                    </div>

                    {/* Part 3: Grid skeleton — matches real "w-full mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6 items-start relative" */}
                    <div className="w-full mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6 items-start relative">
                        {/* Col 1: Left features placeholder */}
                        <div className="flex flex-col space-y-6 text-left z-10 self-start pt-2 lg:pt-4 order-1 lg:order-none animate-pulse">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-24 bg-gray-200 rounded"></div>
                                    <div className="h-3 w-full bg-gray-100 rounded"></div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-24 bg-gray-200 rounded"></div>
                                    <div className="h-3 w-full bg-gray-100 rounded"></div>
                                </div>
                            </div>
                        </div>
                        {/* Col 2: Floating card placeholder (hidden on mobile) */}
                        <div className="hidden lg:block relative h-full"></div>
                        {/* Col 3: Center media placeholder */}
                        <div className="col-span-1 lg:col-span-1 flex justify-center items-center z-20 self-start order-2 lg:order-none w-full my-4 lg:my-0">
                            <div className="relative w-[220px] h-[440px] sm:w-[280px] sm:h-[560px] lg:w-[320px] lg:h-[640px] bg-gray-100 rounded-3xl animate-pulse"></div>
                        </div>
                        {/* Col 4: Floating card placeholder (hidden on mobile) */}
                        <div className="hidden lg:block relative h-full"></div>
                        {/* Col 5: Right features placeholder */}
                        <div className="flex flex-col space-y-6 lg:text-right text-left z-10 lg:items-end items-start self-start pt-2 lg:pt-4 order-5 lg:order-none animate-pulse">
                            <div className="flex items-start gap-4 lg:flex-row-reverse flex-row">
                                <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-24 bg-gray-200 rounded"></div>
                                    <div className="h-3 w-full bg-gray-100 rounded"></div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 lg:flex-row-reverse flex-row">
                                <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-24 bg-gray-200 rounded"></div>
                                    <div className="h-3 w-full bg-gray-100 rounded"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Part 4: Gradient overlay — matches real structure */}
                    <div className="w-full relative z-20 -mt-20 pt-20 pb-10 flex flex-col items-center justify-end"
                        style={{ background: 'linear-gradient(to bottom, rgba(209, 202, 184, 0) 0%, rgba(209, 202, 184, 0.9) 100%)' }}>
                        <div className="w-[252px] h-10 bg-gray-300/50 rounded-xl animate-pulse"></div>
                    </div>
                </div>
            </section>
        )
    }

    // Select content based on active tab
    const tabs = sectionData.tabs || []
    const currentContent = tabs.find(tab => tab.tabId === activeTabId) || tabs[0]

    // Safety check in case there are no tabs connected
    if (!currentContent) {
        return null;
    }

    return (
        <section className="w-full bg-white py-16 lg:py-24">
            <div className="max-w-[1280px] mx-auto px-6 text-center flex flex-col items-center gap-12">

                {/* Part 1: Content (Title/Desc) */}
                <div className="flex flex-col space-y-6 max-w-3xl">
                    <h2
                        className="font-montserrat font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] text-black leading-tight lg:leading-[100%] tracking-normal text-center capitalize"
                        dangerouslySetInnerHTML={{ __html: sectionData.sectionTitle.replace(/\b(for|For)\b/gi, '<span class="text-[#E05300]">$1</span>') }}
                    />
                    <p className="font-montserrat font-medium text-sm sm:text-base md:text-xl lg:text-[24px] text-[#4A4A4A] leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle">
                        {sectionData.sectionDescription}
                    </p>
                </div>

                {/* Part 2: Navigation - Segmented Toggle */}
                <div className="flex justify-center pt-2 relative z-30">
                    <SegmentedToggle
                        tabs={tabs}
                        activeTabId={activeTabId}
                        onTabChange={(id) => {
                            setActiveTabId(id)
                            if (onTabChange) onTabChange(id)
                        }}
                    />
                </div>

                {/* Part 3: Feature Complex Layout - 5 Columns */}
                <div className="w-full mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6 items-start relative">

                    {/* Col 1: Left Features */}
                    <div className="flex flex-col space-y-6 text-left z-10 self-start pt-2 lg:pt-4 transition-transform duration-500 order-1 lg:order-none">
                        {currentContent.leftFeatures && currentContent.leftFeatures.map((feature, i) => (
                            <div
                                key={`left-${i}`}
                                className="flex items-start gap-4 group"
                            >
                                <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 mt-1">
                                    {(feature.icon && feature.icon !== '') ? (
                                        <Image
                                            src={feature.icon}
                                            alt={feature.title}
                                            width={20}
                                            height={20}
                                            className="w-5 h-5"
                                        />
                                    ) : (
                                        <div className="w-5 h-5 bg-gray-200 rounded-full" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-montserrat font-extrabold text-gray-900 text-base mb-1">{feature.title}</h3>
                                    <p className="font-montserrat font-medium text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Col 2: Decorative Floating Card 1 */}
                    {currentContent.leftFloatingImages && currentContent.leftFloatingImages.length > 0 && (
                        <div className="hidden lg:block relative h-full order-3 lg:order-none w-full lg:w-auto">
                            <div className="lg:absolute top-0 left-0 flex lg:flex-col flex-row justify-center items-center gap-4 lg:gap-8 w-full pt-0 lg:pt-10 z-0">
                                {/* Image 1: Hand Raise 1 */}
                                <div className="relative w-24 h-24 lg:w-32 lg:h-32 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src={currentContent.leftFloatingImages[0]}
                                        alt="Floating Image 1"
                                        fill
                                        sizes="128px"
                                        className="object-contain drop-shadow-xl"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Image 2: Hand Raise 3 */}
                                <div className="relative w-24 h-24 lg:w-32 lg:h-32 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src={currentContent.leftFloatingImages[1]}
                                        alt="Floating Image 2"
                                        fill
                                        sizes="128px"
                                        className="object-contain drop-shadow-xl"
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Col 3: Center Media (Mobile Mockup / Robot Arm) */}
                    <div className={`${activeTabId !== tabs[0]?.tabId ? 'col-span-1 lg:col-span-3' : 'col-span-1 lg:col-span-1'} flex justify-center items-center z-20 self-start transition-all duration-500 order-2 lg:order-none w-full my-4 lg:my-0`}>
                        {activeTabId !== tabs[0]?.tabId ? (
                            <div className="w-full flex justify-center items-center py-2 lg:py-0">
                                {currentContent.centerMedia && currentContent.centerMedia !== '' ? (
                                    /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(currentContent.centerMedia) ? (
                                        <>
                                        <video
                                            key={currentContent.centerMedia}
                                            src={canLoadVideo ? currentContent.centerMedia : undefined}
                                            autoPlay
                                            muted
                                            playsInline
                                            preload="none"
                                            onEnded={(e) => {
                                                const video = e.currentTarget;
                                                video.pause();
                                                if (video.duration) {
                                                    video.currentTime = video.duration;
                                                }
                                            }}
                                            className="hidden max-w-full max-h-[280px] sm:max-h-[380px] lg:block lg:max-h-[480px] w-auto h-auto object-contain rounded-xl scale-100 lg:scale-[1.3]"
                                        />
                                        <div className="flex aspect-video w-full max-w-[700px] items-center justify-center rounded-3xl bg-gradient-to-br from-orange-50 to-gray-100 text-center text-sm font-semibold text-gray-500 lg:hidden">
                                            Explore our school solutions
                                        </div>
                                        </>
                                    ) : (
                                        <Image
                                            src={currentContent.centerMedia}
                                            alt="Demo"
                                            width={850}
                                            height={480}
                                            className="max-w-full max-h-[280px] sm:max-h-[380px] lg:max-h-[480px] w-auto h-auto object-contain rounded-xl scale-100 lg:scale-[1.3]"
                                            loading="lazy"
                                        />
                                    )
                                ) : (
                                    <div className="w-full max-w-[700px] aspect-video bg-gray-100 rounded-3xl" />
                                )}
                            </div>
                        ) : (
                            <div className="relative w-[220px] h-[440px] sm:w-[280px] sm:h-[560px] lg:w-[320px] lg:h-[640px] mt-0 lg:-mt-32 transition-all duration-500">
                                {currentContent.centerMedia && currentContent.centerMedia !== '' ? (
                                    /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(currentContent.centerMedia) ? (
                                        <>
                                        <video
                                            key={currentContent.centerMedia}
                                            src={canLoadVideo ? currentContent.centerMedia : undefined}
                                            autoPlay
                                            muted
                                            playsInline
                                            preload="none"
                                            onEnded={(e) => {
                                                const video = e.currentTarget;
                                                video.pause();
                                                if (video.duration) {
                                                    video.currentTime = video.duration;
                                                }
                                            }}
                                            className="hidden w-full h-full object-contain lg:block"
                                            style={{ mixBlendMode: 'multiply' }}
                                        />
                                        <div className="flex h-full w-full items-center justify-center rounded-3xl bg-gradient-to-br from-orange-50 to-gray-100 text-center text-sm font-semibold text-gray-500 lg:hidden">
                                            Explore our school solutions
                                        </div>
                                        </>
                                    ) : (
                                        <Image
                                            src={currentContent.centerMedia}
                                            alt="Demo"
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 800px"
                                            className="object-contain"
                                            style={{ mixBlendMode: 'multiply' }}
                                            loading="lazy"
                                        />
                                    )
                                ) : (
                                    <div className="w-full h-full bg-gray-100 rounded-3xl" />
                                )}
                            </div>
                        )}
                    </div>

                    {/* Col 4: Decorative Floating Card 2 */}
                    {currentContent.rightFloatingImages && currentContent.rightFloatingImages.length > 0 && (
                        <div className="hidden lg:block relative h-full order-4 lg:order-none w-full lg:w-auto">
                            <div className="lg:absolute top-0 right-0 flex lg:flex-col flex-row justify-center items-center gap-4 lg:gap-8 w-full pt-0 lg:pt-10 z-0">
                                {/* Image 1: Hand Raise 2 */}
                                <div className="relative w-24 h-24 lg:w-32 lg:h-32 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src={currentContent.rightFloatingImages[0]}
                                        alt="Floating Image 3"
                                        fill
                                        sizes="128px"
                                        className="object-contain drop-shadow-xl"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Image 2: Hand Raise 4 */}
                                <div className="relative w-24 h-24 lg:w-32 lg:h-32 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src={currentContent.rightFloatingImages[1]}
                                        alt="Floating Image 4"
                                        fill
                                        sizes="128px"
                                        className="object-contain drop-shadow-xl"
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Col 5: Right Features */}
                    <div className="flex flex-col space-y-6 lg:text-right text-left z-10 lg:items-end items-start self-start pt-2 lg:pt-4 transition-transform duration-500 order-5 lg:order-none">
                        {currentContent.rightFeatures && currentContent.rightFeatures.map((feature, i) => (
                            <div key={`right-${i}`} className="flex items-start gap-4 lg:flex-row-reverse flex-row group">
                                <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 mt-1">
                                    {(feature.icon && feature.icon !== '') ? (
                                        <Image
                                            src={feature.icon}
                                            alt={feature.title}
                                            width={20}
                                            height={20}
                                            className="w-5 h-5"
                                        />
                                    ) : (
                                        <div className="w-5 h-5 bg-gray-200 rounded-full" />
                                    )}
                                </div>
                                <div className="flex-1 lg:text-right text-left">
                                    <h3 className="font-montserrat font-extrabold text-gray-900 text-base mb-1">{feature.title}</h3>
                                    <p className="font-montserrat font-medium text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Part 4: More to Come Section with Gradient Overlay */}
                <div className="w-full relative z-20 -mt-20 pt-20 pb-10 flex flex-col items-center justify-end"
                    style={{ background: 'linear-gradient(to bottom, rgba(209, 202, 184, 0) 0%, rgba(209, 202, 184, 0.9) 100%)' }}>

                    <div
                        className="flex flex-col items-center gap-8 w-full"
                        onMouseEnter={() => setIsMoreOpen(true)}
                        onMouseLeave={() => setIsMoreOpen(false)}
                    >
                        {/* Dark Pill Button */}
                        <div
                            className="w-[252px] text-center bg-black/90 backdrop-blur-md text-[#F48120] px-8 py-3 rounded-xl text-sm font-bold shadow-2xl border border-white/10 transform hover:scale-105 transition-transform cursor-pointer select-none"
                        >
                            {sectionData.buttonText}
                        </div>

                        {isMoreOpen && sectionData.tags && sectionData.tags.length > 0 && (
                            <>
                                {/* Feature Tags */}
                                <div className="flex flex-wrap justify-center gap-4 px-4 animate-in fade-in slide-in-from-top-4 duration-300">
                                    {sectionData.tags.slice(0, Math.ceil(sectionData.tags.length / 2)).map((tag, i) => (
                                        <div key={`tag1-${i}`} className="bg-white/40 backdrop-blur-md px-6 py-3 rounded-xl text-gray-900 text-sm font-semibold shadow-lg border border-white/60 hover:bg-white/60 transition-colors duration-300">
                                            {tag}
                                        </div>
                                    ))}
                                </div>

                                {/* Second Row of Tags */}
                                <div className="flex flex-wrap justify-center gap-4 px-4 animate-in fade-in slide-in-from-top-4 duration-300 delay-75">
                                    {sectionData.tags.slice(Math.ceil(sectionData.tags.length / 2)).map((tag, i) => (
                                        <div key={`tag2-${i}`} className="bg-white/40 backdrop-blur-md px-6 py-3 rounded-xl text-gray-900 text-sm font-semibold shadow-lg border border-white/60 hover:bg-white/60 transition-colors duration-300">
                                            {tag}
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>

            </div>
        </section>
    )
}
