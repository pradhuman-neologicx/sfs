"use client"

import { useState } from "react"
import Footer from "@/components/new-home/footer"
import { Maximize2 } from "lucide-react"

export default function ResourcesPage() {
    const [isRotated, setIsRotated] = useState(false)

    return (
        <main className="w-full pt-16 md:pt-20 bg-white">
            {/* Standard Game Container */}
            <div className={`mx-auto transition-all duration-700 ease-in-out -translate-x-2 md:translate-x-0 ${isRotated ? 'px-0 py-0 mt-4' : 'w-full max-w-[1000px] px-4 md:px-8 py-8 md:py-12'
                }`}>
                <div
                    onClick={() => {
                        if (typeof window !== 'undefined' && window.innerWidth < 768) setIsRotated(!isRotated)
                    }}
                    className={`relative w-full transition-all duration-700 ease-in-out overflow-hidden cursor-pointer flex items-center justify-center ${isRotated
                        ? 'h-screen mb-20 translate-y-0'
                        : 'aspect-[16/5]'
                        }`}
                >
                    {/* Inner wrapper that rotates */}
                    <div className={`absolute transition-all duration-700 origin-center flex items-center justify-center ${isRotated
                        ? 'rotate-90 w-[100vh] h-[100vw] scale-[1.0] sm:rotate-0 sm:w-full sm:h-full sm:scale-100'
                        : 'inset-0 w-full h-full'
                        }`}>
                        <iframe
                            src="https://raghav95nanda.github.io/SFSTrampoline2/flappysfs2.html"
                            className="w-full h-full border-0 pointer-events-auto"
                            style={{ overflow: 'hidden', border: 'none' }}
                            title="Flappy SFS Game"
                            scrolling="no"
                        />
                    </div>

                    {/* Mobile Instruction Overlay */}
                    {!isRotated && (
                        <div className={`absolute inset-0 bg-transparent flex items-center justify-center sm:hidden`}>
                            <button
                                className="bg-[#F48120] text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2"
                            >
                                <Maximize2 size={18} />
                                Tap to Play
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className={`mt-8 md:mt-10 lg:mt-12 text-center pb-12 px-6 sm:px-8 transition-transform duration-700 ${isRotated ? 'translate-y-4 opacity-70' : ''}`}>
                <h1 className="text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#353535] mb-4 leading-tight">
                    Coming Soon!
                </h1>
                <p className="text-base sm:text-[20px] font-normal text-gray-500 max-w-2xl mx-auto mb-8 md:mb-10 lg:mb-12 transition-all leading-relaxed">
                    We’ve been working on something exciting... and it’s coming soon. Stay tuned!
                </p>

                {/* Subscription Form */}
                <div className="flex flex-col items-center w-full">
                    <div className="flex flex-col items-start w-full max-w-[513px]">
                        <label className="text-sm font-medium text-[#353535] mb-2 ml-1">
                            Email
                        </label>
                        <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full sm:w-[350px] md:w-[400px] lg:w-[513px] h-[46px] px-6 border border-gray-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#F48120] bg-gray-50/50 transition-all duration-300 text-base"
                            />
                            <button className="w-full sm:w-auto h-[46px] px-10 bg-[#F48120] text-white font-bold rounded-[8px] hover:bg-[#E0721B] transition-all transform active:scale-95 shadow-lg shadow-orange-500/10 whitespace-nowrap">
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
