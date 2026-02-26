"use client"

import { useState, useEffect } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface PointItem {
    name: string
    icon: string
}

interface WhoItsForData {
    title: string
    points: PointItem[]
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
                const response = await fetch("/api/who-its-for")
                const json = await response.json()

                if (json?.data) {
                    setData({
                        title: json.data.title,
                        points: json.data.points.map((p: any) => ({
                            name: p.name,
                            icon: ensureHttpsImageUrl(p.icon)
                        }))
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
                    {/* Button 1: Teachers */}
                    <button
                        onClick={() => setActiveRole('teachers')}
                        className={`relative group w-full md:w-[45%] lg:w-[32%] h-auto min-h-[88px] sm:min-h-[104px] md:order-1 lg:order-none ${activeRole === 'teachers' ? 'bg-[#F48120]' : 'bg-[#232323]'} hover:bg-[#F48120] rounded-[16px] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center px-6 sm:px-8 py-4`}
                    >
                        <div className="w-12 h-12 flex items-center justify-center mr-4">
                            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-contain">
                                <path d="M6 26.5H14C17.0314 26.5 19.5 28.9687 19.5 32V37.7646C19.5 39.7201 18.4173 41.4694 16.6699 42.3398L16.667 42.3408C15.9488 42.7032 15.5001 43.431 15.5 44.2373V54C15.5 54.8289 14.8289 55.5 14 55.5H6C5.17112 55.5 4.5 54.8289 4.5 54V44.2373C4.49993 43.4813 4.10505 42.7935 3.45996 42.4141L3.32812 42.3428C1.58327 41.4726 0.5 39.7181 0.5 37.7646V32C0.500041 28.9687 2.96865 26.5 6 26.5ZM6 29.5C4.62136 29.5 3.50004 30.6214 3.5 32V37.7646C3.5 38.5605 3.95611 39.3021 4.66895 39.6572C6.41662 40.5299 7.49992 42.2841 7.5 44.2373V52.5H12.5V44.2373C12.5001 42.2866 13.5837 40.5329 15.3291 39.6602V39.6592C16.0496 39.2973 16.5 38.5723 16.5 37.7646V32C16.5 30.6214 15.3786 29.5 14 29.5H6ZM18 0.5H50C53.0314 0.5 55.5 2.96864 55.5 6V30C55.4999 33.0313 53.0313 35.5 50 35.5H30C29.1712 35.5 28.5001 34.8288 28.5 34C28.5 33.1711 29.1711 32.5 30 32.5H50C51.3786 32.5 52.4999 31.3786 52.5 30V6C52.5 4.62133 51.3787 3.5 50 3.5H18C17.1711 3.5 16.5 2.82887 16.5 2C16.5 1.17113 17.1711 0.5 18 0.5ZM38 24.5H42C42.8289 24.5 43.5 25.1711 43.5 26C43.4999 26.8288 42.8288 27.5 42 27.5H38C37.1712 27.5 36.5001 26.8288 36.5 26C36.5 25.1711 37.1711 24.5 38 24.5ZM36 8.5H44C44.8288 8.5 45.4999 9.17122 45.5 10C45.5 10.8289 44.8289 11.5 44 11.5H36.8027L36.6543 11.7227L29.25 22.8311C28.9694 23.249 28.5018 23.5 28 23.5C27.4979 23.5 27.0315 23.2493 26.7539 22.8311V22.8301L22.7539 16.8301H22.7529C22.2939 16.1395 22.4806 15.2109 23.1699 14.752V14.751C23.8126 14.3227 24.672 14.4576 25.1572 15.0449L25.249 15.168L27.584 18.6729L28 19.2969L28.416 18.6729L34.751 9.16797L34.75 9.16699C35.0306 8.74993 35.4985 8.5 36 8.5ZM10 6.5C14.1339 6.5 17.5 9.86379 17.5 14C17.5 18.1362 14.1339 21.5 10 21.5C5.86608 21.5 2.50004 18.1362 2.5 14C2.5 9.86379 5.86605 6.5 10 6.5ZM38 18.5H46C46.8289 18.5 47.5 19.1711 47.5 20C47.4999 20.8288 46.8288 21.5 46 21.5H38C37.1712 21.5 36.5001 20.8288 36.5 20C36.5 19.1711 37.1711 18.5 38 18.5ZM10 9.5C7.51887 9.5 5.5 11.5189 5.5 14C5.50004 16.4811 7.51889 18.5 10 18.5C12.4811 18.5 14.5 16.4811 14.5 14C14.5 11.5189 12.4811 9.5 10 9.5Z" className="fill-white group-hover:fill-white transition-colors duration-300" stroke="#F07521" />
                            </svg>
                        </div>
                        <div className="flex-1 text-left">
                            <span className="text-white text-sm sm:text-[18px] font-medium leading-tight block">
                                Teachers Focus on Teaching
                            </span>
                        </div>
                        <div className={`w-10 h-10 ${activeRole === 'teachers' ? 'bg-white/20' : 'bg-[#F48120]'} group-hover:bg-white/20 transition-colors duration-300 rounded-lg flex items-center justify-center ml-4 group-hover:translate-x-1 transition-transform`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </button>

                    {/* Button 2: Parents & Students */}
                    <button
                        onClick={() => setActiveRole('parents')}
                        className={`relative group w-full md:w-[45%] lg:w-[32%] h-auto min-h-[88px] sm:min-h-[104px] md:order-2 lg:order-none ${activeRole === 'parents' ? 'bg-[#F48120]' : 'bg-[#232323]'} hover:bg-[#F48120] rounded-[16px] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center px-6 sm:px-8 py-4`}
                    >
                        <div className="w-12 h-12 flex items-center justify-center mr-4">
                            <svg width="39" height="56" viewBox="0 0 39 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-auto h-full object-contain">
                                <path fillRule="evenodd" clipRule="evenodd" d="M18.7491 0.0246131C18.8803 -0.00820436 19.0449 -0.00820436 19.209 0.0246131L31.4141 4.61934C31.6438 4.71779 31.808 4.94762 31.8409 5.21016C31.8408 5.47256 31.6769 5.73472 31.4473 5.83321L27.8047 7.58516V14.3615C27.8047 15.1413 27.4408 15.7989 26.8194 16.342V19.7766C27.6397 20.1375 28.1644 21.2531 28.1973 22.7297C28.2301 24.4362 27.574 25.7167 26.5567 25.9465C26.0645 26.4714 25.5394 26.9305 25.0801 27.3898C22.6299 29.7764 21.1055 31.2376 22.7803 34.673H26.7207C30.0917 34.673 33.0736 36.8411 34.1475 39.9875H37.7774C37.9743 39.9875 38.1715 40.0861 38.3028 40.2502C38.4339 40.4142 38.4664 40.611 38.4336 40.8078L35.087 55.4748C34.9885 55.7702 34.7261 56.0002 34.4307 56.0002H4.01566L3.89555 55.9895C3.89158 55.9888 3.88777 55.9873 3.88383 55.9865C3.88245 55.9862 3.8813 55.9849 3.87992 55.9846C3.61694 55.9312 3.41569 55.728 3.35941 55.4748L0.0117575 40.8078C-0.0210599 40.6109 0.0123217 40.4143 0.143593 40.2502C0.274865 40.0861 0.438875 39.9875 0.635781 39.9875H3.77348C4.84778 36.8392 7.8314 34.6731 11.2002 34.673H14.7452C16.3848 31.2538 14.8016 29.575 12.4473 27.1272C11.9552 26.635 11.4629 26.1097 10.9707 25.552C9.95359 25.2892 9.2973 24.0425 9.33012 22.3361C9.36295 20.8595 9.8881 19.744 10.7413 19.383C10.7687 18.2019 10.8898 17.2048 11.1397 16.3723C10.3374 15.6857 10.1202 14.9503 10.1202 14.3615V7.58516L7.19047 6.17598L3.77543 18.9787C4.71356 19.3276 5.39441 20.2353 5.39457 21.2854C5.39457 22.6307 4.2789 23.7138 2.93363 23.7141C1.58815 23.7141 0.504921 22.6308 0.504921 21.2854C0.505098 20.1134 1.32662 19.1158 2.42777 18.8781L6.11723 5.07637C6.15813 4.92674 6.24504 4.80669 6.35746 4.72286C6.37469 4.7094 6.39333 4.69767 6.41215 4.68575C6.41857 4.68192 6.42415 4.67666 6.4307 4.67305C6.46575 4.65241 6.5032 4.63429 6.54301 4.61934L18.7491 0.0246131ZM4.54105 54.6877H33.9063L36.958 41.3H33.8399L33.7159 41.3127C33.6719 41.3129 33.6281 41.3083 33.585 41.3H1.45609L4.54105 54.6877ZM19.208 44.843C20.9474 44.843 22.3584 46.254 22.3584 47.9934C22.3582 49.7325 20.9472 51.1438 19.208 51.1438C17.469 51.1436 16.0579 49.7324 16.0577 47.9934C16.0577 46.2541 17.4688 44.8431 19.208 44.843ZM19.208 46.1555C18.1908 46.1556 17.3702 46.9761 17.3702 47.9934C17.3704 49.0104 18.191 49.8302 19.208 49.8303C20.2252 49.8303 21.0457 49.0105 21.0459 47.9934C21.0459 46.976 20.2254 46.1555 19.208 46.1555ZM4.60648 42.2844C4.96742 42.2844 5.26265 42.5797 5.26273 42.9406C5.26273 43.3016 4.96749 43.5969 4.60648 43.5969C4.24564 43.5967 3.95023 43.3015 3.95023 42.9406C3.95031 42.5797 4.21331 42.2844 4.57426 42.2844H4.60648ZM6.60941 42.2844C6.97035 42.2844 7.26558 42.5797 7.26566 42.9406C7.26566 43.3016 6.97042 43.5969 6.60941 43.5969C6.2485 43.5968 5.95316 43.3016 5.95316 42.9406C5.95324 42.5797 6.21624 42.2844 6.57719 42.2844H6.60941ZM8.64066 42.2844C9.0016 42.2844 9.29683 42.5797 9.29691 42.9406C9.29691 43.3016 9.00167 43.5969 8.64066 43.5969C8.27976 43.5968 7.95121 43.3016 7.95121 42.9406C7.95129 42.5797 8.21429 42.2844 8.57523 42.2844H8.64066ZM10.6436 42.2844C11.0043 42.2846 11.2998 42.5798 11.2998 42.9406C11.2998 43.3015 11.0044 43.5967 10.6436 43.5969C10.2826 43.5969 9.95414 43.3016 9.95414 42.9406C9.95423 42.5797 10.2494 42.2844 10.6104 42.2844H10.6436ZM12.6446 42.2844C13.0055 42.2844 13.3017 42.5797 13.3018 42.9406C13.3018 43.3016 13.0056 43.5969 12.6446 43.5969C12.2838 43.5966 11.9561 43.3015 11.9561 42.9406C11.9562 42.5797 12.2514 42.2844 12.6123 42.2844H12.6446ZM11.2002 35.9836C8.53912 35.9836 6.17178 37.5827 5.15434 39.9875H17.5332L14.8145 35.9836H11.2002ZM19.9981 39.9875H32.7657C31.7468 37.5828 29.3799 35.9837 26.7207 35.9836H22.7168L19.9981 39.9875ZM18.7491 39.4953L21.1241 35.9836H16.3995L18.7491 39.4953ZM12.2901 17.1047C12.111 17.8693 12.0215 18.8167 12.0215 19.9074C12.0215 20.2684 11.7253 20.5637 11.3643 20.5637C11.0034 20.5643 10.6426 21.3852 10.6426 22.3693C10.6099 23.4522 10.9711 24.2727 11.3321 24.2727C11.496 24.2727 11.6599 24.371 11.7911 24.5022C12.3161 25.1257 12.8744 25.6841 13.3995 26.2092C15.7416 28.6426 17.7719 30.7932 16.1748 34.673H21.3516C19.7242 30.7533 21.7863 28.7547 24.1612 26.4709C24.6862 25.9459 25.2117 25.4541 25.7696 24.8635C25.868 24.765 26.0322 24.6662 26.1963 24.6662C26.5572 24.6656 26.9176 23.8451 26.8848 22.7297C26.8847 21.7782 26.5241 20.9582 26.1631 20.9582C25.9662 20.9582 25.8022 20.8922 25.6709 20.7609C25.5726 20.6298 25.507 20.4659 25.5069 20.302V17.1662C23.8117 17.955 21.3902 18.3322 18.9786 18.3322C16.747 18.3322 14.6793 18.0044 13.1065 17.4465C12.8062 17.3384 12.5353 17.2232 12.2901 17.1047ZM2.93363 20.1379H2.9141C2.29974 20.1485 1.81762 20.6683 1.81742 21.2854C1.81742 21.9089 2.3101 22.4016 2.93363 22.4016C3.55696 22.4013 4.08207 21.9087 4.08207 21.2854C4.08186 20.6648 3.56121 20.1415 2.94144 20.1369C2.93885 20.1369 2.93623 20.1379 2.93363 20.1379ZM19.2412 11.7053C19.1756 11.7381 19.077 11.7707 18.9786 11.7707C18.8802 11.7706 18.782 11.7381 18.6836 11.7053L11.4336 8.217V14.3615C11.4336 15.8383 14.7481 17.0197 18.9795 17.0197C23.1799 17.0197 26.4922 15.8383 26.4922 14.3615V8.21602L19.2412 11.7053ZM8.4141 5.30782L18.9786 10.3947L29.5108 5.30782L18.9786 1.33711L8.4141 5.30782Z" className="fill-white group-hover:fill-white transition-colors duration-300" />
                            </svg>
                        </div>
                        <div className="flex-1 text-left">
                            <span className="text-white text-sm sm:text-[18px] font-medium leading-tight block">
                                Parents and Students Focus on Learning
                            </span>
                        </div>
                        <div className={`w-10 h-10 ${activeRole === 'parents' ? 'bg-white/20' : 'bg-[#F48120]'} group-hover:bg-white/20 transition-colors duration-300 rounded-lg flex items-center justify-center ml-4 group-hover:translate-x-1 transition-transform`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </button>

                    {/* Button 3: Admin */}
                    <button
                        onClick={() => setActiveRole('admin')}
                        className={`relative group w-full md:w-[45%] lg:w-[32%] h-auto min-h-[88px] sm:min-h-[104px] md:order-3 lg:order-none ${activeRole === 'admin' ? 'bg-[#F48120]' : 'bg-[#232323]'} hover:bg-[#F48120] rounded-[16px] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center px-6 sm:px-8 py-4`}
                    >
                        <div className="w-12 h-12 flex items-center justify-center mr-4">
                            <svg width="56" height="42" viewBox="0 0 56 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-auto h-full object-contain">
                                <path d="M51.9048 30.7133L55.6054 34.5338C55.8662 34.8038 55.9959 35.1533 55.9959 35.5028H56C56 38.598 53.4947 41.125 50.4268 41.125C35.4754 41.125 20.5246 41.125 5.57324 41.125C2.50528 41.125 0 38.598 0 35.5028C0 35.0869 0.181154 34.7131 0.467982 34.4577L4.09518 30.7133V6.04161C4.09518 2.71592 6.78711 0 10.0843 0H45.9157C49.2129 0 51.9048 2.71592 51.9048 6.04161V30.7133ZM28 19.0052C24.0777 19.0052 20.6584 21.645 19.612 25.3839C19.1173 27.1509 16.4624 26.3916 16.9544 24.6322C17.9 21.2539 20.3428 18.502 23.4986 17.142C22.3204 15.9688 21.591 14.3409 21.591 12.5407C21.591 8.9707 24.4606 6.07621 28 6.07621C31.5394 6.07621 34.409 8.9707 34.409 12.5407C34.409 14.3409 33.6803 15.9688 32.5014 17.142C35.6572 18.5013 38.1 21.2546 39.0456 24.6322C39.5376 26.3916 36.8827 27.1516 36.388 25.3839C35.3422 21.645 31.9223 19.0052 28 19.0052ZM28 8.8655C25.9874 8.8655 24.3563 10.5107 24.3563 12.5407C24.3563 14.5707 25.9874 16.2159 28 16.2159C30.0126 16.2159 31.6437 14.5707 31.6437 12.5407C31.6437 10.5107 30.0126 8.8655 28 8.8655ZM37.197 38.3357L34.6972 33.4956H21.3028L18.803 38.3357H37.197ZM36.7606 31.458L40.3123 38.3357H50.4268C51.7847 38.3357 52.9437 37.3397 53.188 36.0171L49.6074 32.3211C49.3206 32.0657 49.1402 31.692 49.1402 31.276V6.04161C49.1402 4.25522 47.6861 2.78928 45.9157 2.78928H10.0843C8.31388 2.78928 6.85985 4.25591 6.85985 6.04161V31.276H6.85573C6.85573 31.6255 6.72673 31.975 6.46597 32.2457L2.81201 36.0171C3.05629 37.3397 4.21527 38.3357 5.57324 38.3357H15.687L19.214 31.5065C19.4357 31.0337 19.9126 30.7064 20.4649 30.7064H35.5351C36.0332 30.7077 36.5149 30.9811 36.7606 31.458Z" className="fill-white group-hover:fill-white transition-colors duration-300" />
                            </svg>
                        </div>
                        <div className="flex-1 text-left">
                            <span className="text-white text-base sm:text-[20px] font-medium leading-tight block">
                                Admin Made Easy
                            </span>
                        </div>
                        <div className={`w-10 h-10 ${activeRole === 'admin' ? 'bg-white/20' : 'bg-[#F48120]'} group-hover:bg-white/20 transition-colors duration-300 rounded-lg flex items-center justify-center ml-4 group-hover:translate-x-1 transition-transform`}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </button>
                </div>

                {/* Content Section Below Buttons */}
                <div className="w-full mt-16 md:mt-20">
                    {/* Title and Description */}
                    <div className="max-w-4xl mb-12">
                        <h3 className="text-[#333333] font-semibold text-xl sm:text-2xl lg:text-[32px] leading-tight mb-4">
                            {ROLE_CONTENT[activeRole].title}
                        </h3>
                        <p className="text-[#4A4A4A] font-medium text-sm sm:text-base lg:text-[18px] leading-relaxed">
                            {ROLE_CONTENT[activeRole].description}
                        </p>
                    </div>

                    {/* Feature Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6 lg:gap-10 relative">
                        {/* Vertical Separator Line (Tablet & Desktop) */}
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#EBE3DD] -translate-x-1/2"></div>

                        {ROLE_CONTENT[activeRole].features.map((feature, index) => (
                            <div key={index} className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6">
                                {/* Icon Container - Icons correspond to index (0: transport, 1: security, 2: progress, 3: online) */}
                                <div className="flex-shrink-0 w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] bg-white rounded-[16px] flex items-center justify-center shadow-lg border border-gray-100">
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
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-[#333333] font-medium text-sm sm:text-lg lg:text-xl mb-2 sm:mb-3">
                                        {feature.title}
                                    </h4>
                                    <p className="text-[#4A4A4A] font-normal text-xs sm:text-sm leading-relaxed">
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
