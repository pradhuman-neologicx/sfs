"use client";
import React from 'react';
import Image from 'next/image';

const CorePrinciples = () => {
    const [selectedIdx, setSelectedIdx] = React.useState<number | null>(null);
    const [principles, setPrinciples] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch('/api/core-principles-section');
                const result = await response.json();
                if (result.data) {
                    setPrinciples(result.data);
                }
            } catch (error) {
                console.error("Error loading core principles:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const defaultPrinciples = [
        {
            title: "Clarity &\nMeasurability",
            description: "Learning outcomes are defined and tracked so students and teachers know what is being learned and how progress improves.",
            icon: "/images/Core Principles.svg"
        },
        {
            title: "Empowerment &\nOwnership",
            description: "Teachers teach with structure and confidence. Students take responsibility for their learning.",
            icon: "/images/Core Principles.svg"
        },
        {
            title: "Collaboration",
            description: "Students, teachers, and schools work together through shared goals and feedback.",
            icon: "/images/Core Principles.svg"
        },
        {
            title: "Inclusion &\nDifferentiation",
            description: "The curriculum adapts to varied skill levels and learning styles.",
            icon: "/images/Core Principles.svg"
        },
        {
            title: "Flexibility",
            description: "Programs evolve with feedback, technology, and school needs.",
            icon: "/images/Core Principles.svg"
        },
        {
            title: "Real-World\nRelevance",
            description: "Projects connect learning to practical applications and real-world systems.",
            icon: "/images/Core Principles.svg"
        }
    ];

    const displayPrinciples = principles.length > 0 ? principles : defaultPrinciples;

    if (loading && principles.length === 0) {
        return (
            <div className="w-full py-24 flex justify-center items-center bg-[#fffcf7]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F48120]"></div>
            </div>
        );
    }

    return (
        <section className="w-full py-12 md:py-20 lg:py-24 px-4 sm:px-10 lg:px-20 bg-[#fffcf7]">
            <div className="max-w-[1440px] mx-auto">
                <h2 className="text-[30px] md:text-[34px] lg:text-[46px] xl:text-[52px] font-bold xl:font-semibold text-center text-[#111827] mb-8 md:mb-16 tracking-tight">
                    Core Principles
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 xl:gap-10">
                    {displayPrinciples.map((principle, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedIdx(index)}
                            className={`rounded-[24px] p-6 md:p-7 lg:p-8 xl:p-10 border transition-all duration-500 cursor-pointer active:scale-[0.98] ${selectedIdx === index
                                ? "bg-[#F48120] text-white border-[#F48120] shadow-[0_25px_50px_-12px_rgba(244,129,32,0.45)] scale-[1.02]"
                                : "bg-white/40 backdrop-blur-xl border-white/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] hover:bg-white/60 hover:border-white/80"
                                }`}
                        >
                            <div className="flex items-start gap-4 mb-4 md:mb-6">
                                <div className={`w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-[16px] flex items-center justify-center flex-shrink-0 transition-all duration-300 ${selectedIdx === index
                                    ? "bg-white/20"
                                    : "bg-white border border-[#F4F0E5]"
                                    }`}>
                                    <Image
                                        src={principle.icon || "/images/Core Principles.svg"}
                                        alt="Core Principle Icon"
                                        width={32}
                                        height={32}
                                        className={`w-6 h-6 md:w-8 md:h-8 object-contain transition-all duration-300 ${selectedIdx === index
                                            ? "brightness-0 invert"
                                            : "[filter:invert(56%)_sepia(90%)_saturate(1511%)_hue-rotate(344deg)_brightness(97%)_contrast(97%)]"
                                            }`}
                                    />
                                </div>
                                <h3 className={`text-[18px] lg:text-[20px] xl:text-[24px] font-bold leading-snug whitespace-pre-line transition-colors duration-300 mt-1 ${selectedIdx === index
                                    ? "text-white"
                                    : "text-[#111827]"
                                    }`}>
                                    {principle.title}
                                </h3>
                            </div>
                            <p className={`text-[14px] md:text-[15px] lg:text-[16px] xl:text-[18px] leading-relaxed transition-colors duration-300 ${selectedIdx === index
                                ? "text-white/90"
                                : "text-[#646464]"
                                }`}>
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
