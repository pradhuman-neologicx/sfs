"use client";
import React from 'react';
import Image from 'next/image';

const TechLabHero = () => {
    const [heroImage, setHeroImage] = React.useState<string | null>(null);
    const [cardData, setCardData] = React.useState<any>(null);
    const [loadingHero, setLoadingHero] = React.useState(true);
    const [loadingCard, setLoadingCard] = React.useState(true);

    React.useEffect(() => {
        const loadHeroData = async () => {
            try {
                const response = await fetch('/api/robotics-ai-stem-hero-section');
                const result = await response.json();
                if (result.data?.heroimage) {
                    setHeroImage(result.data.heroimage);
                }
            } catch (error) {
                console.error("Error loading tech lab hero:", error);
            } finally {
                setLoadingHero(false);
            }
        };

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

        loadHeroData();
        loadCardData();
    }, []);

    const displayHeroImage = heroImage || "/images/Robotic Hero Page.svg";
    const displayCardData = cardData || {
        imageUrl: "/images/Robotic Rectangle.svg",
        categories: ["STEM", "Robotics", "AI", "Machine Learning", "IoT", "Programming", "Design & Technology"],
        description: "Schools encounter these terms often, but learning remains disconnected. Our program connects them into one structured system, so students understand how these concepts work in tandem.",
        buttonText: "Request a Demo"
    };

    return (
        <section className="relative left-1/2 w-screen max-w-none -translate-x-1/2 h-[400px] md:h-[500px] lg:h-[588.58px] flex justify-center mb-[220px] xs:mb-[240px] sm:mb-[280px] md:mb-[360px] lg:mb-[350px]">
            {/* Background Hero Image */}
            {loadingHero && !heroImage ? (
                <div className="absolute inset-0 w-full h-full bg-gray-100 animate-pulse" />
            ) : (
                <Image
                    src={displayHeroImage}
                    alt="Robotics-AI-STEM Hero"
                    width={1440}
                    height={599}
                    priority
                    sizes="100vw"
                    className="absolute inset-0 w-full h-full object-cover"
                />
            )}

            {/* Overlay Text on top of the image */}
            <div className="absolute inset-0 z-10 flex flex-col justify-start pt-8 md:pt-12 lg:pt-16 pointer-events-none overflow-hidden w-full">
                <style>{`
                    @keyframes scrollMarquee {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                `}</style>
                <div className="flex whitespace-nowrap min-w-max" style={{ animation: 'scrollMarquee 30s linear infinite' }}>
                    {[...Array(10)].map((_, i) => (
                        <h1 key={i} className="inline-block text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#353535] px-4 md:px-8" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Under <span className="text-[#F48120]">Assembly</span> &ndash; We&apos;re building something exciting for you. Please check back soon!
                        </h1>
                    ))}
                </div>
            </div>

            {/* Robotic Rectangle Overlay */}
            <div
                className="absolute top-[240px] xs:top-[260px] sm:top-[300px] md:top-[380px] lg:top-[450px] z-10 w-[95%] lg:w-[1286px] h-auto lg:h-[486px] rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)] flex items-center justify-center p-3 sm:p-4 md:p-8 overflow-hidden"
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
