"use client";
import React from 'react';
import Image from 'next/image';

const WhatToExpect = () => {
    const [data, setData] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch('/api/robotics-ai-stem-what-to-expect-section');
                const result = await response.json();
                if (result.data) {
                    setData(result.data);
                }
            } catch (error) {
                console.error("Error loading what to expect data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const defaultData = {
        heading: "What To Expect\nDuring The Pilot",
        description: "The pilot phase introduces the program in your school with ongoing guidance and monitoring as follows:",
        points: [
            "Classroom coaching and support",
            "Gradual student skill development",
            "Regular check-ins and reviews",
            "Feedback with teachers and leadership",
            "Curriculum pacing based on readiness",
            "Progress tracking and reporting"
        ],
        imageUrl: "/images/wht we expect section.svg"
    };

    const displayData = data || defaultData;

    if (loading && !data) {
        return (
            <div className="w-full py-24 flex justify-center items-center bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F48120]"></div>
            </div>
        );
    }

    return (
        <section className="w-full py-12 md:py-20 lg:py-24 px-6 sm:px-10 lg:px-16 xl:px-20 bg-white">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 xl:gap-24 items-center">

                {/* Left side: Image */}
                <div className="w-full flex justify-center md:justify-start">
                    <div className="relative w-full max-w-[400px] md:max-w-full lg:max-w-[600px]">
                        <Image
                            src={displayData.imageUrl}
                            alt="What to Expect"
                            width={605}
                            height={612}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>

                {/* Right side: Content */}
                <div className="w-full flex flex-col justify-center py-6 md:py-16">
                    <h2 className="text-[30px] md:text-[34px] lg:text-[42px] xl:text-[52px] font-bold xl:font-semibold text-[#111827] mb-6 leading-[1.2] tracking-tight text-center md:text-left whitespace-pre-line">
                        {displayData.heading}
                    </h2>

                    <p className="text-[#353535] text-[15px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-normal leading-relaxed mb-8 max-w-[550px] text-center md:text-left mx-auto md:mx-0 px-2 md:px-0">
                        {displayData.description}
                    </p>

                    <ul className="space-y-6">
                        {displayData.points.map((item: string, idx: number) => (
                            <li key={idx} className="flex items-center gap-4">
                                <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#f48120] text-white">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                </div>
                                <span className="text-[#353535] font-medium text-[14px] md:text-[15px] lg:text-[16px] xl:text-[18px]">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default WhatToExpect;
