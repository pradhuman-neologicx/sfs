"use client"

import Footer from "@/components/new-home/footer"
import Image from "next/image"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"

export default function AboutUsPage() {
    return (
        <main className="w-full pt-16 md:pt-20 bg-white min-h-screen flex flex-col">
            <div className="flex-grow">
                {/* Hero Banner Section */}
                <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 mt-4 md:mt-6 lg:mt-8 mb-12 flex justify-center">
                    <div
                        className="relative w-full max-w-[1600px] h-auto min-h-[350px] md:h-[486px] rounded-3xl md:rounded-[2.5rem] overflow-hidden flex items-center justify-center shadow-lg transition-all duration-300"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: "url('/images/aboutus banner.svg')" }}
                        />
                        {/* Removed Dark Overlay to keep original image brightness */}

                        {/* Text Content */}
                        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-8 md:px-12 text-white w-full py-10 md:py-0">
                            <h1 className="text-4xl md:text-[60px] font-semibold mb-2 md:mb-6 tracking-tight drop-shadow-md leading-tight">
                                About Us
                            </h1>
                            <div className="text-xl md:text-[40px] leading-tight md:leading-[1.2] font-medium drop-shadow">
                                <p>A world that doesn't exist yet.</p>
                                <p>How does a school prepare students for it?</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Building Smarter Schools Section */}
                <div className="w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-[1600px] mb-16 md:mb-24 mt-8 md:mt-16">
                    <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 xl:gap-24">
                        {/* Image Left */}
                        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
                            <div className="relative w-full max-w-[582px] aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm">
                                <Image
                                    src="/images/Building Smarter Schools .svg"
                                    alt="Building Smarter Schools"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Text Right */}
                        <div
                            className="w-full lg:w-1/2 flex flex-col space-y-6 lg:space-y-8"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            <h2 className="text-3xl md:text-[40px] leading-[1.2] font-semibold text-black tracking-tight">
                                Building Smarter Schools <br className="hidden xl:block" />
                                For A Changing World
                            </h2>
                            <div className="text-[16px] leading-relaxed text-[#353535] space-y-6 font-normal">
                                <p>
                                    Schools today are expected to do far more than just teach. They are preparing students for a future that is changing faster than ever before, shaped by new technologies, shifting realities, and skills that didn't even exist a few years ago. Yet, many institutions are left navigating this change without the right support systems in place.
                                </p>
                                <p>
                                    School for Schools was created with a simple belief: schools shouldn't have to face this journey alone.
                                </p>
                                <p>
                                    Founded by a team of educators, administrators, and technologists, SFS works closely with schools to help them adapt, evolve, and stay future-ready without losing sight of what education is truly about. Our approach is practical, collaborative, and rooted in the everyday realities of how schools function.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Intelligent School Systems Section */}
                <div className="w-full bg-[#FAF8F5] py-16 md:py-24">
                    <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-[1600px]">
                        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16 xl:gap-24">
                            {/* Text Left */}
                            <div
                                className="w-full lg:w-1/2 flex flex-col space-y-6 lg:space-y-8"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                <h2 className="text-3xl md:text-[40px] leading-[1.2] font-semibold text-black tracking-tight">
                                    Intelligent School <br className="hidden lg:block" />
                                    Systems
                                </h2>
                                <div className="text-[16px] leading-relaxed text-[#353535] space-y-6 font-normal">
                                    <p>
                                        From AI and Robotics labs to structured STEM programmes and Schools OS, Our indigenous ERP platform built specifically for schools, Every solution is designed to empower educators and create meaningful learning environments for students.
                                    </p>
                                    <p>
                                        At SFS, we don't just introduce technology into schools. We help schools use it with purpose, confidence, and flexibility.
                                    </p>
                                    <p>
                                        Because the future may be uncertain. But with the right partner, schools can move (forward) or
                                        (navigate it) with clarity. Together.
                                    </p>
                                </div>
                            </div>

                            {/* Image Right */}
                            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                                <div className="relative w-full max-w-[582px] aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm">
                                    <Image
                                        src="/images/Intelligent School Systems.svg"
                                        alt="Intelligent School Systems"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reach Us For More Section */}
                <ErpGetDemoSection />
            </div>
            <Footer />
        </main>
    )
}
