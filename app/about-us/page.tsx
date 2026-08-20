"use client"

import Footer from "@/components/new-home/footer"
import Image from "next/image"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import { useEffect, useState } from "react"

export default function AboutUsPage() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAboutUs = async () => {
            try {
                const response = await fetch('https://strapi.schoolforschools.ai/api/about-uss?populate[HeroSectionAboutus][populate]=*&populate[BuildingSmarterSchools_section][populate]=*');
                const result = await response.json();
                setData(result.data[0]);
            } catch (error) {
                console.error("Failed to fetch about us data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAboutUs();
    }, []);

    if (loading) {
        return (
            <main className="w-full pt-16 md:pt-20 bg-white min-h-screen flex flex-col animate-pulse">
                <div className="flex-grow">
                    {/* Hero Banner Skeleton */}
                    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 mt-4 md:mt-6 lg:mt-8 mb-12 flex justify-center">
                        <div className="w-full max-w-[1600px] h-[350px] md:h-[486px] rounded-3xl md:rounded-[2.5rem] bg-gray-200/80 flex flex-col items-center justify-center p-8 space-y-4">
                            <div className="w-64 h-12 bg-gray-300/80 rounded-2xl"></div>
                            <div className="w-3/4 max-w-xl h-8 bg-gray-300/70 rounded-xl"></div>
                        </div>
                    </div>

                    {/* Dynamic Section Skeletons */}
                    {[1, 2].map((idx) => {
                        const isReverse = idx % 2 === 0;
                        return (
                            <div
                                key={idx}
                                className={`w-full py-16 md:py-24 ${isReverse ? "bg-[#FAF8F5]" : "bg-white"}`}
                            >
                                <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-[1600px]">
                                    <div
                                        className={`flex flex-col ${
                                            isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
                                        } items-center gap-10 lg:gap-16 xl:gap-24`}
                                    >
                                        <div className="w-full lg:w-1/2 space-y-6">
                                            <div className="w-3/4 h-10 bg-gray-200/80 rounded-xl"></div>
                                            <div className="space-y-3">
                                                <div className="w-full h-4 bg-gray-200/70 rounded"></div>
                                                <div className="w-11/12 h-4 bg-gray-200/70 rounded"></div>
                                                <div className="w-4/5 h-4 bg-gray-200/70 rounded"></div>
                                            </div>
                                        </div>
                                        <div className="w-full lg:w-1/2 flex justify-center">
                                            <div className="w-full max-w-[582px] aspect-[4/3] rounded-[24px] bg-gray-200/80"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <Footer />
            </main>
        );
    }

    if (!data) return null;

    const renderParagraphs = (blocks: any[]) => {
        if (!blocks || !Array.isArray(blocks)) return null;
        return blocks.map((block: any, idx: number) => {
            if (block.type === 'paragraph') {
                const text = block.children?.map((c: any) => c.text).join('') || "";
                if (!text) return null;
                return (
                    <p key={idx}>
                        {text}
                    </p>
                );
            }
            return null;
        });
    };

    return (
        <main className="w-full pt-16 md:pt-20 bg-white min-h-screen flex flex-col">
            <div className="flex-grow">
                {/* Hero Banner Section */}
                <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 mt-4 md:mt-6 lg:mt-8 mb-12 flex justify-center">
                    <div
                        className="relative w-full max-w-[1600px] h-auto min-h-[350px] md:h-[486px] rounded-3xl md:rounded-[2.5rem] overflow-hidden flex items-center justify-center shadow-lg transition-all duration-300"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: `url('${data.HeroSectionAboutus?.Hero_Image?.url ? `https://strapi.schoolforschools.ai${data.HeroSectionAboutus.Hero_Image.url}` : "/images/aboutus banner.svg"}')` }}
                        />
                        {/* Removed Dark Overlay to keep original image brightness */}

                        {/* Text Content */}
                        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-8 md:px-12 text-white w-full py-10 md:py-0">
                            <h1 className="text-4xl md:text-[60px] font-semibold mb-2 md:mb-6 tracking-tight drop-shadow-md leading-tight">
                                {data.HeroSectionAboutus?.Title || "About Us"}
                            </h1>
                            <div className="text-xl md:text-[40px] leading-tight md:leading-[1.2] font-medium drop-shadow">
                                {data.HeroSectionAboutus?.Description?.split('\n').filter((line: string) => line.trim() !== '').map((line: string, i: number) => (
                                    <p key={i}>{line}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Dynamic Building Smarter Schools / Intelligent School Systems Sections */}
                {data.BuildingSmarterSchools_section?.map((section: any, index: number) => {
                    const isEven = index % 2 === 0;

                    if (!isEven) {
                        return (
                            <div key={section.id} className="w-full bg-[#FAF8F5] py-16 md:py-24">
                                <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-[1600px]">
                                    <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16 xl:gap-24">
                                        {/* Text Left */}
                                        <div
                                            className="w-full lg:w-1/2 flex flex-col space-y-6 lg:space-y-8"
                                            style={{ fontFamily: "'Poppins', sans-serif" }}
                                        >
                                            <h2 className="text-3xl md:text-[40px] leading-[1.2] font-semibold text-black tracking-tight">
                                                {section.Heading}
                                            </h2>
                                            <div className="text-[16px] leading-relaxed text-[#353535] space-y-6 font-normal">
                                                {renderParagraphs(section.Brief_description)}
                                            </div>
                                        </div>

                                        {/* Image Right */}
                                        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                                            <div className="relative w-full max-w-[582px] aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm">
                                                <Image
                                                    src={section.Image?.url ? `https://strapi.schoolforschools.ai${section.Image.url}` : "/images/placeholder.svg"}
                                                    alt={section.Heading || "Section Image"}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    }

                    return (
                        <div key={section.id} className="w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-[1600px] mb-16 md:mb-24 mt-8 md:mt-16">
                            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 xl:gap-24">
                                {/* Image Left */}
                                <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
                                    <div className="relative w-full max-w-[582px] aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm">
                                        <Image
                                            src={section.Image?.url ? `https://strapi.schoolforschools.ai${section.Image.url}` : "/images/placeholder.svg"}
                                            alt={section.Heading || "Section Image"}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Text Right */}
                                <div
                                    className="w-full lg:w-1/2 flex flex-col space-y-6 lg:space-y-8"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    <h2 className="text-3xl md:text-[40px] leading-[1.2] font-semibold text-black tracking-tight">
                                        {section.Heading}
                                    </h2>
                                    <div className="text-[16px] leading-relaxed text-[#353535] space-y-6 font-normal">
                                        {renderParagraphs(section.Brief_description)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* Reach Us For More Section */}
                <ErpGetDemoSection />
            </div>
            <Footer />
        </main>
    )
}
