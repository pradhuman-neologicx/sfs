"use client"

import { useState, useEffect, Suspense } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import { LeftVector, RightVector } from "@/components/ui/vectors"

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
    heading?: string
    points?: any[]
}

interface KeyFeaturesSectionData {
    heading: string
    description: string
    features: KeyFeature[]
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
    const searchParams = useSearchParams()
    const [activeRole, setActiveRole] = useState<string>(() => {
        const role = searchParams.get('role')
        return role && ['teachers', 'parents', 'admin', 'management'].includes(role) ? role : 'teachers'
    })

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
                    // Process role feature icons with ensureHttpsImageUrl for HTTPS proxying
                    const processedRoles: any = {}
                    if (whoJson.data.roles) {
                        Object.keys(whoJson.data.roles).forEach((roleKey) => {
                            const role = whoJson.data.roles[roleKey]
                            processedRoles[roleKey] = {
                                ...role,
                                features: (role.features || []).map((f: any) => ({
                                    ...f,
                                    icon: ensureHttpsImageUrl(f.icon)
                                }))
                            }
                        })
                    }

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
                        roles: Object.keys(processedRoles).length > 0 ? processedRoles : whoJson.data.roles,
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

    const renderPoints = (points: any[]) => {
        if (!points || !Array.isArray(points)) return null;
        return (
            <div className="flex flex-col gap-2">
                {points.map((block: any, idx: number) => {
                    if (block.type === 'list') {
                        return (
                            <ul key={idx} className="flex flex-col gap-2 list-none p-0 m-0">
                                {block.children?.map((item: any, i: number) => {
                                    const text = item.children?.map((c: any) => c.text).join('') || "";
                                    if (!text) return null;
                                    return (
                                        <li key={i} className="flex items-start gap-2.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#F48120] mt-[7px] flex-shrink-0"></span>
                                            <span className="text-[#666666] text-xs sm:text-sm lg:text-base leading-relaxed font-montserrat">{text}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        );
                    } else if (block.type === 'paragraph') {
                        const text = block.children?.map((c: any) => c.text).join('') || "";
                        if (!text) return null;
                        return (
                            <p key={idx} className="text-xs sm:text-sm lg:text-base leading-relaxed text-[#666666] font-montserrat">
                                {text}
                            </p>
                        );
                    }
                    return null;
                })}
            </div>
        );
    };

    // Split points into two columns for the header layout
    const midIndex = Math.ceil(data.points.length / 2)
    const list1 = data.points.slice(0, midIndex)
    const list2 = data.points.slice(midIndex)

    return (
        <section className="w-full pt-10 sm:pt-16 md:pt-24 bg-[#FAF9F6]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-10 w-full text-left">

                    {/* Column 1: Title */}
                    <div className="w-full lg:w-1/3 mb-2 sm:mb-4 lg:mb-0">
                        <h2 className="text-[#333333] font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-tight sm:leading-snug lg:leading-[64px] tracking-normal capitalize font-montserrat">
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
                                                <Image
                                                    src={item.icon}
                                                    alt="check"
                                                    width={16}
                                                    height={16}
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
                                                <Image
                                                    src={item.icon}
                                                    alt="check"
                                                    width={16}
                                                    height={16}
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
                <div id="role-selection" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 xl:gap-6 w-full scroll-mt-24">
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
                                className={`relative group w-full min-w-0 min-h-[88px] sm:min-h-[96px] lg:min-h-[104px] xl:h-[112px] ${
                                    isActive ? 'bg-[#F48120]' : 'bg-[#232323]'
                                } hover:bg-[#F48120] rounded-[8px] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center p-3 sm:p-4 lg:p-4 xl:p-[20px] gap-2 sm:gap-3 xl:gap-[10px] cursor-pointer`}
                            >
                                <div className="relative w-10 h-10 sm:w-12 sm:h-12 lg:w-12 lg:h-12 xl:w-14 xl:h-14 flex items-center justify-center flex-shrink-0">
                                    <LeftVector className="absolute left-0 h-[80%] w-auto text-white/35 pointer-events-none" />
                                    {btn.icon ? (
                                        <Image
                                            src={ensureHttpsImageUrl(btn.icon)}
                                            alt={btn.title}
                                            width={36} height={36}
                                            className="w-4 h-4 sm:w-5 sm:h-5 lg:w-5 lg:h-5 xl:w-6 xl:h-6 object-contain z-10 brightness-0 invert transition-all duration-300"
                                        />
                                    ) : (
                                        <div className="w-5 h-5 rounded-full bg-white/20 z-10"></div>
                                    )}
                                    <RightVector className="absolute right-0 h-[80%] w-auto text-white/35 pointer-events-none" />
                                </div>
                                <span className="text-white font-medium text-xs sm:text-sm lg:text-sm xl:text-[16px] leading-tight text-left flex-grow line-clamp-2 min-w-0 break-words">
                                    {btn.title}
                                </span>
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 relative w-full max-w-full">
                        {/* Vertical Separator Line (Tablet & Desktop) */}
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#EBE3DD] -translate-x-1/2"></div>

                        {(data.roles[activeRole]?.features || []).map((feature, index) => (
                            <div
                                key={index}
                                className={`flex flex-row items-start gap-3 sm:gap-4 md:gap-5 min-w-0 ${
                                    index % 2 === 0 ? 'md:pr-6 lg:pr-8' : 'md:pl-6 lg:pl-8'
                                }`}
                            >
                                {/* Icon Container - Orange with Left & Right Vectors */}
                                <div className="relative flex-shrink-0 w-14 h-14 sm:w-18 sm:h-18 lg:w-[84px] lg:h-[84px] bg-[#F48120] rounded-[16px] flex items-center justify-center shadow-md overflow-hidden">
                                    <LeftVector className="absolute left-1 sm:left-1.5 h-[75%] w-auto text-white/40 pointer-events-none z-0" />
                                    {feature.icon && (
                                        <Image
                                            src={ensureHttpsImageUrl(feature.icon)}
                                            alt={feature.title}
                                            width={36} height={36}
                                            className="relative z-10 w-6 h-6 sm:w-8 sm:h-8 lg:w-9 lg:h-9 object-contain brightness-0"
                                        />
                                    )}
                                    <RightVector className="absolute right-1 sm:right-1.5 h-[75%] w-auto text-white/40 pointer-events-none z-0" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-[#333333] font-medium text-base sm:text-lg lg:text-xl mb-1.5 sm:mb-2.5">
                                        {feature.title}
                                    </h4>
                                    <p className="text-[#4A4A4A] font-normal text-xs sm:text-sm leading-relaxed whitespace-pre-line break-words">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div> {/* Close the constrained container here */}

                {/* Key Features Section */}
                {/* OLD DESIGN COMMENTED OUT
                {kfData && (
                    <div className="w-full mt-14 sm:mt-20 md:mt-24">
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

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                            {kfData.images.map((img, index) => (
                                <div key={index} className="relative w-full group overflow-hidden rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white">
                                    <div className="relative w-full aspect-[411/463] flex items-center justify-center overflow-hidden">
                                        {img.url ? (
                                            <Image
                                                src={img.url}
                                                alt={`Feature card ${index + 1}`}
                                                fill sizes="(max-width: 768px) 100vw, 33vw" className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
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
                */}
                <div className="w-full mt-10 sm:mt-16 md:mt-24">
                    <div className="w-full bg-[#444444] flex flex-col items-center px-4 sm:px-6 md:px-10 lg:px-16 py-12 sm:py-16 md:py-20 lg:py-24 box-border">
                        <div className="w-full max-w-[1440px] flex flex-col gap-8 sm:gap-10 lg:gap-12">
                        {kfData && (
                            <>
                                {/* Header Section */}
                                <div className="flex flex-col items-center justify-center text-center w-full max-w-[1280px] mx-auto gap-3 sm:gap-4 px-2">
                                    <h2
                                        className="text-white capitalize font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-tight sm:leading-snug lg:leading-[64px] tracking-normal font-montserrat"
                                    >
                                        {kfData.heading}
                                    </h2>
                                    {kfData.description && (
                                        <p
                                            className="text-white font-medium text-sm sm:text-lg md:text-xl lg:text-[24px] leading-relaxed sm:leading-normal lg:leading-[36px] tracking-normal font-montserrat max-w-4xl mx-auto"
                                        >
                                            {kfData.description}
                                        </p>
                                    )}
                                </div>

                                {/* Features Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 w-full items-stretch">
                                    {kfData.features?.map((feature, index) => (
                                        <div
                                            key={index}
                                            className="w-full max-w-md md:max-w-none mx-auto flex flex-col relative overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 h-full"
                                        >
                                            {/* Image Frame */}
                                            <div
                                                className="w-full h-48 sm:h-56 lg:h-64 bg-white flex items-center justify-center relative flex-shrink-0 rounded-t-xl p-4 overflow-hidden"
                                            >
                                                {feature.url ? (
                                                    <Image
                                                        src={feature.url}
                                                        alt={feature.heading || `Feature ${index + 1}`}
                                                        fill sizes="(max-width: 1024px) 100vw, 33vw" className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                                                    />
                                                ) : (
                                                    <span className="text-gray-400 text-sm">Image Frame</span>
                                                )}
                                            </div>

                                            {/* Text Frame */}
                                            <div
                                                className="w-full flex-1 flex flex-col p-5 sm:p-6 lg:p-7 gap-3 sm:gap-4 bg-[#FFF7ED] rounded-b-xl"
                                            >
                                                <h3
                                                    className="text-[#333333] font-semibold text-lg sm:text-xl lg:text-[22px] leading-snug tracking-normal font-montserrat w-full"
                                                >
                                                    {feature.heading || `Card ${index + 1} Heading`}
                                                </h3>
                                                <div className="text-gray-600 text-xs sm:text-sm lg:text-base flex-1">
                                                    {feature.points ? renderPoints(feature.points) : <p>Text description goes here.</p>}
                                                </div>
                                            </div>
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
