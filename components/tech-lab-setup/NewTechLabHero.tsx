"use client";
import React from 'react';

const NewTechLabHero = () => {
    return (
        <section className="relative w-full h-[400px] md:h-[500px] lg:h-[588.58px] flex justify-center mb-40 sm:mb-52 md:mb-[300px] lg:mb-[250px]">
            {/* Background Hero Image */}
            <img
                src="https://strapi.schoolforschools.ai/uploads/Robotic_Hero_Page_eb9d479baa.svg"
                alt="Robotics-AI-STEM Hero"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
            />
            
            {/* Overlay Text on top of the image */}
            <div className="absolute inset-0 z-10 flex flex-col justify-start pt-8 md:pt-12 lg:pt-16 pointer-events-none overflow-hidden w-full">
                <style>{`
                    @keyframes scrollMarquee {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                `}</style>
                <div className="flex whitespace-nowrap min-w-max" style={{ animation: 'scrollMarquee 30s linear infinite' }}>
                    {[...Array(10)].map((_, i) => (
                        <h1 key={i} className="inline-block text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#353535] px-4 md:px-8" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Under <span className="text-[#F48120]">Assembly</span> &ndash; We're building something exciting for you. Please check back soon!
                        </h1>
                    ))}
                </div>
            </div>

            {/* Robotic Rectangle Overlay with Game */}
            <div
                className="absolute top-[280px] sm:top-[320px] md:top-[380px] lg:top-[450px] z-10 w-[95%] lg:w-[1286px] rounded-[24px] overflow-hidden bg-transparent flex flex-col items-center"
            >
                {/* Game iframe and Text */}
                <div className="relative z-20 w-full flex flex-col items-center justify-center p-2 lg:p-4 bg-transparent gap-2">
                    <div className="w-full h-[220px] sm:h-[260px] md:h-[280px] lg:h-[300px] flex-grow-0 rounded-[20px] overflow-hidden relative bg-transparent flex justify-center">
                        <iframe
                            src="/flappy-game/flappysfs2.html"
                            className="w-full h-full max-w-[1000px] border-0 pointer-events-auto bg-transparent"
                            style={{ overflow: 'hidden', border: 'none', background: 'transparent' }}
                            title="Flappy SFS Game"
                            scrolling="no"
                            allowTransparency={true}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewTechLabHero;
