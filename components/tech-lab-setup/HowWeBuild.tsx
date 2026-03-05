import React from 'react';

const HowWeBuild = () => {
    return (
        <section className="w-full bg-transparent py-20 px-6 sm:px-10 lg:px-20 flex flex-col items-center">
            <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-20">
                {/* Left Side: Title and Description */}
                <div className="flex flex-col">
                    <h2 className="text-[40px] md:text-[54px] font-bold text-[#2d2d2d] leading-[1.2] mb-6 tracking-tight">
                        How We Build<br />Meaningful Learning
                    </h2>
                    <p className="text-[#646464] text-[18px] md:text-[20px] leading-relaxed">
                        The curriculum is designed for students, teachers, and the school together.
                    </p>
                </div>

                {/* Right Side: Text and Link */}
                <div className="flex flex-col justify-center space-y-8 mt-2 md:mt-4">
                    <p className="text-[#646464] text-[18px] md:text-[20px] leading-[1.6]">
                        Students explore, apply, and build understanding through structured activities. Teachers receive guidance and support to deliver the program with clarity.
                    </p>

                    <a href="#" className="inline-flex items-center text-[#646464] text-[18px] md:text-[20px] hover:text-[#2d2d2d] transition-colors duration-200">
                        See how the program is implemented <span className="mx-2">→</span> Academic Solutions
                    </a>
                </div>
            </div>

            {/* Separator Line */}
            <div className="w-full max-w-[1280px] h-[1px] bg-[#CECECE]"></div>
        </section>
    );
};

export default HowWeBuild;
