"use client"

import { useState } from "react"
import Footer from "@/components/new-home/footer"
import { Maximize2 } from "lucide-react"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"

export default function ResourcesPage() {
    const [isRotated, setIsRotated] = useState(false)

    return (
        <main className="w-full pt-16 md:pt-20 bg-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            {/* Standard Game Container */}
            <div className={`mx-auto transition-all duration-700 ease-in-out w-full max-w-[1600px] px-0 sm:px-4 md:px-12 py-2 lg:pb-0 relative`}>
                <div
                    className="relative w-full overflow-hidden aspect-[16/9] sm:aspect-[16/7] lg:aspect-[16/4]"
                >
                    {/* Inner wrapper (Rotation Disabled) */}
                    <div className="absolute inset-0 w-full h-full">
                        <iframe
                            src="https://raghav95nanda.github.io/SFSTrampoline2/flappysfs2.html"
                            className="w-full h-full border-0 pointer-events-auto"
                            style={{ overflow: 'hidden', border: 'none' }}
                            title="Flappy SFS Game"
                            scrolling="no"
                        />
                    </div>
                </div>
            </div>

            <div className={`mt-2 md:mt-3 lg:mt-0 text-center pb-12 px-6 sm:px-8 transition-transform duration-700 ${isRotated ? 'translate-y-4 opacity-70' : ''}`}>
                <h1 className="text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#353535] mb-4 leading-tight">
                    Coming Soon!
                </h1>
                <p className="text-base sm:text-[20px] font-normal text-gray-500 max-w-2xl mx-auto mb-8 md:mb-10 lg:mb-12 transition-all leading-relaxed">
                    We’ve been working on something exciting. Stay Tuned!
                </p>


            </div>

            <ErpGetDemoSection />
            <Footer />
        </main>
    )
}
