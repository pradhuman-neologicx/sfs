import React from 'react';

const ProgramStages = () => {
    return (
        <section className="w-full py-10 px-6 sm:px-10 lg:px-20 bg-white flex justify-center mt-negative-some-amount relative z-20">
            {/* The wrapper background card for the outer cards */}
            <div className="relative w-full max-w-[1280px] bg-[#fffcf7] rounded-[32px] pt-16 pb-16 px-6 lg:px-12 flex flex-col lg:flex-row shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-[#fdf9f0]">

                {/* 1. Discover Card */}
                <div className="flex-1 flex flex-col p-8 lg:pr-12">
                    <div className="flex justify-center mb-6">
                        <img src="/images/Discover Card.svg" alt="Discover Icon" className="w-[88px] h-[88px]" />
                    </div>
                    <h3 className="text-[32px] font-bold text-center text-[#111827] mb-2">Discover</h3>
                    <p className="text-center text-[#646464] text-[16px] mb-8">No prior experience required</p>

                    <div className="bg-[#fff6ee] rounded-xl py-4 mx-auto w-full max-w-[320px] mb-8 text-center border border-[#ffecd9]">
                        <div className="text-[#f48120] text-[24px] font-bold">Grades 6-7</div>
                        <div className="text-[#646464] text-[14px]">Duration: 2 years</div>
                    </div>

                    <p className="text-[#353535] text-[15px] leading-relaxed mb-6">
                        Students explore how everyday technology works, starting from familiar tools to circuits, code, AI, and systems across key domains.
                    </p>

                    <div className="h-[1px] w-full bg-[#f0f0f0] mb-6"></div>

                    <h4 className="text-[#c65f11] font-semibold text-[16px] mb-4">After this stage, students can:</h4>
                    <ul className="space-y-4">
                        {[
                            "Understand technology in daily life",
                            "Gain exposure to programming, electronics, design, robotics, AI, IoT & entrepreneurship",
                            "Build structured projects",
                            "Work individually and in teams",
                            "Connect concepts across domains"
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                                <div className="mt-1 flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                </div>
                                <span className="text-[#353535] text-[15px] leading-snug">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Vertical Divider 1 */}
                {/* Removing the vertical divider line as it's not strictly separating the black card, it seems the black card overlays. */}

                {/* 2. Design Card (Dark) - Overlapping */}
                <div className="flex-1 relative lg:-mt-32 lg:-mb-32 z-10 mx-auto w-full max-w-[426px]">
                    <div className="bg-[#333333] rounded-[32px] w-[426px] h-[901px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col p-8 lg:p-12 relative overflow-hidden mx-auto">
                        <div className="flex justify-center mb-6 relative z-10">
                            <img src="/images/Design CARD.svg" alt="Design Icon" className="w-[88px] h-[88px]" />
                        </div>
                        <h3 className="text-[32px] font-bold text-center text-white mb-4 relative z-10">Design</h3>
                        <p className="text-center text-[#cccccc] text-[15px] mb-8 relative z-10 leading-relaxed">
                            Prerequisite: foundational awareness in electronics, programming, and robotics
                        </p>

                        <div className="bg-[#444444] rounded-xl py-4 mx-auto w-full mb-8 text-center relative z-10">
                            <div className="text-[#f48120] text-[24px] font-bold">Grades 8-9</div>
                            <div className="text-[#cccccc] text-[14px]">(Duration: 2 yrs)</div>
                        </div>

                        <p className="text-[#cccccc] text-[15px] leading-relaxed mb-6 relative z-10">
                            Students build functional prototypes using components, fabrication tools, and code, integrating mechanical and digital systems.
                        </p>

                        <div className="h-[1px] w-full bg-[#4a4a4a] mb-6 relative z-10"></div>

                        <h4 className="text-[#f48120] font-semibold text-[16px] mb-4 relative z-10">After this stage, students can:</h4>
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
                                    <div className="mt-1 flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    <span className="text-white text-[15px] leading-snug">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* 3. Develop Card */}
                <div className="flex-1 flex flex-col p-8 lg:pl-12">
                    <div className="flex justify-center mb-6">
                        <img src="/images/Develope Card.svg" alt="Develop Icon" className="w-[88px] h-[88px]" />
                    </div>
                    <h3 className="text-[32px] font-bold text-center text-[#111827] mb-2">Develop</h3>
                    <p className="text-center text-[#646464] text-[15px] mb-8 leading-relaxed">
                        Prerequisite: proficiency in prototyping<br />and tools
                    </p>

                    <div className="bg-[#fff6ee] rounded-xl py-4 mx-auto w-full max-w-[320px] mb-8 text-center border border-[#ffecd9]">
                        <div className="text-[#f48120] text-[24px] font-bold">Grades 10-12</div>
                        <div className="text-[#646464] text-[14px]">Duration: 3 years</div>
                    </div>

                    <p className="text-[#353535] text-[15px] leading-relaxed mb-6">
                        Students identify problems, design solutions, and execute projects independently with mentor support.
                    </p>

                    <div className="h-[1px] w-full bg-[#f0f0f0] mb-6"></div>

                    <h4 className="text-[#c65f11] font-semibold text-[16px] mb-4">After this stage, students can:</h4>
                    <ul className="space-y-4 mb-8">
                        {[
                            "Conduct research and analyze feasibility",
                            "Build complete systems or products",
                            "Develop and present business models",
                            "Apply technical and entrepreneurial skills together",
                            "Create a portfolio aligned with future pathways"
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                                <div className="mt-1 flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                </div>
                                <span className="text-[#353535] text-[15px] leading-snug">{item}</span>
                            </li>
                        ))}
                    </ul>

                    <p className="text-[#646464] text-[15px] leading-relaxed mt-auto pt-4 border-t border-[#f0f0f0]">
                        Programs are sequential, with entry points adjusted based on student readiness and school goals.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default ProgramStages;
