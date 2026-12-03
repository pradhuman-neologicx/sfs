"use client";
import React from 'react';
import Image from 'next/image';

const TechLabHero = () => {
    const [cardData, setCardData] = React.useState<any>(null);
    const [loadingCard, setLoadingCard] = React.useState(true);

    React.useEffect(() => {
        const loadCardData = async () => {
            try {
                const response = await fetch('/api/robotics-ai-stem-request-demo');
                const result = await response.json();
                if (result.data) {
                    setCardData(result.data);
                }
            } catch (error) {
                console.error("Error loading tech lab demo card:", error);
            } finally {
                setLoadingCard(false);
            }
        };

        loadCardData();
    }, []);

    const displayCardData = cardData || {
        imageUrl: "/images/Robotic Rectangle.svg",
        categories: ["STEM", "Robotics", "AI", "Machine Learning", "IoT", "Programming", "Design & Technology"],
        description: "Schools encounter these terms often, but learning remains disconnected. Our program connects them into one structured system, so students understand how these concepts work in tandem.",
        buttonText: "Request a Demo"
    };

    return (
        <section className="relative left-1/2 w-screen max-w-none -translate-x-1/2 h-[280px] sm:h-[320px] md:h-[360px] lg:h-[400px] flex justify-center mb-[240px] sm:mb-[260px] md:mb-[300px] lg:mb-[360px]">
            {/* Clean Hero Background (replaces logo background image) */}
            <div
                className="absolute inset-0 w-full h-full"
                style={{
                    background:
                        "radial-gradient(circle at 50% 42%, rgba(244, 129, 32, 0.12) 0%, rgba(236, 232, 227, 0.9) 45%, #DFDDD9 100%)",
                }}
            />

            {/* Overlay Text */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-12 sm:pt-14 md:pt-16 lg:pt-20 px-4 sm:px-6 pointer-events-none w-full">
                <h1 className="text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#353535] max-w-5xl leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    Coming <span className="text-[#F48120]">Soon</span>
                </h1>
            </div>

            {/* Robotic Rectangle Overlay */}
            <div
                className="absolute top-[160px] sm:top-[190px] md:top-[220px] lg:top-[240px] z-10 w-[95%] lg:w-[1286px] h-auto lg:h-[486px] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)] flex items-center justify-center p-3 sm:p-4 md:p-8 overflow-hidden"
            >
                {loadingCard && !cardData ? (
                    <div className="absolute inset-0 w-full h-full bg-white/20 backdrop-blur-md animate-pulse rounded-[24px]" />
                ) : (
                    <>
                        <Image
                            src={displayCardData.imageUrl}
                            alt="Robotic Rectangle"
                            fill
                            sizes="(max-width: 1024px) 95vw, 1286px"
                            className="object-cover rounded-[24px]"
                        />

                        {/* Glassmorphism Card */}
                        <div className="relative z-20 w-full max-w-[938px] min-h-[320px] sm:min-h-[350px] lg:h-[373px] backdrop-blur-[12px] bg-black/15 rounded-[24px] border border-white/10 p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-2xl">

                            {/* Categories Grid */}
                            <div className="w-full flex flex-wrap justify-center gap-x-2 gap-y-2 xs:gap-x-4 xs:gap-y-3 md:gap-x-8 md:gap-y-6 mb-4 md:mb-8">
                                {displayCardData.categories.map((item: string) => (
                                    <div key={item} className="flex items-center gap-1 md:gap-2 text-white font-medium text-xs xs:text-sm md:text-lg whitespace-nowrap">
                                        <span className="text-white text-base md:text-xl font-bold">›</span>
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Separator */}
                            <div className="w-full h-[1px] bg-white/20 mb-4 md:mb-8 max-w-[90%] md:max-w-[690px]" />

                            {/* Description */}
                            <p className="text-white/90 text-xs xs:text-sm md:text-[18px] leading-relaxed max-w-[750px] mb-4 md:mb-8 font-light px-2">
                                {displayCardData.description}
                            </p>

                            {/* CTA Button */}
                            <button className="group flex items-center gap-2 md:gap-3 bg-[#F48120] text-white px-5 py-2 xs:px-6 xs:py-2.5 md:px-8 md:py-3 rounded-xl font-bold text-sm md:text-lg hover:bg-[#e3761b] transition-all duration-300 shadow-lg hover:shadow-orange-500/20">
                                {displayCardData.buttonText}
                                <Image
                                    src="/images/read more.svg"
                                    alt="Read more"
                                    width={12}
                                    height={14}
                                    className="w-[8px] h-[10px] md:w-[11.2px] md:h-[14px] group-hover:translate-x-1 transition-transform duration-300"
                                />
                            </button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default TechLabHero;
