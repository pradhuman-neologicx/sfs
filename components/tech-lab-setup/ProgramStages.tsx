import React from 'react';

const ProgramStages = () => {
    return (
        <section className="w-full py-6 md:py-10 lg:py-14 px-4 sm:px-10 lg:px-12 xl:px-20 bg-transparent flex justify-center relative z-20 -mt-12 md:-mt-32 lg:-mt-56">
            {/* The wrapper flex container for the cards */}
            <div className="relative w-full max-w-[1440px] bg-white/5 backdrop-blur-xl py-4 px-8 md:py-6 md:px-12 lg:py-8 lg:px-16 rounded-[48px] border border-white/5">
                <div className="relative w-full max-w-[1278px] mx-auto bg-[#fffcf7]/90 backdrop-blur-md flex flex-col md:flex-row gap-12 md:gap-3 lg:gap-4 xl:gap-8 rounded-[32px] shadow-[0_4px_30px_rgba(0,0,0,0.05)] border border-[#fdf9f0]">

                    {/* 1. Discover Card */}
                    <div className="flex-1 flex flex-col p-5 md:p-3 lg:p-4 xl:p-8 min-w-0">
                        <div className="flex justify-center mb-6">
                            <img src="/images/Discover Card.svg" alt="Discover Icon" className="w-[72px] h-[72px] md:w-[56px] md:h-[56px] lg:w-[64px] lg:h-[64px] xl:w-[88px] xl:h-[88px]" />
                        </div>
                        <h3 className="text-[28px] md:text-[22px] lg:text-[26px] xl:text-[32px] font-bold text-center text-[#111827] mb-2">Discover</h3>
                        <p className="text-center text-[#646464] text-[14px] md:text-[12px] lg:text-[13px] xl:text-[16px] mb-4">No prior experience required</p>

                        <div className="bg-[#fff6ee] rounded-xl py-4 md:py-2 lg:py-3 xl:py-4 mx-auto w-full max-w-[320px] mb-8 text-center border border-[#ffecd9]">
                            <div className="text-[#f48120] text-[20px] md:text-[16px] lg:text-[18px] xl:text-[24px] font-bold">Grades 6-7</div>
                            <div className="text-[#646464] text-[13px] md:text-[11px] lg:text-[12px] xl:text-[14px]">Duration: 2 years</div>
                        </div>

                        <p className="text-[#353535] text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] leading-relaxed mb-6">
                            Students explore how everyday technology works, starting from familiar tools to circuits, code, AI, and systems across key domains.
                        </p>

                        <div className="h-[1px] w-full bg-[#f0f0f0] mb-6"></div>

                        <h4 className="text-[#c65f11] font-semibold text-[15px] md:text-[13px] lg:text-[14px] xl:text-[16px] mb-4">After this stage, students can:</h4>
                        <ul className="space-y-4">
                            {[
                                "Understand technology in daily life",
                                "Gain exposure to programming, electronics, design, robotics, AI, IoT & entrepreneurship",
                                "Build structured projects",
                                "Work individually and in teams",
                                "Connect concepts across domains"
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 w-5 h-5 md:w-4 md:h-4 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="md:w-2 md:h-2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    <span className="text-[#353535] text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] leading-snug">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 2. Design Card (Dark) */}
                    <div className="flex-1 flex flex-col p-5 md:p-3 lg:p-4 xl:p-8 bg-[#333333]/95 backdrop-blur-sm rounded-[32px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] min-w-0 relative overflow-visible mt-0 md:-mt-8 lg:-mt-12 xl:-mt-24">
                        <div className="flex justify-center mb-6 relative z-10">
                            <img src="/images/Design CARD.svg" alt="Design Icon" className="w-[72px] h-[72px] md:w-[56px] md:h-[56px] lg:w-[64px] lg:h-[64px] xl:w-[88px] xl:h-[88px]" />
                        </div>
                        <h3 className="text-[28px] md:text-[22px] lg:text-[26px] xl:text-[32px] font-bold text-center text-white mb-4 relative z-10">Design</h3>
                        <p className="text-center text-[#cccccc] text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] mb-8 relative z-10 leading-relaxed">
                            Prerequisite: foundational awareness in electronics, programming, and robotics
                        </p>

                        <div className="bg-[#444444] rounded-xl py-4 md:py-2 lg:py-3 xl:py-4 mx-auto w-full max-w-[320px] mb-8 text-center relative z-10">
                            <div className="text-[#f48120] text-[20px] md:text-[16px] lg:text-[18px] xl:text-[24px] font-bold">Grades 8-9</div>
                            <div className="text-[#cccccc] text-[13px] md:text-[11px] lg:text-[12px] xl:text-[14px]">(Duration: 2 yrs)</div>
                        </div>

                        <p className="text-[#cccccc] text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] leading-relaxed mb-6 relative z-10">
                            Students build functional prototypes using components, fabrication tools, and code, integrating mechanical and digital systems.
                        </p>

                        <div className="h-[1px] w-full bg-[#4a4a4a] mb-6 relative z-10"></div>

                        <h4 className="text-[#f48120] font-semibold text-[15px] md:text-[13px] lg:text-[14px] xl:text-[16px] mb-4 relative z-10">After this stage, students can:</h4>
                        <ul className="space-y-4 relative z-10">
                            {[
                                "Build custom circuits and PCBs",
                                "Apply programming concepts (e.g., APIs, OOP)",
                                "Use development boards",
                                "Design parts with CAD and fabricate using 3D printers or laser cutters",
                                "Develop basic machine learning applications",
                                "Combine hardware and software into working systems"
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 w-5 h-5 md:w-4 md:h-4 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="md:w-2 md:h-2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    <span className="text-white text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] leading-snug">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 3. Develop Card */}
                    <div className="flex-1 flex flex-col p-5 md:p-3 lg:p-4 xl:p-8 bg-[#fffcf7] rounded-[32px] min-w-0">
                        <div className="flex justify-center mb-6">
                            <img src="/images/Develope Card.svg" alt="Develop Icon" className="w-[72px] h-[72px] md:w-[56px] md:h-[56px] lg:w-[64px] lg:h-[64px] xl:w-[88px] xl:h-[88px]" />
                        </div>
                        <h3 className="text-[28px] md:text-[22px] lg:text-[26px] xl:text-[32px] font-bold text-center text-[#111827] mb-2">Develop</h3>
                        <p className="text-center text-[#646464] text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] mb-8 leading-relaxed">
                            Prerequisite: proficiency in prototyping<br />and tools
                        </p>

                        <div className="bg-[#fff6ee] rounded-xl py-4 md:py-2 lg:py-3 xl:py-4 mx-auto w-full max-w-[320px] mb-8 text-center border border-[#ffecd9]">
                            <div className="text-[#f48120] text-[20px] md:text-[16px] lg:text-[18px] xl:text-[24px] font-bold">Grades 10-12</div>
                            <div className="text-[#646464] text-[13px] md:text-[11px] lg:text-[12px] xl:text-[14px]">Duration: 3 years</div>
                        </div>

                        <p className="text-[#353535] text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] leading-relaxed mb-6">
                            Students identify problems, design solutions, and execute projects independently with mentor support.
                        </p>

                        <div className="h-[1px] w-full bg-[#f0f0f0] mb-6"></div>

                        <h4 className="text-[#c65f11] font-semibold text-[15px] md:text-[13px] lg:text-[14px] xl:text-[16px] mb-4">After this stage, students can:</h4>
                        <ul className="space-y-4 mb-8">
                            {[
                                "Conduct research and analyze feasibility",
                                "Build complete systems or products",
                                "Develop and present business models",
                                "Apply technical and entrepreneurial skills together",
                                "Create a portfolio aligned with future pathways"
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 w-5 h-5 md:w-4 md:h-4 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="md:w-2 md:h-2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    <span className="text-[#353535] text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] leading-snug">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="text-[#646464] text-[15px] lg:text-[14px] xl:text-[15px] leading-relaxed mt-auto pt-4 border-t border-[#f0f0f0]">
                            Programs are sequential, with entry points adjusted based on student readiness and school goals.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ProgramStages;
