import React from 'react';

const TechLabHero = () => {
    return (
        <section className="relative w-full h-[400px] md:h-[500px] lg:h-[588.58px] flex justify-center mb-64 sm:mb-80 md:mb-[400px] lg:mb-[350px]">
            {/* Background Hero Image */}
            <img
                src="/images/Robotic Hero Page.svg"
                alt="Robotics-AI-STEM Hero"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
            />

            {/* Robotic Rectangle Overlay */}
            <div
                className="absolute top-[280px] sm:top-[320px] md:top-[380px] lg:top-[450px] z-10 w-[95%] lg:w-[1286px] h-auto lg:h-[486px] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)] flex items-center justify-center p-4 md:p-8"
            >
                <img
                    src="/images/Robotic Rectangle.svg"
                    alt="Robotic Rectangle"
                    className="absolute inset-0 w-full h-full object-cover rounded-[24px]"
                />

                {/* Glassmorphism Card */}
                <div className="relative z-20 w-full max-w-[938px] min-h-[400px] sm:min-h-[350px] lg:h-[373px] backdrop-blur-[12px] bg-black/15 rounded-[24px] border border-white/10 p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-2xl">

                    {/* Categories Grid */}
                    <div className="w-full flex flex-wrap justify-center gap-x-4 gap-y-3 md:gap-x-8 md:gap-y-6 mb-6 md:mb-8">
                        {[
                            "STEM", "Robotics", "AI", "Machine Learning",
                            "IoT", "Programming", "Design & Technology"
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-1.5 md:gap-2 text-white font-medium text-sm md:text-lg whitespace-nowrap">
                                <span className="text-white text-lg md:text-xl font-bold">›</span>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    {/* Separator */}
                    <div className="w-full h-[1px] bg-white/20 mb-6 md:mb-8 max-w-[90%] md:max-w-[690px]" />

                    {/* Description */}
                    <p className="text-white/90 text-base md:text-[18px] leading-relaxed max-w-[750px] mb-6 md:mb-8 font-light px-2">
                        Schools encounter these terms often, but learning remains disconnected.
                        Our program connects them into one structured system, so students understand how these concepts work in tandem.
                    </p>

                    {/* CTA Button */}
                    <button className="group flex items-center gap-2 md:gap-3 bg-[#F48120] text-white px-6 py-2.5 md:px-8 md:py-3 rounded-xl font-bold text-base md:text-lg hover:bg-[#e3761b] transition-all duration-300 shadow-lg hover:shadow-orange-500/20">
                        Request a Demo
                        <img
                            src="/images/read more.svg"
                            alt="Read more"
                            className="w-[9px] h-[11px] md:w-[11.2px] md:h-[14px] group-hover:translate-x-1 transition-transform duration-300"
                        />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TechLabHero;
