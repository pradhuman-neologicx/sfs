import React from 'react';

const WhatToExpect = () => {
    return (
        <section className="w-full py-24 px-6 sm:px-10 lg:px-20 bg-white">
            <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center overflow-hidden p-0">

                {/* Left side: Image */}
                <div className="w-full h-full flex justify-center lg:justify-start">
                    <div className="relative w-[605px] h-[612px]">
                        <img
                            src="/images/wht we expect section.svg"
                            alt="Students during Pilot Phase in lab"
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>

                {/* Right side: Content */}
                <div className="w-full flex flex-col justify-center p-8 lg:p-16">
                    <h2 className="text-[40px] md:text-[48px] font-bold text-[#353535] mb-6 leading-[1.2] tracking-tight">
                        What To Expect<br />During The Pilot
                    </h2>

                    <p className="text-[#646464] text-[18px] leading-[30px] mb-8 max-w-[500px]">
                        The pilot phase introduces the program in your school with ongoing guidance and monitoring as follows:
                    </p>

                    <ul className="space-y-6">
                        {[
                            "Classroom coaching and support",
                            "Gradual student skill development",
                            "Regular check-ins and reviews",
                            "Feedback with teachers and leadership",
                            "Curriculum pacing based on readiness",
                            "Progress tracking and reporting"
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-center gap-4">
                                <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                </div>
                                <span className="text-[#4a4a4a] font-semibold text-[16px]">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default WhatToExpect;
