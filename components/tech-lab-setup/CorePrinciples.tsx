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
        <section className="w-full py-24 px-6 sm:px-10 lg:px-20 bg-[#fffcf7]">
            <div className="max-w-[1280px] mx-auto">
                <h2 className="text-[40px] md:text-[48px] font-bold text-center text-[#353535] mb-16 tracking-tight">
                    Core Principles
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {principles.map((principle, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-[24px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#f0f0f0] transition-colors duration-300 group hover:bg-[#F48120] cursor-pointer"
                        >
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-[60px] h-[60px] rounded-[16px] bg-[#fff6ee] flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-white/20">
                                    <img
                                        src="/images/Core Principles.svg"
                                        alt="Core Principle Icon"
                                        className="w-8 h-8 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                                    />
                                </div>
                                <h3 className="text-[20px] font-bold text-[#353535] leading-snug whitespace-pre-line transition-colors duration-300 group-hover:text-white mt-2">
                                    {principle.title}
                                </h3>
                            </div>
                            <p className="text-[#646464] text-[16px] leading-[26px] transition-colors duration-300 group-hover:text-white">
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
