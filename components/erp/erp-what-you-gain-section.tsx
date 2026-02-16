"use client"

export default function ErpWhatYouGainSection() {
    return (
        <section
            className="w-full relative bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: "url('/images/What you gain Cover.svg')",
                minHeight: '400px', // Flexible height
                paddingBottom: '80px' // Add padding for content
            }}
        >
            <div className="w-full h-full flex flex-col items-center justify-start pt-16 px-4">
                <h2 className="text-white font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-tight mb-12 text-center">
                    What You Gain
                </h2>

                <div className="flex flex-col items-center gap-6 w-full max-w-5xl">
                    {/* Row 1: 3 Buttons */}
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 w-full">
                        {/* Button 1: Less Paperwork (Transparent -> Orange Hover) */}
                        <div
                            className="bg-white/20 rounded-xl flex items-center justify-center px-6 gap-3 shadow-lg hover:bg-[#F48120] hover:scale-105 transition-all duration-300 cursor-default group"
                            style={{ height: '60px', minWidth: '220px' }}
                        >
                            <img
                                src="/images/Paper work.svg"
                                alt="Less Paperwork"
                                className="w-6 h-6 object-contain"
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
                            <span className="text-white font-medium text-lg">
                                Less Paperwork
                            </span>
                        </div>

                        {/* Button 2: Saves Staff Time (Transparent -> Orange Hover) */}
                        <div
                            className="bg-white/20 rounded-xl flex items-center justify-center px-6 gap-3 shadow-lg hover:bg-[#F48120] hover:scale-105 transition-all duration-300 cursor-default group"
                            style={{ height: '60px', minWidth: '220px' }}
                        >
                            <img
                                src="/images/Timer.svg"
                                alt="Saves Staff Time"
                                className="w-6 h-6 object-contain"
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
                            <span className="text-white font-medium text-lg">
                                Saves Staff Time
                            </span>
                        </div>

                        {/* Button 3: No Repeated Entries (Transparent -> Orange Hover) */}
                        <div
                            className="bg-white/20 rounded-xl flex items-center justify-center px-6 gap-3 shadow-lg hover:bg-[#F48120] hover:scale-105 transition-all duration-300 cursor-default group"
                            style={{ height: '60px', minWidth: '240px' }}
                        >
                            <img
                                src="/images/No Repeat.svg"
                                alt="No Repeated Entries"
                                className="w-6 h-6 object-contain"
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
                            <span className="text-white font-medium text-lg">
                                No Repeated Entries
                            </span>
                        </div>
                    </div>

                    {/* Row 2: 2 Buttons */}
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 w-full">
                        {/* Button 4: Fewer Manual Errors (Transparent -> Orange Hover) */}
                        <div
                            className="bg-white/20 rounded-xl flex items-center justify-center px-6 gap-3 shadow-lg hover:bg-[#F48120] hover:scale-105 transition-all duration-300 cursor-default group"
                            style={{ height: '60px', minWidth: '240px' }}
                        >
                            <img
                                src="/images/Manual Erros.svg"
                                alt="Fewer Manual Errors"
                                className="w-6 h-6 object-contain"
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
                            <span className="text-white font-medium text-lg">
                                Fewer Manual Errors
                            </span>
                        </div>

                        {/* Button 5: Shared Information Across The School (Transparent -> Orange Hover) */}
                        <div
                            className="bg-white/20 rounded-xl flex items-center justify-center px-6 gap-3 shadow-lg hover:bg-[#F48120] hover:scale-105 transition-all duration-300 cursor-default group"
                            style={{ height: '60px', minWidth: '280px' }}
                        >
                            <img
                                src="/images/Shared.svg"
                                alt="Shared Information"
                                className="w-6 h-6 object-contain"
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
                            <span className="text-white font-medium text-lg text-center leading-tight">
                                Shared Information Across The School
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
