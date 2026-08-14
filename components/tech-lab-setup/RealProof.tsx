"use client"

import React from 'react';

const RealProof = () => {
    const [cards, setCards] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch('/api/robotics-ai-stem-card');
                const result = await response.json();
                if (result.data) {
                    setCards(result.data);
                }
            } catch (error) {
                console.error("Error loading real proof cards:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) {
        return (
            <div className="w-full py-24 flex justify-center items-center bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F48120]"></div>
            </div>
        );
    }

    if (!cards || cards.length === 0) return null;

    return (
        <section className="w-full py-10 md:py-20 lg:py-24 px-4 xs:px-6 sm:px-10 lg:px-20 bg-white">
            <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 justify-center items-stretch">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className="w-full max-w-[616px] flex flex-col bg-white rounded-b-[24px] overflow-hidden mx-auto border-x-2 border-b-2 border-[#F48120]/10 shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                        {/* 1. Image Part */}
                        <div className="w-full aspect-[616/400] relative overflow-hidden bg-gray-100 flex items-center justify-center">
                            <img
                                src={card.image || "/images/placeholder.svg"}
                                alt={card.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                    target.parentElement!.classList.add('bg-slate-200');
                                    target.parentElement!.innerHTML = '<span class="text-gray-400 font-medium">Image</span>';
                                }}
                            />
                        </div>

                        {/* 2. Title Part */}
                        <div className="pt-6 md:pt-10 pb-4 md:pb-6 px-5 md:px-10 text-center border-b border-[#f7f7f7]">
                            <h2 className="text-[28px] xs:text-[32px] md:text-[36px] font-semibold text-[#353535] leading-tight">
                                {card.title}
                            </h2>
                        </div>

                        {/* 3. Points Part */}
                        <div className="flex-grow px-5 md:px-10 py-5 md:py-6 lg:py-8">
                            {card.subtitle && (
                                <p className="text-[#A2503B] text-[16px] md:text-[18px] font-semibold mb-3 md:mb-6">
                                    {card.subtitle}
                                </p>
                            )}
                            <ul className="space-y-3 sm:space-y-4">
                                {card.points.map((point: string, pIndex: number) => (
                                    <li key={pIndex} className="flex items-start gap-3 text-base md:text-[20px] font-medium text-[#353535] leading-snug">
                                        <div className="mt-1 flex-shrink-0 w-5 h-5 md:w-6 md:h-6 flex items-center justify-center rounded-full bg-[#fff4eb]">
                                            <span className="text-[#F48120] text-sm md:text-lg font-bold">›</span>
                                        </div>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* 4. Footer Part */}
                        <div className="px-5 md:px-10 py-6 md:py-10 border-t border-[#f7f7f7] bg-[#fdfdfd]/50 flex items-center min-h-[110px] md:min-h-[140px]">
                            <p className="text-[13px] sm:text-sm md:text-[16px] text-[#646464] leading-relaxed w-full">
                                {card.footer}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RealProof;
