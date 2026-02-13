"use client"

import Image from "next/image"

export default function LabDesignedSection() {
    const stages = [
        {
            title: "Discover",
            desc: "Students build confidence through guided exploration across technology domains.",
            icon: "/images/discover.gif",
        },
        {
            title: "Design",
            desc: "Students gain hands-on mastery by building, experimenting, and learning how complex systems come together.",
            icon: "/images/Design.gif",
        },
        {
            title: "Develop",
            desc: "Students transform ideas into real-world solutions through innovation, entrepreneurship, and applied technology.",
            icon: "/images/Develop.gif",
        },
    ]

    // ... imports

    return (
        <section className="w-full bg-white flex justify-center items-center py-10">
            <div
                className="w-full max-w-[1280px] min-h-[600px] lg:h-[863px] mx-auto px-4 lg:px-8 flex items-center rounded-[24px] lg:rounded-[42px] overflow-hidden py-12 lg:py-0"
                style={{ background: 'linear-gradient(180deg, #D9CBBA 0%, #FFFFFF 25%)' }}
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full h-full">

                    {/* Part 1 & 1.1: Left Content */}
                    <div className="flex flex-col space-y-12 h-full justify-center">

                        {/* Part 1: Header */}
                        <div className="space-y-4 lg:space-y-6 text-center lg:text-left">
                            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
                                Labs Designed <span className="text-[#F48120]">For</span> <br className="hidden lg:block" />
                                The Future
                            </h2>
                            <p className="text-lg lg:text-xl text-gray-600 max-w-lg mx-auto lg:mx-0">
                                Our 6-year curriculum is divided into 3 progressive stages:
                            </p>
                        </div>

                        {/* Part 1: Stages List */}
                        <div className="space-y-6 lg:space-y-8">
                            {stages.map((stage, idx) => (
                                <div key={idx} className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
                                    {/* Icon GIF */}
                                    <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center">
                                        <div className="relative w-14 h-14 sm:w-16 sm:h-16">
                                            <Image
                                                src={stage.icon}
                                                alt={stage.title}
                                                fill
                                                className="object-contain"
                                                unoptimized
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="text-xl lg:text-2xl font-bold text-[#D97706]">{stage.title}</h3>
                                        <p className="text-gray-600 leading-relaxed max-w-md text-sm lg:text-base">
                                            {stage.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* Part 2: Right Image */}
                    <div className="relative w-full h-full flex justify-center items-center order-first lg:order-last">
                        <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[800px]">
                            <Image
                                src="/images/Lab section.png"
                                alt="Labs Designed For The Future Illustration"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
