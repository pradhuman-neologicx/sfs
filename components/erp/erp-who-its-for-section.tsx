"use client"

import { useState, useEffect } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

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

interface RoleData {
    title: string
    description: string
    features: FeatureItem[]
}

interface WhoItsForData {
    title: string
    points: PointItem[]
    focusButtons?: FocusButton[]
    rolesData?: {
        teachers?: RoleData
        parents?: RoleData
        admin?: RoleData
    }
}

const ROLE_CONTENT = {
    teachers: {
        title: "Teachers Focus on Teaching",
        description: "When daily logistics and access to information are simple and transparent, families can focus on what truly matters: learning. The School for Schools ERP empowers parents and students with clarity, convenience, and continuity.",
        features: [
            {
                title: "Fully Automated Transport Management",
                description: "Parents can view available seats across various transport routes, apply directly through the app, and make instant payments. Once a route is selected, transport services begin from the next applicable day, bringing complete transparency and eliminating unnecessary coordination between parents and the school."
            },
            {
                title: "Built-In Security for Parents and Students",
                description: "A three-layer access system provides separate, secure login credentials for students and each parent. This ensures data security, uninterrupted parental access, and complete transparency."
            },
            {
                title: "Clear Course Progress Tracking",
                description: "Parents can track academic progress subject-wise and chapter-wise, helping them stay informed and support their child's learning journey more effectively."
            },
            {
                title: "One-Click Online Classes",
                description: "Schools can switch to online classes instantly for both teachers and students. The regular school timetable is set as the default, ensuring learning continues seamlessly without confusion or rework."
            }
        ]
    },
    parents: {
        title: "Parents and Students Focus on Learning",
        description: "When daily logistics and access to information are simple and transparent, families can focus on what truly matters: learning. SFS ERP empowers parents and students with clarity, convenience, and continuity.",
        features: [
            {
                title: "Fully Automated Transport Management",
                description: "Parents can view available seats across various transport routes, apply directly through the app, and make instant payments. Once a route is selected, transport services begin from the next applicable day, bringing complete transparency and eliminating unnecessary coordination between parents and the school."
            },
            {
                title: "Built-In Security for Parents and Students",
                description: "A three-layer access system provides separate, secure login credentials for students and each parent. This ensures data security, uninterrupted parental access, and complete transparency."
            },
            {
                title: "Clear Course Progress Tracking",
                description: "Parents can track academic progress subject-wise and chapter-wise, helping them stay informed and support their child's learning journey more effectively."
            },
            {
                title: "One-Click Online Classes",
                description: "Schools can switch to online classes instantly for both teachers and students. The regular school timetable is set as the default, ensuring learning continues seamlessly without confusion or rework."
            }
        ]
    },
    admin: {
        title: "Admin Made Easy",
        description: "Running a school involves complex systems behind the scenes. SFS ERP simplifies administration by automating finance, payroll, admissions, and infrastructure, allowing leadership to focus on growth, governance, and quality.",
        features: [
            {
                title: "Automated Fee & Finance Management",
                description: "With over 99.99% accuracy, the entire fee and finance workflow is fully automated, including real-time bank reconciliation, thereby reducing errors and manual effort to near zero."
            },
            {
                title: "Monthly Accounts & Audit, Automatically",
                description: "Management gets a clear Budget vs Actuals view at all times, while the system generates monthly auditor-ready reports to ensure transparency and faster query resolution."
            },
            {
                title: "Zero-Intervention Payroll Processing",
                description: "Salaries are generated automatically at midnight on the last working day of the month. The system also creates detailed salary slips with tax and deduction breakdowns, making it ready for direct bank release."
            },
            {
                title: "End-to-End Automated Admissions",
                description: "From registration to fee submission and student onboarding, the entire admissions journey is handled seamlessly within the app, eliminating endless emails, calls, and manual tracking."
            },
            {
                title: "Smart Estate & Infrastructure Management",
                description: "Estate issues can be logged instantly by uploading a photo and assigning it to the responsible person, keeping facilities proactive, accountable, and always up to date."
            }
        ]
    }
}

export default function ErpWhoItsForSection() {
    const [data, setData] = useState<WhoItsForData | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [activeRole, setActiveRole] = useState<keyof typeof ROLE_CONTENT>('teachers')

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [whoItsForRes, focusBtnRes, teachersRes] = await Promise.all([
                    fetch("/api/who-its-for"),
                    fetch("/api/focus-button-section"),
                    fetch("/api/teachers-focus-section")
                ])
                const [whoItsForJson, focusBtnJson, teachersJson] = await Promise.all([
                    whoItsForRes.json(),
                    focusBtnRes.json(),
                    teachersRes.json()
                ])

                if (whoItsForJson?.data) {
                    setData({
                        title: whoItsForJson.data.title,
                        points: whoItsForJson.data.points.map((p: any) => ({
                            name: p.name,
                            icon: ensureHttpsImageUrl(p.icon)
                        })),
                        focusButtons: focusBtnJson?.data?.buttons?.map((b: any) => ({
                            title: b.title,
                            icon: ensureHttpsImageUrl(b.icon)
                        })) || [],
                        rolesData: {
                            teachers: teachersJson?.data ? {
                                title: teachersJson.data.title,
                                description: teachersJson.data.description,
                                features: teachersJson.data.features || []
                            } : undefined
                        }
                    })
                }
            } catch (error) {
                console.error("Failed to fetch Who Its For section data:", error)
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
                                            {item.icon ? (
                                                <img
                                                    src={item.icon}
                                                    alt="check"
                                                    className="w-full h-full object-contain"
                                                />
                                            ) : (
                                                <div className="w-2 h-2 rounded-full bg-[#F48120]" />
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
                                            {item.icon ? (
                                                <img
                                                    src={item.icon}
                                                    alt="check"
                                                    className="w-full h-full object-contain"
                                                />
                                            ) : (
                                                <div className="w-2 h-2 rounded-full bg-[#F48120]" />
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
                <div className="flex flex-col md:flex-row md:flex-wrap md:justify-center lg:flex-nowrap lg:justify-between gap-4 sm:gap-6 lg:gap-8 w-full">
                    {data.focusButtons?.map((btn, index) => {
                        const roleKeys: (keyof typeof ROLE_CONTENT)[] = ['teachers', 'parents', 'admin']
                        const roleKey = roleKeys[index] || 'teachers'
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
                            {data.rolesData?.[activeRole]?.title || ROLE_CONTENT[activeRole].title}
                        </h3>
                        <p className="text-[#4A4A4A] font-medium text-sm sm:text-base lg:text-[18px] leading-relaxed">
                            {data.rolesData?.[activeRole]?.description || ROLE_CONTENT[activeRole].description}
                        </p>
                    </div>

                    {/* Feature Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6 lg:gap-10 relative">
                        {/* Vertical Separator Line (Tablet & Desktop) */}
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#EBE3DD] -translate-x-1/2"></div>

                        {(data.rolesData?.[activeRole]?.features || ROLE_CONTENT[activeRole].features).map((feature: any, index: number) => (
                            <div key={index} className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6">
                                {/* Icon Container */}
                                <div className="flex-shrink-0 w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] bg-white rounded-[16px] flex items-center justify-center shadow-lg border border-gray-100">
                                    {feature.icon ? (
                                        <img src={feature.icon} alt={feature.title} className="w-[72%] h-[72%] object-contain" />
                                    ) : (
                                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[72%] h-[72%] object-contain">
                                            {index === 0 && (
                                                /* Icon: Transport.svg */
                                                <path d="M31.4146 54.8292C18.4831 54.8292 8 44.3462 8 31.4146C8 18.4831 18.4831 8 31.4146 8C41.2411 8 49.6538 14.0532 53.1273 22.6341M10.9268 40.1951H17.7561C20.4502 40.1951 22.6341 38.0111 22.6341 35.3171V28.9756C22.6341 26.2815 24.8181 24.0976 27.5122 24.0976H32.3902C35.0843 24.0976 37.2683 21.9136 37.2683 19.2195V10.9268M46.6341 40.7805V40.6044M56 40.5769C56 46.685 46.6341 54.8293 46.6341 54.8293C46.6341 54.8293 37.2683 46.685 37.2683 40.5769C37.2683 35.5167 41.4615 31.4146 46.6341 31.4146C51.8068 31.4146 56 35.5167 56 40.5769Z" stroke="#F48120" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            )}
                                            {index === 1 && (
                                                /* Icon: Security.svg */
                                                <path d="M25.6001 29.8337L30.4001 34.6337L40.0001 25.0337M12.8 15.4337L27.7068 7.9803C30.4095 6.62896 33.5906 6.62896 36.2933 7.9803L51.2001 15.4337C51.2001 15.4337 51.2001 29.4497 51.2001 36.8417C51.2001 44.2337 44.367 49.2235 32.0001 57.0337C19.6331 49.2235 12.8 42.6337 12.8 36.8417V15.4337Z" stroke="#F48120" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            )}
                                            {index === 2 && (
                                                /* Icon: Course Progress.svg */
                                                <path d="M19.1999 30.4V27.2M31.9999 30.4V24M44.7999 30.4V17.6M25.5999 43.2L20.7999 56M44.2495 55.8222L38.5927 43.3772M12.7999 43.2C9.26528 43.2 6.3999 40.3346 6.3999 36.8V14.4C6.3999 10.8654 9.26528 8 12.7999 8H51.1999C54.7345 8 57.5999 10.8654 57.5999 14.4V36.8C57.5999 40.3346 54.7345 43.2 51.1999 43.2H12.7999Z" stroke="#F48120" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            )}
                                            {(index === 3 || index === 4) && (
                                                /* Icon: Onlie class.svg */
                                                <path d="M27.4661 57.5998H14.6661C11.1315 57.5997 8.26609 54.7343 8.26611 51.1997L8.26636 12.7999C8.26638 9.26526 11.1318 6.3999 14.6664 6.3999H43.4671C47.0017 6.3999 49.8671 9.26528 49.8671 12.7999V30.3999M37.0671 48.5332L42.9338 54.3999L55.7338 41.5994M19.4671 19.1999H38.6671M19.4671 28.7999H38.6671M19.4671 38.3999H29.0671" stroke="#F48120" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            )}
                                        </svg>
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
                <div className="w-full mt-20 md:mt-24">
                    {/* Section Title and Description */}
                    <div className="mb-12">
                        <h2 className="text-[#333333] font-bold text-3xl sm:text-4xl lg:text-[40px] leading-tight mb-4">
                            Key Features
                        </h2>
                        <p className="text-[#4A4A4A] font-normal text-base sm:text-lg leading-relaxed max-w-4xl">
                            The SFS ERP goes beyond your current system, delivering everything you have and everything you’re missing.
                        </p>
                    </div>

                    {/* Features Grid - 2x3 Layout */}
                    <div className="grid grid-cols-2 min-[1000px]:grid-cols-3 gap-4 sm:gap-6">
                        {/* Card 1: Communication & Access */}
                        <div className="relative w-full h-auto aspect-[3/4] flex items-center justify-center">
                            <img
                                src="/images/Communication.svg"
                                alt="Communication & Access"
                                className="w-full h-full object-contain"
                            />
                        </div>

                        {/* Card 2: User Friendly */}
                        <div className="relative w-full h-auto aspect-[3/4] flex items-center justify-center">
                            <img
                                src="/images/User Friendly.svg"
                                alt="User Friendly"
                                className="w-full h-full object-contain"
                            />
                        </div>

                        {/* Card 3: Records & Tracking */}
                        <div className="relative w-full h-auto aspect-[3/4] flex items-center justify-center">
                            <img
                                src="/images/Record.svg"
                                alt="Records & Tracking"
                                className="w-full h-full object-contain"
                            />
                        </div>

                        {/* Card 4: Planning & Scheduling */}
                        <div className="relative w-full h-auto aspect-[3/4] flex items-center justify-center">
                            <img
                                src="/images/Plannning.svg"
                                alt="Planning & Scheduling"
                                className="w-full h-full object-contain"
                            />
                        </div>

                        {/* Card 5: Academic Workflow */}
                        <div className="relative w-full h-auto aspect-[3/4] flex items-center justify-center">
                            <img
                                src="/images/Academic.svg"
                                alt="Academic Workflow"
                                className="w-full h-full object-contain"
                            />
                        </div>

                        {/* Card 6: Safety & Security */}
                        <div className="relative w-full h-auto aspect-[3/4] flex items-center justify-center">
                            <img
                                src="/images/Security and scan.svg"
                                alt="Safety & Security"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
