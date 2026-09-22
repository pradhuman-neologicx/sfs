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
        if (role && ['teachers', 'parents', 'admin', 'management'].includes(role)) {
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
        <section className="w-full pt-10 sm:pt-16 md:pt-24 pb-10 sm:pb-14 md:pb-16 bg-[#FAF9F6]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-10 w-full text-left">

                    {/* Column 1: Title */}
                    <div className="w-full lg:w-1/3 mb-2 sm:mb-4 lg:mb-0">
                        <h2 className="text-[#333333] font-bold text-2xl sm:text-3xl md:text-4xl lg:text-[44px] leading-tight sm:leading-snug lg:leading-tight">
                            {data.title.includes("For") ? (
                                <>
                                    {data.title.split("For")[0]} <span className="text-[#F48120]">For</span>
                                </>
                            ) : (
                                data.title
                            )}
                        </h2>
                    </div>

                    {/* Divider 1 (Desktop Vertical) */}
                    <div className="hidden lg:block w-[1px] bg-[#EBE3DD] self-stretch min-h-[180px]"></div>
                    {/* Divider 1 (Mobile Horizontal) */}
                    <div className="block lg:hidden w-full h-[1px] bg-[#EBE3DD] my-1 sm:my-2"></div>

                    {/* Column 2 & 3 Container */}
                    <div className="w-full lg:w-2/3 flex flex-col sm:flex-row gap-6 sm:gap-8 lg:gap-12 text-left">
                        {/* List 1 */}
                        <div className="w-full sm:w-1/2">
                            <ul className="flex flex-col gap-3 sm:gap-4">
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
                                        <span className="text-[#4A4A4A] text-sm sm:text-base lg:text-[18px] font-normal leading-snug">{item.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Divider 2 (Tablet & Desktop Vertical) */}
                        <div className="hidden sm:block w-[1px] bg-[#EBE3DD] self-stretch min-h-[160px]"></div>
                        {/* Divider 2 (Mobile Horizontal) */}
                        <div className="block sm:hidden w-full h-[1px] bg-[#EBE3DD] my-1"></div>

                        {/* List 2 */}
                        <div className="w-full sm:w-1/2">
                            <ul className="flex flex-col gap-3 sm:gap-4">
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
                                        <span className="text-[#4A4A4A] text-sm sm:text-base lg:text-[18px] font-normal leading-snug">{item.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Separator Line */}
                <div className="w-full h-[1px] bg-[#EBE3DD] my-8 sm:my-12 lg:my-16"></div>

                {/* Bottom Role Selection Buttons */}
                <div id="role-selection" className="grid grid-cols-1 sm:grid-cols-2 xl:flex xl:flex-row xl:justify-between gap-4 sm:gap-5 xl:gap-6 w-full scroll-mt-24">
                    {data.focusButtons.map((btn, index) => {
                        const getRoleKey = (title: string) => {
                            const t = title.toLowerCase();
                            if (t.includes('teacher')) return 'teachers';
                            if (t.includes('parent')) return 'parents';
                            if (t.includes('admin')) return 'admin';
                            if (t.includes('management')) return 'management';
                            return 'teachers';
                        }
                        const roleKey = getRoleKey(btn.title)
                        const isActive = activeRole === roleKey

                        return (
                            <button
                                key={index}
                                onClick={() => setActiveRole(roleKey)}
                                className={`relative group w-full xl:w-[308px] xl:flex-none min-h-[96px] sm:min-h-[104px] xl:h-[112px] ${
                                    isActive ? 'bg-[#F48120]' : 'bg-[#232323]'
                                } hover:bg-[#F48120] rounded-[8px] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center p-4 sm:p-5 xl:p-[24px] gap-2.5 sm:gap-3 xl:gap-[10px] cursor-pointer`}
                            >
                                <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center flex-shrink-0">
                                    {btn.icon ? (
                                        <img 
                                            src={ensureHttpsImageUrl(btn.icon)} 
                                            alt={btn.title} 
                                            className={`w-full h-full object-contain ${!isActive && 'brightness-0 invert'} group-hover:brightness-100 group-hover:invert-0 transition-all duration-300`} 
                                        />
                                    ) : (
                                        <div className="w-8 h-8 rounded-full bg-white/20"></div>
                                    )}
                                </div>
                                <span className="text-white font-medium text-sm sm:text-base xl:text-[16px] leading-tight text-left flex-grow pr-8 line-clamp-2">
                                    {btn.title}
                                </span>
                                <div className="absolute right-4 sm:right-5 xl:right-[24px] top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors flex-shrink-0">
                                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </button>
                        )
                    })}
                </div>

                {/* Content Section Below Buttons */}
                <div className="w-full mt-10 sm:mt-14 lg:mt-20">
                    {/* Title and Description */}
                    <div className="max-w-4xl mb-8 sm:mb-10 lg:mb-12">
                        <h3 className="text-[#333333] font-semibold text-xl sm:text-2xl lg:text-[32px] leading-tight mb-3 sm:mb-4">
                            {data.roles[activeRole]?.title}
                        </h3>
                        <p className="text-[#4A4A4A] font-medium text-sm sm:text-base lg:text-[18px] leading-relaxed">
                            {data.roles[activeRole]?.description}
                        </p>
                    </div>

                    {/* Feature Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 relative">
                        {/* Vertical Separator Line (Tablet & Desktop) */}
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#EBE3DD] -translate-x-1/2"></div>

                        {(data.roles[activeRole]?.features || []).map((feature, index) => (
                            <div 
                                key={index} 
                                className={`flex flex-row items-start gap-4 sm:gap-5 md:gap-6 ${
                                    index % 2 === 0 ? 'md:pr-6 lg:pr-8' : 'md:pl-6 lg:pl-8'
                                }`}
                            >
                                {/* Icon Container */}
                                <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] lg:w-[88px] lg:h-[88px] bg-white rounded-[12px] sm:rounded-[16px] flex items-center justify-center shadow-md border border-gray-100">
                                    {feature.icon && (
                                        <img src={feature.icon} alt={feature.title} className="w-[70%] h-[70%] object-contain" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-[#333333] font-medium text-base sm:text-lg lg:text-xl mb-1.5 sm:mb-2.5">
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
                    <div className="w-full mt-14 sm:mt-20 md:mt-24">
                        {/* Section Title and Description */}
                        <div className="mb-8 sm:mb-10 lg:mb-12">
                            <div className="flex items-center gap-4 mb-3 sm:mb-4">
                                <h2 className="text-[#333333] font-bold text-2xl sm:text-3xl lg:text-[40px] leading-tight">
                                    {kfData.heading}
                                </h2>
                            </div>
                            {kfData.description && (
                                <p className="text-[#4A4A4A] font-normal text-sm sm:text-base lg:text-lg leading-relaxed max-w-4xl">
                                    {kfData.description}
                                </p>
                            )}
                        </div>

                        {/* Features Grid - SVG Based Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                            {kfData.images.map((img, index) => (
                                <div key={index} className="relative w-full group overflow-hidden rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white">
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
