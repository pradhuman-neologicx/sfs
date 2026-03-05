import React from 'react';

const TechLabHero = () => {
    return (
        <section className="relative w-full h-[588.58px] flex justify-center mb-[350px]">
            {/* Background Hero Image */}
            <img
                src="/images/Robotic Hero Page.svg"
                alt="Robotics-AI-STEM Hero"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
            />

            {/* Robotic Rectangle Overlay */}
            <div
                className="absolute top-[450px] z-10 w-[1286px] h-[486px] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)] flex items-center justify-center p-8"
            >
                <img
                    src="/images/Robotic Rectangle.svg"
                    alt="Robotic Rectangle"
                    className="absolute inset-0 w-full h-full object-cover rounded-[24px]"
                />

                {/* Glassmorphism Card */}
                <div className="relative z-20 max-w-4xl w-full backdrop-blur-[12px] bg-black/40 rounded-[32px] border border-white/20 p-10 md:p-12 flex flex-col items-center text-center shadow-2xl">

                    {/* Categories Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 mb-10 w-full justify-items-center">
                        {[
                            "STEM", "Robotics", "AI", "Machine Learning",
                            "IoT", "Programming", "Design & Technology"
                        ].map((item, idx) => (
                            <div key={item} className={`flex items-center gap-2 text-white font-medium text-lg whitespace-nowrap ${idx === 6 ? 'md:col-span-2' : ''}`}>
                                <span className="text-[#F48120] text-xl font-bold">›</span>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    {/* Separator */}
                    <div className="w-full h-[1px] bg-white/20 mb-10 max-w-[80%]" />

                    {/* Description */}
                    <p className="text-white/90 text-xl leading-relaxed max-w-3xl mb-12 font-light">
                        Schools encounter these terms often, but learning remains disconnected.
                        Our program connects them into one structured system, so students understand how these concepts work in tandem.
                    </p>

                    {/* CTA Button */}
                    <button className="group flex items-center gap-3 bg-gradient-to-r from-[#F48120] to-[#FF9D4D] text-white px-10 py-4 rounded-xl font-bold text-lg hover:from-[#e3761b] hover:to-[#f48120] transition-all duration-300 shadow-lg hover:shadow-orange-500/30">
                        Request a Demo
                        <div className="flex flex-col -space-y-2">
                            <span className="text-white group-hover:translate-y-1 transition-transform duration-300">⌄</span>
                            <span className="text-white group-hover:translate-y-1 transition-transform duration-300 delay-75">⌄</span>
                        </div>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TechLabHero;
