import React from 'react';

const CorePrinciples = () => {
    const principles = [
        {
            title: "Clarity &\nMeasurability",
            description: "Learning outcomes are defined and tracked so students and teachers know what is being learned and how progress improves."
        },
        {
            title: "Empowerment &\nOwnership",
            description: "Teachers teach with structure and confidence. Students take responsibility for their learning."
        },
        {
            title: "Collaboration",
            description: "Students, teachers, and schools work together through shared goals and feedback."
        },
        {
            title: "Inclusion &\nDifferentiation",
            description: "The curriculum adapts to varied skill levels and learning styles."
        },
        {
            title: "Flexibility",
            description: "Programs evolve with feedback, technology, and school needs."
        },
        {
            title: "Real-World\nRelevance",
            description: "Projects connect learning to practical applications and real-world systems."
        }
    ];

    return (
        <section className="w-full py-12 md:py-20 lg:py-24 px-4 sm:px-10 lg:px-20 bg-[#fffcf7]">
            <div className="max-w-[1440px] mx-auto">
                <h2 className="text-[30px] md:text-[34px] lg:text-[46px] xl:text-[52px] font-bold xl:font-semibold text-center text-[#111827] mb-8 md:mb-16 tracking-tight">
                    Core Principles
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 xl:gap-10">
                    {principles.map((principle, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-[24px] p-6 md:p-7 lg:p-8 xl:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-[#f5f5f5] transition-all duration-300 group hover:bg-[#F48120] active:bg-[#F48120] cursor-pointer hover:-translate-y-1 active:scale-95"
                        >
                            <div className="flex items-start gap-4 mb-4 md:mb-6">
                                <div className="w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-[16px] bg-[#fff6ee] flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-white/20 group-active:bg-white/20">
                                    <img
                                        src="/images/Core Principles.svg"
                                        alt="Core Principle Icon"
                                        className="w-6 h-6 md:w-8 md:h-8 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert group-active:brightness-0 group-active:invert"
                                    />
                                </div>
                                <h3 className="text-[18px] lg:text-[20px] xl:text-[24px] font-bold text-[#111827] leading-snug whitespace-pre-line transition-colors duration-300 group-hover:text-white group-active:text-white mt-1">
                                    {principle.title}
                                </h3>
                            </div>
                            <p className="text-[#646464] text-[14px] md:text-[15px] lg:text-[16px] xl:text-[18px] leading-relaxed transition-colors duration-300 group-hover:text-white/90 group-active:text-white/90">
                                {principle.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CorePrinciples;
