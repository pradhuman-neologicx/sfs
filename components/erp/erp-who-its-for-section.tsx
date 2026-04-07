"use client"

import { useState, useEffect, Suspense } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"
import { useSearchParams } from "next/navigation"

interface PointItem {
    name: string
    icon: string
}

interface FocusButton {
    title: string
    icon: string
}

interface FeatureItem {
    title: string
    description: string
    icon: string
}

interface KeyFeature {
    url: string
}

interface KeyFeaturesSectionData {
    heading: string
    description: string
    images: KeyFeature[]
}

interface WhoItsForData {
    title: string
    points: PointItem[]
    focusButtons: FocusButton[]
    roles: {
        [key: string]: {
            title: string
            description: string
            features: FeatureItem[]
        }
    }
}

export default function ErpWhoItsForSection() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <WhoItsForContent />
        </Suspense>
    )
}

function WhoItsForContent() {
    const [data, setData] = useState<WhoItsForData | null>(null)
    const [kfData, setKfData] = useState<KeyFeaturesSectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [activeRole, setActiveRole] = useState<string>('teachers')
    const searchParams = useSearchParams()

    useEffect(() => {
        const role = searchParams.get('role')
        if (role && ['teachers', 'parents', 'admin'].includes(role)) {
            setActiveRole(role)
        }
    }, [searchParams])

    useEffect(() => {
        if (!isLoading && data && window.location.hash === '#role-selection') {
            // Small delay to ensure DOM is ready
            setTimeout(() => {
                const element = document.getElementById('role-selection');
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    }, [isLoading, data])

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true)
                const [whoResponse, kfResponse] = await Promise.all([
                    fetch("/api/who-its-for"),
                    fetch("/api/key-features-section")
                ])

                const [whoJson, kfJson] = await Promise.all([
                    whoResponse.json(),
                    kfResponse.json()
                ])

                if (whoJson?.data) {
                    setData({
                        title: whoJson.data.title,
                        points: whoJson.data.points.map((p: any) => ({
                            name: p.name,
                            icon: ensureHttpsImageUrl(p.icon)
                        })),
                        focusButtons: whoJson.data.buttons.map((b: any) => ({
                            title: b.title,
                            icon: ensureHttpsImageUrl(b.icon)
                        })),
                        roles: whoJson.data.roles,
                    })
                }

                if (kfJson?.data) {
                    setKfData(kfJson.data)
                }
            } catch (error) {
                console.error("Failed to fetch section data:", error)
            } finally {
                setIsLoading(false)
            }
        }

        fetchData()
    }, [])

    if (isLoading) {
        return (
            <section className="w-full pt-16 md:pt-24 pb-8 md:pb-12 bg-[#FAF9F6] animate-pulse">
                <div className="container mx-auto px-4 h-[300px] bg-gray-200/50 rounded-2xl"></div>
            </section>
        )
    }

    if (!data) return null

    // Split points into two columns for the header layout
    const midIndex = Math.ceil(data.points.length / 2)
    const list1 = data.points.slice(0, midIndex)
    const list2 = data.points.slice(midIndex)

    return (
        <section className="w-full pt-16 md:pt-24 pb-8 md:pb-12 bg-[#FAF9F6]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-10 w-full text-left">

                    {/* Column 1: Title */}
                    <div className="w-full lg:w-1/3 mb-8 lg:mb-0">
                        <h2 className="text-[#333333] font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight">
                            {data.title.includes("For") ? (
                                <>
                                    {data.title.split("For")[0]} <span className="text-[#F48120]">For</span>
                                </>
                            ) : (
                                data.title
                            )}
                        </h2>
                    </div>

                    {/* Divider 1 (Desktop) */}
                    <div className="hidden lg:block w-[1px] bg-[#EBE3DD] self-stretch min-h-[200px]"></div>

                    {/* Column 2 & 3 Container */}
                    <div className="w-full lg:w-2/3 flex flex-col sm:flex-row md:flex-row gap-8 lg:gap-12 text-left">
                        {/* List 1 */}
                        <div className="w-full lg:w-1/2">
                            <ul className="grid grid-cols-2 lg:flex lg:flex-col gap-x-4 gap-y-4 lg:gap-4">
                                {list1.map((item, index) => (
                                    <li key={index} className="flex items-start gap-3 sm:gap-4">
                                        <div className="flex-shrink-0 w-[14.22px] h-[14.22px] flex items-center justify-center mt-1">
                                            {item.icon && (
                                                <img
                                                    src={item.icon}
                                                    alt="check"
                                                    className="w-full h-full object-contain"
                                                />
                                            )}
                                        </div>
                                        <span className="text-[#4A4A4A] text-sm sm:text-base lg:text-[18px] font-normal">{item.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Divider 2 (Tablet & Desktop) */}
                        <div className="hidden sm:block w-[1px] bg-[#EBE3DD] self-stretch min-h-[200px]"></div>

                        {/* List 2 */}
                        <div className="w-full lg:w-1/2">
                            <ul className="grid grid-cols-2 lg:flex lg:flex-col gap-x-4 gap-y-4 lg:gap-4">
                                {list2.map((item, index) => (
                                    <li key={index} className="flex items-start gap-3 sm:gap-4">
                                        <div className="flex-shrink-0 w-[14.22px] h-[14.22px] flex items-center justify-center mt-1">
                                            {item.icon && (
                                                <img
                                                    src={item.icon}
                                                    alt="check"
                                                    className="w-full h-full object-contain"
                                                />
                                            )}
                                        </div>
                                        <span className="text-[#4A4A4A] text-sm sm:text-base lg:text-[18px] font-normal">{item.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>


                {/* Separator Line */}
                <div className="w-full h-[1px] bg-[#EBE3DD] mt-16 mb-12"></div>

                {/* Bottom Buttons */}
                <div id="role-selection" className="flex flex-col md:flex-row md:flex-wrap md:justify-center lg:flex-nowrap lg:justify-between gap-4 sm:gap-6 lg:gap-8 w-full scroll-mt-24">
                    {data.focusButtons.map((btn, index) => {
                        const getRoleKey = (title: string) => {
                            const t = title.toLowerCase();
                            if (t.includes('teacher')) return 'teachers';
                            if (t.includes('parent')) return 'parents';
                            if (t.includes('admin')) return 'admin';
                            return 'teachers';
                        }
                        const roleKey = getRoleKey(btn.title)
                        const isActive = activeRole === roleKey

                        return (
                            <button
                                key={index}
                                onClick={() => setActiveRole(roleKey)}
                                className={`relative group w-full md:w-[45%] lg:w-[32%] h-auto min-h-[88px] sm:min-h-[104px] md:order-${index + 1} lg:order-none ${isActive ? 'bg-[#F48120]' : 'bg-[#232323]'} hover:bg-[#F48120] rounded-[16px] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center px-6 sm:px-8 py-4`}
                            >
                                <div className="w-12 h-12 flex items-center justify-center mr-4">
                                    {btn.icon ? (
                                        <img src={btn.icon} alt={btn.title} className="w-full h-full object-contain" />
                                    ) : null}
                                </div>
                                <div className="flex-1 text-left">
                                    <span className="text-white text-base sm:text-[20px] font-medium leading-tight block">
                                        {btn.title}
                                    </span>
                                </div>
                                <div className={`w-10 h-10 ${isActive ? 'bg-white/20' : 'bg-[#F48120]'} group-hover:bg-white/20 transition-colors duration-300 rounded-lg flex items-center justify-center ml-4 group-hover:translate-x-1 transition-transform`}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </button>
                        )
                    })}
                </div>

                {/* Content Section Below Buttons */}
                <div className="w-full mt-16 md:mt-20">
                    {/* Title and Description */}
                    <div className="max-w-4xl mb-12">
                        <h3 className="text-[#333333] font-semibold text-xl sm:text-2xl lg:text-[32px] leading-tight mb-4">
                            {data.roles[activeRole]?.title}
                        </h3>
                        <p className="text-[#4A4A4A] font-medium text-sm sm:text-base lg:text-[18px] leading-relaxed">
                            {data.roles[activeRole]?.description}
                        </p>
                    </div>

                    {/* Feature Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6 lg:gap-10 relative">
                        {/* Vertical Separator Line (Tablet & Desktop) */}
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#EBE3DD] -translate-x-1/2"></div>

                        {(data.roles[activeRole]?.features || []).map((feature, index) => (
                            <div key={index} className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6">
                                {/* Icon Container */}
                                <div className="flex-shrink-0 w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] bg-white rounded-[16px] flex items-center justify-center shadow-lg border border-gray-100">
                                    {feature.icon && (
                                        <img src={feature.icon} alt={feature.title} className="w-[72%] h-[72%] object-contain" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-[#333333] font-medium text-sm sm:text-lg lg:text-xl mb-2 sm:mb-3">
                                        {feature.title}
                                    </h4>
                                    <p className="text-[#4A4A4A] font-normal text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Key Features Section */}
                {kfData && (
                    <div className="w-full mt-20 md:mt-24">
                        {/* Section Title and Description */}
                        <div className="mb-12">
                            <div className="flex items-center gap-4 mb-4">
                                <h2 className="text-[#333333] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight">
                                    {kfData.heading}
                                </h2>
                            </div>
                            {kfData.description && (
                                <p className="text-[#4A4A4A] font-normal text-base sm:text-lg leading-relaxed max-w-4xl">
                                    {kfData.description}
                                </p>
                            )}
                        </div>

                        {/* Features Grid - SVG Based Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                            {kfData.images.map((img, index) => (
                                <div key={index} className="relative w-full group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
                                    <div className="relative w-full aspect-[411/463] flex items-center justify-center overflow-hidden">
                                        {img.url ? (
                                            <img
                                                src={img.url}
                                                alt={`Feature card ${index + 1}`}
                                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                                onError={(e) => {
                                                    const target = e.target as HTMLImageElement;
                                                    target.style.display = 'none';
                                                }}
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                                <span className="text-gray-400">Card {index + 1}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </section>
    )
}
