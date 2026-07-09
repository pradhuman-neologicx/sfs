"use client";
import React from 'react';

const NewTechLabHero = () => {
    return (
        <section className="relative w-full h-[400px] md:h-[500px] lg:h-[588.58px] flex justify-center mb-64 sm:mb-80 md:mb-[400px] lg:mb-[350px]">
            {/* Background Hero Image */}
            <img
                src="https://strapi.schoolforschools.ai/uploads/Robotic_Hero_Page_eb9d479baa.svg"
                alt="Robotics-AI-STEM Hero"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
            />

            {/* Robotic Rectangle Overlay with Game */}
            <div
                className="absolute top-[280px] sm:top-[320px] md:top-[380px] lg:top-[450px] z-10 w-[95%] lg:w-[1286px] h-[400px] sm:h-[450px] lg:h-[486px] rounded-[24px] overflow-hidden bg-transparent"
            >
                {/* Game iframe and Text */}
                <div className="relative z-20 w-full h-full flex flex-col items-center justify-center p-2 lg:p-4 bg-transparent gap-2">
                    <div className="w-full flex-grow rounded-[20px] overflow-hidden relative bg-transparent">
                        <iframe
                            src="/flappy-game/flappysfs2.html"
                            className="w-full h-full border-0 pointer-events-auto bg-transparent"
                            style={{ overflow: 'hidden', border: 'none', background: 'transparent' }}
                            title="Flappy SFS Game"
                            scrolling="no"
                            allowTransparency={true}
                        />
                    </div>
                    <div className="text-white text-base md:text-lg lg:text-xl font-semibold tracking-wide text-center" style={{ fontFamily: "'Poppins', sans-serif", color: "#353535" }}>
                        Under assembly
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewTechLabHero;
