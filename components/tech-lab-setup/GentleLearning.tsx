import React from 'react';

const GentleLearning = () => {
    return (
        <section className="w-full relative flex items-center justify-center h-[437px]">
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
                <img
                    src="/images/Gentle Learning.svg"
                    alt="A Gentle Learning Curve"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Text Content Overlay */}
            <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center flex flex-col items-center justify-center">
                <h2 className="text-[40px] md:text-[48px] font-bold text-white mb-6 tracking-tight">
                    A Gentle Learning Curve
                </h2>

                <p className="text-white text-[18px] md:text-[20px] leading-[32px] max-w-[800px]">
                    Students are not expected to build advanced projects immediately. The pilot focuses on foundational skills, confidence, and preparation for deeper work.
                </p>
            </div>
        </section>
    );
};

export default GentleLearning;
