"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { getStrapiMediaUrl } from '@/lib/strapi';

const ProgramStages = () => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch('/api/robotics-ai-stem-meaningful-learning');
                const result = await response.json();
                console.log('ProgramStages fetched data:', result);
                if (result.data) {
                    setData(result.data);
                }
            } catch (error) {
                console.error("Error loading ProgramStages data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    // Helper to render rich text blocks from Strapi
    const renderRichText = (blocks: any[], isDark: boolean) => {
        if (!blocks || !Array.isArray(blocks)) return null;
        const listHeadingColor = isDark ? "text-[#f48120]" : "text-[#c65f11]";

        return blocks.map((block: any, idx: number) => {
            if (block.type === 'list') {
                return (
                    <ul key={idx} className="space-y-4 mb-6">
                        {block.children?.map((item: any, i: number) => {
                            const text = item.children?.map((c: any) => c.text).join('') || "";
                            if (!text) return null;
                            return (
                                <li key={i} className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 w-5 h-5 md:w-4 md:h-4 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="md:w-2 md:h-2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    <span className={`text-inherit text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] leading-snug`}>{text}</span>
                                </li>
                            );
                        })}
                    </ul>
                );
            } else if (block.type === 'paragraph') {
                const text = block.children?.map((c: any) => c.text).join('') || "";
                if (!text) return null;

                // Detect if this is the "After this stage..." heading or similar at the start of blocks
                const isHeading = text.toLowerCase().includes("after this stage") || (idx === 0 && blocks.length > 1 && blocks[1].type === 'list');

                if (isHeading) {
                    return (
                        <h4 key={idx} className={`${listHeadingColor} font-semibold text-[15px] md:text-[13px] lg:text-[14px] xl:text-[16px] mb-4 text-center`}>
                            {text}
                        </h4>
                    );
                }

                return (
                    <p key={idx} className="text-inherit text-[15px] lg:text-[14px] xl:text-[15px] leading-relaxed mt-auto pt-4 border-t border-[#f0f0f0]">
                        {text}
                    </p>
                );
            }
            return null;
        });
    };

    if (loading && !data) {
        return (
            <div className="w-full py-20 flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F48120]"></div>
            </div>
        );
    }

    const cards = data?.DetailedCard || data?.detailedCard || data?.detailed_card || [];

    return (
        <section className="w-full py-6 md:py-10 lg:py-14 px-4 sm:px-10 lg:px-12 xl:px-20 bg-transparent flex justify-center relative z-20 -mt-12 md:-mt-32 lg:-mt-56">
            <div className="relative w-full max-w-[1440px] bg-white/5 backdrop-blur-xl py-4 px-8 md:py-6 md:px-12 lg:py-8 lg:px-16 rounded-[48px] border border-white/5">
                <div className="relative w-full max-w-[1278px] mx-auto bg-[#fffcf7]/90 backdrop-blur-md flex flex-col md:flex-row gap-12 md:gap-0 rounded-[32px] shadow-[0_4px_30px_rgba(0,0,0,0.05)] border border-[#fdf9f0]">

                    {cards.map((card: any, index: number) => {
                        const isDark = index === 1; // Middle card (Design) is dark in the design
                        const bgColor = isDark
                            ? "bg-[#333333]/95 backdrop-blur-sm rounded-[32px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] mt-0"
                            : "bg-[#fffcf7] rounded-[32px]";
                        const textColor = isDark ? "text-white" : "text-[#111827]";
                        const subTextColor = isDark ? "text-[#cccccc]" : "text-[#646464]";
                        const listHeadingColor = isDark ? "text-[#f48120]" : "text-[#c65f11]";

                        const cardTitle = card.Title || card.title || "";
                        const cardDescription = card.Description || card.description || "";
                        const cardDescriptionTwo = card.Description_Two || card.description_two || card.descriptionTwo || "";
                        const cardIcon = card.Icon || card.icon || null;
                        const gradeCard = card.Grade_Card || card.grade_card || card.gradeCard || null;
                        const detailData = card.Detail_data || card.detail_data || card.detailData || [];

                        const iconUrl = cardIcon?.url ? getStrapiMediaUrl(cardIcon.url) :
                            (index === 0 ? "/images/Discover Card.svg" : (index === 1 ? "/images/Design CARD.svg" : "/images/Develope Card.svg"));

                        return (
                            <div key={card.id || index} className={`flex-1 flex flex-col p-5 md:p-3 lg:p-4 xl:p-8 min-w-0 relative ${bgColor} transition-transform duration-300 hover:-translate-y-2 hover:z-30`}>
                                <div className="flex justify-center mb-6 relative z-10">
                                    <Image
                                        src={iconUrl}
                                        alt={cardTitle}
                                        width={88}
                                        height={88}
                                        className="w-[72px] h-[72px] md:w-[56px] md:h-[56px] lg:w-[64px] lg:h-[64px] xl:w-[88px] xl:h-[88px] object-contain"
                                    />
                                </div>
                                <h3 className={`text-[28px] md:text-[22px] lg:text-[26px] xl:text-[32px] font-bold text-center ${textColor} mb-2 relative z-10`}>
                                    {cardTitle}
                                </h3>
                                <p className={`text-center ${subTextColor} text-[14px] md:text-[12px] lg:text-[13px] xl:text-[16px] mb-4 relative z-10 whitespace-pre-line`}>
                                    {cardDescription}
                                </p>

                                {gradeCard && (
                                    <div className={`${isDark ? 'bg-[#444444]' : 'bg-[#fff6ee]'} rounded-xl py-4 md:py-2 lg:py-3 xl:py-4 mx-auto w-full max-w-[320px] mb-8 text-center border ${isDark ? 'border-transparent' : 'border-[#ffecd9]'} relative z-10`}>
                                        <div className="text-[#f48120] text-[20px] md:text-[16px] lg:text-[18px] xl:text-[24px] font-bold">
                                            {gradeCard.Title || gradeCard.title}
                                        </div>
                                        <div className={`${subTextColor} text-[13px] md:text-[11px] lg:text-[12px] xl:text-[14px]`}>
                                            {gradeCard.Description || gradeCard.description}
                                        </div>
                                    </div>
                                )}

                                <p className={`${isDark ? 'text-[#cccccc]' : 'text-[#353535]'} text-[14px] md:text-[12px] lg:text-[13px] xl:text-[15px] leading-relaxed mb-6 relative z-10 text-center`}>
                                    {cardDescriptionTwo}
                                </p>

                                <div className={`h-[1px] w-full ${isDark ? 'bg-[#4a4a4a]' : 'bg-[#f0f0f0]'} mb-6 relative z-10`}></div>

                                <div className={`${isDark ? 'text-white' : 'text-[#353535]'} flex-grow relative z-10`}>
                                    {renderRichText(detailData, isDark)}
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default ProgramStages;
