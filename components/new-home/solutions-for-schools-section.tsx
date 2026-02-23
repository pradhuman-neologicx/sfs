"use client"

import { useState } from "react"
import Image from "next/image"

// Segmented Button Toggle Component
interface SegmentedToggleProps {
    activeTab: 'erp' | 'labs'
    onTabChange: (tab: 'erp' | 'labs') => void
}

function SegmentedToggle({ activeTab, onTabChange }: SegmentedToggleProps) {
    return (
        <div className="inline-flex items-center rounded-t-2xl border border-gray-300 bg-white overflow-hidden">
            <button
                onClick={() => onTabChange('erp')}
                className={`px-8 py-4 text-base font-semibold transition-colors duration-300 ${activeTab === 'erp'
                    ? 'bg-[#F48120] text-black rounded-tl-2xl'
                    : 'bg-white text-black hover:bg-gray-50'
                    }`}
            >
                AI-Powered ERP
            </button>
            <div className="w-[1px] h-full bg-gray-300" />
            <button
                onClick={() => onTabChange('labs')}
                className={`px-8 py-4 text-base font-semibold transition-colors duration-300 ${activeTab === 'labs'
                    ? 'bg-[#F48120] text-black rounded-tr-2xl'
                    : 'bg-white text-black hover:bg-gray-50'
                    }`}
            >
                AI-Robotics-STEM Labs
            </button>
        </div>
    )
}

export default function SolutionsForSchoolsSection() {
    // Tab state management
    const [activeTab, setActiveTab] = useState<'erp' | 'labs'>('erp')

    // Content data for ERP
    const erpContent = {
        leftFeatures: [
            { icon: "/images/L1.svg", title: "Intuitive UI", desc: "Easy to learn, easier to use" },
            { icon: "/images/L2.svg", title: "One for all", desc: "One solution for every user" },
            { icon: "/images/L3.svg", title: "Voice Mode", desc: "Just ask, it responds" },
            { icon: "/images/L4.svg", title: "AI Powered", desc: "It’s a smart programme, with an AI brain" }
        ],
        leftFloatingImages: ["/images/hand raise 1.svg", "/images/hand raise 3.svg"],
        centerGif: "/images/ERP phone V5.gif",
        rightFloatingImages: ["/images/hand raise 2.svg", "/images/hand raise 4.svg"],
        rightFeatures: [
            { icon: "/images/robot-one.svg", title: "SOFISTO the Seeker", desc: "An interactive AI assistant to make your user experience easy and fun" },
            { icon: "/images/Chield_check.svg", title: "Super Secure", desc: "Data stays in, bugs keep out" },
            { icon: "/images/Settings.svg", title: "Easy Migration", desc: "Quick setup, smooth migration" },
            { icon: "/images/support.svg", title: "Support", desc: "With you, all through" }
        ]
    }

    // Content data for Labs
    const labsContent = {
        leftFeatures: [
            { icon: "/images/Book_Open.svg", title: "LMS & Curriculum Design", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod" },
            { icon: "/images/support.svg", title: "Teacher Training", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod" },
            { icon: "/images/Settings.svg", title: "Lab Infrastructure Setup", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod" }
        ],
        leftFloatingImages: [],
        centerGif: "/images/Robot Arm.gif",
        rightFloatingImages: [],
        rightFeatures: [
            { icon: "/images/file-certificate.svg", title: "Learning Resources", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod" },
            { icon: "/images/support.svg", title: "Running Support", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod" },
            { icon: "/images/Vector.svg", title: "Tools & Equipment", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod" }
        ]
    }

    // Select content based on active tab
    const currentContent = activeTab === 'erp' ? erpContent : labsContent

    // State for "More to Come" toggle
    const [isMoreOpen, setIsMoreOpen] = useState(false)

    return (
        <section className="w-full bg-white py-16 lg:py-24">
            <div className="max-w-[1280px] mx-auto px-6 text-center flex flex-col items-center gap-12">

                {/* Part 1: Content (Title/Desc) */}
                <div className="flex flex-col space-y-6 max-w-3xl">
                    <h2 className="text-4xl lg:text-5xl font-bold leading-tight text-black">
                        Solutions <span className="text-[#F48120]">for</span> Schools
                    </h2>
                    <p className="text-[#4A4A4A] text-xl leading-relaxed font-medium">
                        We combine expertise in education with cutting-edge technology to deliver solutions that truly make a difference.
                    </p>
                </div>

                {/* Part 2: Navigation - Segmented Toggle */}
                <div className="flex justify-center pt-2">
                    <SegmentedToggle activeTab={activeTab} onTabChange={setActiveTab} />
                </div>

                {/* Part 3: Feature Complex Layout - 5 Columns */}
                <div className="w-full mt-12 grid grid-cols-1 lg:grid-cols-5 gap-4 items-start relative min-h-[500px]">

                    {/* Col 1: Left Features */}
                    <div className={`flex flex-col ${activeTab === 'labs' ? 'space-y-12' : 'space-y-6'} text-left z-10 self-start pt-10 transition-transform duration-500 ${activeTab === 'labs' ? 'lg:translate-x-12' : ''} order-1 lg:order-none`}>
                        {currentContent.leftFeatures.map((feature, i) => (
                            <div
                                key={`left-${i}`}
                                className="flex items-start gap-4 group"
                            >
                                <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 mt-1">
                                    <Image
                                        src={feature.icon}
                                        alt={feature.title}
                                        width={20}
                                        height={20}
                                        className="w-5 h-5"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900 text-base mb-1">{feature.title}</h4>
                                    <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Col 2: Decorative Floating Card 1 */}
                    {currentContent.leftFloatingImages.length > 0 && (
                        <div className="block relative h-full order-3 lg:order-none w-full lg:w-auto">
                            <div className="lg:absolute top-0 left-0 flex lg:flex-col flex-row justify-center items-center gap-4 lg:gap-8 w-full pt-0 lg:pt-10 z-0">
                                {/* Image 1: Hand Raise 1 */}
                                <div className="relative w-24 h-24 lg:w-32 lg:h-32 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src={currentContent.leftFloatingImages[0]}
                                        alt="Floating Image 1"
                                        fill
                                        className="object-contain drop-shadow-xl"
                                        priority
                                    />
                                </div>

                                {/* Image 2: Hand Raise 3 */}
                                <div className="relative w-24 h-24 lg:w-32 lg:h-32 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src={currentContent.leftFloatingImages[1]}
                                        alt="Floating Image 2"
                                        fill
                                        className="object-contain drop-shadow-xl"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Col 3: Center Media (Mobile Mockup / Robot Arm) */}
                    <div className={`${activeTab === 'labs' ? 'col-span-1 lg:col-span-3' : 'col-span-1 lg:col-span-1'} flex justify-center items-start pt-0 lg:pt-10 z-20 self-start transition-all duration-500 order-2 lg:order-none w-full`}>
                        <div className={`relative ${activeTab === 'labs' ? 'w-full max-w-[900px] h-[300px] sm:h-[400px] lg:h-[600px] mt-0 lg:-mt-20' : 'w-[280px] h-[560px] lg:w-[320px] lg:h-[640px] mt-0 lg:-mt-32'} transition-all duration-500`}>
                            <Image
                                src={currentContent.centerGif}
                                alt="Mobile App Demo"
                                fill
                                className="object-contain"
                                style={{ mixBlendMode: 'multiply' }}
                                priority
                                unoptimized
                            />
                        </div>
                    </div>

                    {/* Col 4: Decorative Floating Card 2 */}
                    {currentContent.rightFloatingImages.length > 0 && (
                        <div className="block relative h-full order-4 lg:order-none w-full lg:w-auto">
                            <div className="lg:absolute top-0 right-0 flex lg:flex-col flex-row justify-center items-center gap-4 lg:gap-8 w-full pt-0 lg:pt-10 z-0">
                                {/* Image 1: Hand Raise 2 */}
                                <div className="relative w-24 h-24 lg:w-32 lg:h-32 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src={currentContent.rightFloatingImages[0]}
                                        alt="Floating Image 3"
                                        fill
                                        className="object-contain drop-shadow-xl"
                                        priority
                                    />
                                </div>

                                {/* Image 2: Hand Raise 4 */}
                                <div className="relative w-24 h-24 lg:w-32 lg:h-32 hover:scale-105 transition-transform duration-300">
                                    <Image
                                        src={currentContent.rightFloatingImages[1]}
                                        alt="Floating Image 4"
                                        fill
                                        className="object-contain drop-shadow-xl"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Col 5: Right Features */}
                    <div className={`flex flex-col ${activeTab === 'labs' ? 'space-y-12' : 'space-y-6'} lg:text-right text-left z-10 lg:items-end items-start self-start pt-10 transition-transform duration-500 ${activeTab === 'labs' ? 'lg:-translate-x-12' : ''} order-5 lg:order-none`}>
                        {currentContent.rightFeatures.map((feature, i) => (
                            <div key={`right-${i}`} className="flex items-start gap-4 lg:flex-row-reverse flex-row group">
                                <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0 mt-1">
                                    <Image
                                        src={feature.icon}
                                        alt={feature.title}
                                        width={20}
                                        height={20}
                                        className="w-5 h-5"
                                    />
                                </div>
                                <div className="flex-1 lg:text-right text-left">
                                    <h4 className="font-bold text-gray-900 text-base mb-1">{feature.title}</h4>
                                    <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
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
                            More to Come
                        </div>

                        {isMoreOpen && (
                            <>
                                {/* Feature Tags */}
                                <div className="flex flex-wrap justify-center gap-4 px-4 animate-in fade-in slide-in-from-top-4 duration-300">
                                    {["Robotics Kits", "Workshops", "E-Learning", "Teachers & Learners Community"].map((tag, i) => (
                                        <div key={i} className="bg-white/40 backdrop-blur-md px-6 py-3 rounded-xl text-gray-900 text-sm font-semibold shadow-lg border border-white/60 hover:bg-white/60 transition-colors duration-300">
                                            {tag}
                                        </div>
                                    ))}
                                </div>

                                {/* Second Row of Tags */}
                                <div className="flex flex-wrap justify-center gap-4 px-4 animate-in fade-in slide-in-from-top-4 duration-300 delay-75">
                                    {["Projects", "Contests", "Problem-Solving"].map((tag, i) => (
                                        <div key={i} className="bg-white/40 backdrop-blur-md px-6 py-3 rounded-xl text-gray-900 text-sm font-semibold shadow-lg border border-white/60 hover:bg-white/60 transition-colors duration-300">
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
