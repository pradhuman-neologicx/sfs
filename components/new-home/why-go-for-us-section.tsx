"use client"

import { useState } from "react"

const TABS = [
    "LEARNING TO EVOLVE",
    "LEARNING AT OUR CORE",
    "LEARNING TO BUILD BRIDGES",
    "LEARNING MUST NEVER STOP",
    "LEARNING IS AN ADVENTURE"
]

export default function WhyGoForUsSection() {
    const [activeTab, setActiveTab] = useState(TABS[0])

    const handlePrev = () => {
        const currentIndex = TABS.indexOf(activeTab)
        const prevIndex = (currentIndex - 1 + TABS.length) % TABS.length
        setActiveTab(TABS[prevIndex])
    }

    const handleNext = () => {
        const currentIndex = TABS.indexOf(activeTab)
        const nextIndex = (currentIndex + 1) % TABS.length
        setActiveTab(TABS[nextIndex])
    }

    return (
        <section className="w-full bg-white py-16 lg:py-24">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Part 1: Header Section */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-[52px] font-semibold text-gray-900 mb-6 font-outfit">
                        Why Go <span className="text-[#F48120]">For</span> Us?
                    </h2>
                    <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                        We combine expertise in education with cutting-edge technology to <br className="hidden md:block" />
                        deliver solutions that truly make a difference.
                    </p>
                </div>

                {/* Part 2: Tab Controller */}
                <div className="flex justify-center mb-16 relative z-10">
                    <div className="flex flex-nowrap overflow-x-auto gap-4 pb-4 scrollbar-hide no-scrollbar max-w-full">
                        {TABS.map((tab) => {
                            const isActive = activeTab === tab
                            return (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`
                                        relative px-6 py-3 text-sm font-semibold uppercase tracking-wide
                                        transition-all duration-300 rounded-lg border whitespace-nowrap
                                        ${isActive
                                            ? "border-[#F48120] text-[#F48120] bg-white shadow-sm after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-8 after:border-t-[#F48120] after:border-transparent after:pointer-events-none"
                                            : "border-gray-100 text-gray-500 bg-white hover:border-gray-200 hover:text-gray-700"
                                        }
                                    `}
                                >
                                    {tab}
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
                            <BannerContent activeTab={activeTab} />
                        </div>

                        {/* Right Column - Dynamic GIF */}
                        <div className="relative flex items-center justify-center">
                            <BannerGif activeTab={activeTab} />
                        </div>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={handlePrev}
                        className="absolute left-2 md:left-4 lg:left-8 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center z-20 hover:scale-110 transition-transform cursor-pointer"
                    >
                        <img
                            src="/images/Left.svg"
                            alt="Previous"
                            className="w-4 h-3 md:w-[29.73px] md:h-[17.47px]"
                        />
                    </button>
                    <button
                        onClick={handleNext}
                        className="absolute right-2 md:right-4 lg:right-8 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center z-20 hover:scale-110 transition-transform cursor-pointer"
                    >
                        <img
                            src="/images/Right.svg"
                            alt="Next"
                            className="w-4 h-3 md:w-[29.73px] md:h-[17.47px]"
                        />
                    </button>
                </div>
            </div>
        </section>
    )
}

function BannerContent({ activeTab }: { activeTab: string }) {
    const BANNER_DATA: Record<string, { title: string, description: string }> = {
        Ladder: {
            title: "We’re Learning to <br />Evolve",
            description: "Headed for the cutting edge of EduTech, we’re upskilling every day"
        },
        DNA: {
            title: "We have Learning at our Core",
            description: "Founded by serial edupreneurs with decades of experience and legacy"
        },
        Bridges: {
            title: "We’re Learning to Build Bridges",
            description: "Connecting students with opportunities through innovative pathways"
        },
        Steps: {
            title: "Learning Must Never Stop",
            description: "Empowering lifelong learning for everyone, everywhere"
        },
        Adventure: {
            title: "Learning is an Adventure",
            description: "Discovering new horizons and embracing the joy of exploration"
        }
    }

    const getBannerKey = (tab: string) => {
        switch (tab) {
            case "LEARNING TO EVOLVE": return "Ladder"
            case "LEARNING AT OUR CORE": return "DNA"
            case "LEARNING TO BUILD BRIDGES": return "Bridges"
            case "LEARNING MUST NEVER STOP": return "Steps"
            case "LEARNING IS AN ADVENTURE": return "Adventure"
            default: return "Ladder"
        }
    }

    const currentKey = getBannerKey(activeTab)
    const content = BANNER_DATA[currentKey]

    if (!content) return null

    return (
        <div className="max-w-xl animate-fade-in transition-all duration-300">
            <h3
                className="text-2xl md:text-3xl lg:text-[40px] font-semibold leading-tight text-black"
                dangerouslySetInnerHTML={{ __html: content.title }}
            />
            <p className="text-base md:text-xl lg:text-[24px] font-normal text-gray-600 mt-6 leading-relaxed">
                {content.description}
            </p>
        </div>
    )
}

function BannerGif({ activeTab }: { activeTab: string }) {
    const GIF_DATA: Record<string, string> = {
        Ladder: "/images/Ladder to bridge .gif",
        DNA: "/images/Ladder to DNA.gif",
        Bridges: "/images/Ladder to bridge .gif",
        Steps: "/images/Ladder to infinite.gif",
        Adventure: "/images/Ladder to Core.gif"
    }

    const getBannerKey = (tab: string) => {
        switch (tab) {
            case "LEARNING TO EVOLVE": return "Ladder"
            case "LEARNING AT OUR CORE": return "DNA"
            case "LEARNING TO BUILD BRIDGES": return "Bridges"
            case "LEARNING MUST NEVER STOP": return "Steps"
            case "LEARNING IS AN ADVENTURE": return "Adventure"
            default: return "Ladder"
        }
    }

    const currentKey = getBannerKey(activeTab)
    const gifSrc = GIF_DATA[currentKey]

    return (
        <div className="relative w-full h-full flex items-center justify-center p-4">
            <img
                src={gifSrc}
                alt={`${currentKey} animation`}
                className="w-[80%] h-auto max-h-[90%] object-contain mix-blend-multiply"
                style={{ mixBlendMode: 'multiply' }}
            />
        </div>
    )
}
