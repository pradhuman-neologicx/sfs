"use client";
import React from 'react';

const HowWeBuild = () => {
    const [data, setData] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch('/api/robotics-ai-stem-meaningful-learning');
                const result = await response.json();
                if (result.data) {
                    setData(result.data);
                }
            } catch (error) {
                console.error("Error loading meaningful learning data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const defaultData = {
        Heading: "How We Build Meaningful Learning",
        Description: "The curriculum is designed for students, teachers, and the school together.",
        Detail_Text: "Students explore, apply, and build understanding through structured activities. Teachers receive guidance and support to deliver the program with clarity.\n\nSee how the program is implemented\n→\nAcademic Solutions"
    };

    const displayData = data || defaultData;

    // Helper to parse the detail text specifically for this component's structure
    const parseDetailText = (text: string = "") => {
        if (!text) return {
            mainParagraph: "Students explore, apply, and build understanding through structured activities.",
            linkPrefix: "See how the program is implemented",
            linkSuffix: "Academic Solutions"
        };
        const parts = text.split('\n').filter(p => p.trim() !== '');
        const mainParagraph = parts[0] || "";
        const linkPrefix = parts[1] || "See how the program is implemented";
        const linkSuffix = parts[3] || parts[parts.length - 1] || "Academic Solutions";
        return { mainParagraph, linkPrefix, linkSuffix };
    };

    const parsed = parseDetailText(displayData.Detail_Text || displayData.detailText || "");

    if (loading && !data) {
        return (
            <div className="w-full py-12 flex justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#F48120]"></div>
            </div>
        );
    }

    return (
        <section className="w-full bg-transparent py-10 md:py-16 lg:py-20 px-5 sm:px-10 lg:px-20 flex flex-col items-center">
            <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 lg:gap-24 mb-10 md:mb-16 lg:mb-20">
                {/* Left Side: Title and Description */}
                <div className="flex flex-col text-center md:text-left">
                    <h2 className="text-[28px] xs:text-[32px] md:text-[42px] lg:text-[48px] xl:text-[52px] font-bold text-[#2d2d2d] leading-[1.2] mb-4 md:mb-6 tracking-tight whitespace-pre-line">
                        {displayData.Heading || displayData.heading}
                    </h2>
                    <p className="text-[#646464] text-[15px] xs:text-base md:text-[18px] leading-relaxed">
                        {displayData.Description || displayData.description}
                    </p>
                </div>

                {/* Right Side: Text and Link */}
                <div className="flex flex-col justify-center space-y-5 md:space-y-8 mt-2 md:mt-4 text-center md:text-left">
                    <p className="text-[#646464] text-[15px] xs:text-base md:text-[18px] leading-[1.6]">
                        {parsed.mainParagraph}
                    </p>

                    <div className="flex justify-center md:justify-start">
                        <a href="#" className="inline-flex items-center text-[#646464] text-[15px] xs:text-base md:text-[18px] hover:text-[#2d2d2d] font-medium transition-colors duration-200">
                            {parsed.linkPrefix} <span className="mx-2">→</span> {parsed.linkSuffix}
                        </a>
                    </div>
                </div>
            </div>

            {/* Separator Line */}
            <div className="w-full max-w-[1280px] h-[1px] bg-[#CECECE]"></div>
        </section>
    );
};

export default HowWeBuild;
