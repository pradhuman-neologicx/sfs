"use client";
import React from 'react';
import Image from 'next/image';

const GentleLearning = () => {
    const [data, setData] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch('/api/robotics-ai-stem-gentle-learning-curve-section');
                const result = await response.json();
                if (result.data) {
                    setData(result.data);
                }
            } catch (error) {
                console.error("Error loading gentle learning data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const defaultData = {
        heading: "A Gentle Learning Curve",
        description: "Students are not expected to build advanced projects immediately. The pilot focuses on foundational skills, confidence, and preparation for deeper work.",
        imageUrl: "/images/Gentle Learning.svg"
    };

    const displayData = data || defaultData;

    if (loading && !data) {
        return (
            <div className="w-full h-[400px] flex justify-center items-center bg-[#111827]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F48120]"></div>
            </div>
        );
    }

    return (
        <section className="relative left-1/2 w-screen max-w-none -translate-x-1/2 flex items-center justify-center h-[350px] md:h-[400px] lg:h-[437px] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={displayData.imageUrl}
                    alt="A Gentle Learning Curve"
                    width={1440}
                    height={437}
                    sizes="100vw"
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </div>

            {/* Text Content Overlay */}
            <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center flex flex-col items-center justify-center">
                <h2 className="text-[30px] md:text-[36px] lg:text-[46px] xl:text-[52px] font-bold xl:font-semibold text-white mb-6 tracking-tight">
                    {displayData.heading}
                </h2>

                <p className="text-white text-[15px] md:text-[17px] lg:text-[18px] xl:text-[20px] leading-relaxed md:leading-[32px] max-w-[800px] font-normal">
                    {displayData.description}
                </p>
            </div>
        </section>
    );
};

export default GentleLearning;
