import React from 'react';

const CurriculumDifferent = () => {
    return (
        <section className="w-full py-12 md:py-20 lg:py-24 px-6 sm:px-10 lg:px-20 bg-white">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 lg:gap-16 xl:gap-20 items-center">

                {/* Left side: Content */}
                <div className="w-full flex flex-col justify-center order-2 md:order-1 px-0 md:pr-4 lg:pr-10">
                    <h2 className="text-[30px] md:text-[32px] lg:text-[42px] xl:text-[52px] font-bold xl:font-semibold text-[#111827] mb-4 md:mb-6 leading-[1.2] lg:leading-[1.15] tracking-tight text-center md:text-left">
                        What Makes Our<br />Curriculum Different
                    </h2>

                    <p className="text-[#353535] text-[15px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-normal leading-relaxed mb-3 md:mb-4 text-center md:text-left px-2 md:px-0">
                        Students learn to think, reflect, and apply, not just complete tasks.
                    </p>
                    <p className="text-[#353535] text-[15px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-normal leading-relaxed mb-6 md:mb-8 text-center md:text-left px-2 md:px-0">
                        The curriculum supports both learners and teachers. It is outcome-driven and adaptable.
                    </p>

                    <h3 className="text-[#111827] text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] font-bold mb-4 text-center md:text-left">
                        Key differentiators
                    </h3>
                    <ul className="space-y-6">
                        {[
                            "Assessments measure understanding",
                            "Structured guidance for teachers",
                            "Emphasis on critical thinking, collaboration, and creativity",
                            "Meta-skills: adaptability, communication, ownership, self-learning",
                            "Applicable across academic, technical, and career pathways"
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                                <div className="mt-1 flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                </div>
                                <span className="text-[#353535] font-medium text-[14px] md:text-[15px] lg:text-[16px] xl:text-[18px] leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right side: Image */}
                <div className="w-full flex justify-center lg:justify-end order-1 md:order-2">
                    <div className="relative w-full max-w-[450px] md:max-w-full lg:max-w-[600px]">
                        <img
                            src="/images/Curriculum Different.svg"
                            alt="Teacher and student with a robot"
                            className="w-full h-auto object-cover rounded-md"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CurriculumDifferent;
