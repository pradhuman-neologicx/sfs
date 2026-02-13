"use client"

export default function ErpWhatYouGainSection() {
    return (
        <section
            className="w-full relative bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/images/What you gain Cover.svg')",
                height: '544.38px'
            }}
        >
            <div className="w-full h-full flex flex-col items-center justify-start pt-16">
                <h2 className="text-white font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-tight mb-12">
                    What you gain
                </h2>

                <div className="flex flex-wrap justify-center gap-6">
                    {/* Button 1 */}
                    <div
                        className="bg-white/10 backdrop-blur-sm rounded-[15px] flex items-center px-6 gap-4 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
                        style={{ width: '248px', height: '60px' }}
                    >
                        <img
                            src="/images/Timer.svg"
                            alt="Timer"
                            style={{ width: '19.13px', height: '18px' }}
                        />
                        <span className="text-white font-medium" style={{ fontSize: '20px' }}>
                            Save Time
                        </span>
                    </div>
                </div>
            </div>
        </section>
    )
}
