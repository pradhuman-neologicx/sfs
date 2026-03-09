import type { Metadata } from "next"
import Footer from "@/components/new-home/footer"

export const metadata: Metadata = {
    title: "Resources | School For Schools",
    description: "Official Resources for School For Schools - Flappy SFS Game",
}

export default function ResourcesPage() {
    return (
        <main className="w-full pt-16 md:pt-20 bg-white">
            {/* Game Container */}
            <div className="w-full max-w-[1000px] mx-auto px-4 md:px-8 py-8 md:py-12">
                <div className="relative w-full aspect-[16/5]">
                    <iframe
                        src="https://raghav95nanda.github.io/SFSTrampoline2/flappysfs2.html"
                        className="absolute inset-0 w-full h-full border-0"
                        title="Flappy SFS Game"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>

                <div className="mt-8 md:mt-10 lg:mt-12 text-center pb-8 px-4 sm:px-6">
                    <h1 className="text-3xl md:text-4xl lg:text-[40px] font-semibold text-[#353535] mb-4">
                        Coming Soon!
                    </h1>
                    <p className="text-lg md:text-[20px] font-normal text-gray-500 max-w-2xl mx-auto mb-8 md:mb-10 lg:mb-12 transition-all">
                        We’ve been working on something exciting... and it’s coming soon. Stay tuned!
                    </p>

                    {/* Subscription Form */}
                    <div className="flex flex-col items-center">
                        <div className="flex flex-col items-start w-full max-w-[513px] sm:max-w-fit">
                            <label className="text-sm font-medium text-[#353535] mb-2 ml-1">
                                Email
                            </label>
                            <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full sm:w-[350px] md:w-[400px] lg:w-[513px] h-[46px] px-6 border border-gray-200 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#F48120] bg-gray-50/50 transition-all duration-300"
                                />
                                <button className="w-full sm:w-auto h-[46px] px-10 bg-[#F48120] text-white font-bold rounded-[8px] hover:bg-[#E0721B] transition-all transform active:scale-95 shadow-lg shadow-orange-500/10 whitespace-nowrap">
                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
