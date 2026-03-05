import React from 'react';

const CurriculumDifferent = () => {
    return (
        <section className="w-full py-24 px-6 sm:px-10 lg:px-20 bg-white">
            <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                {/* Left side: Content */}
                <div className="w-full flex flex-col justify-center order-2 lg:order-1">
                    <h2 className="text-[40px] md:text-[48px] font-bold text-[#353535] mb-6 leading-tight tracking-tight">
                        What Makes Our<br />Curriculum Different
                    </h2>

                    <p className="text-[#646464] text-[18px] leading-[30px] mb-4">
                        Students learn to think, reflect, and apply, not just complete tasks.
                    </p>
                    <p className="text-[#646464] text-[18px] leading-[30px] mb-8">
                        The curriculum supports both learners and teachers. It is outcome-driven and adaptable.
                    </p>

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
                                <span className="text-[#4a4a4a] font-medium text-[16px] leading-[28px]">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right side: Image */}
                <div className="w-full flex justify-center lg:justify-end order-1 lg:order-2">
                    <div className="relative w-full max-w-[600px]">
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
