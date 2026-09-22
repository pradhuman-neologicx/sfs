"use client"

import Footer from "@/components/new-home/footer"
import Image from "next/image"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import { useEffect, useState } from "react"
import { Linkedin, Twitter, Instagram, Facebook, Youtube, Globe } from "lucide-react"

const socialIcons: Record<string, any> = {
  LinkedIn: Linkedin,
  Instagram: Instagram,
  Facebook: Facebook,
  Twitter: Twitter,
  YouTube: Youtube,
  Website: Globe,
};

const SocialMediaLinks = ({ socialMedia }: { socialMedia: any[] }) => {
  if (!socialMedia || !Array.isArray(socialMedia) || socialMedia.length === 0) return null;

  return (
    <div className="flex items-center gap-4 mt-6 sm:mt-8 justify-center lg:justify-start relative z-20">
      {socialMedia.map((social: any, index: number) => {
        if (!social.Platform) return null;
        
        const Icon = socialIcons[social.Platform];
        if (!Icon) return null;

        const hasValidLink = social.Link && social.Link.trim() !== "";

        return (
          <a 
            key={index}
            href={hasValidLink ? social.Link : "#"} 
            target={hasValidLink ? "_blank" : "_self"}
            rel={hasValidLink ? "noopener noreferrer" : ""}
            onClick={(e) => {
              if (!hasValidLink) {
                e.preventDefault();
                alert(`The ${social.Platform} link has not been added in Strapi yet.`);
              }
            }}
            className={`w-[40px] h-[40px] rounded-[20px] bg-[#FDF8F3] flex items-center justify-center transition-all duration-200 hover:bg-orange-100 shadow-sm relative z-20 ${
              hasValidLink ? "cursor-pointer hover:scale-110" : "cursor-not-allowed opacity-70"
            }`} 
            aria-label={social.Platform}
            title={hasValidLink ? `Visit our ${social.Platform}` : `No ${social.Platform} link provided`}
          >
            <Icon className="w-[18px] h-[18px] text-[#F37521]" />
          </a>
        );
      })}
    </div>
  );
};

export default function AboutUsPage() {
    const [data, setData] = useState<any>(null);
    const [leadersData, setLeadersData] = useState<any>(null);
    const [awardsData, setAwardsData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const [aboutResponse, leadersResponse, awardsResponse] = await Promise.all([
                    fetch('https://strapi.schoolforschools.ai/api/about-uss?populate[HeroSectionAboutus][populate]=*&populate[BuildingSmarterSchools_section][populate]=*'),
                    fetch('https://strapi.schoolforschools.ai/api/our-leaders-aboutuss?populate[Leader_ProfileCard][populate]=*'),
                    fetch('https://strapi.schoolforschools.ai/api/awardsandachievementss?populate[Blog][populate]=*')
                ]);

                const [aboutResult, leadersResult, awardsResult] = await Promise.all([
                    aboutResponse.json(),
                    leadersResponse.json(),
                    awardsResponse.json()
                ]);

                if (aboutResult?.data?.[0]) {
                    setData(aboutResult.data[0]);
                }
                if (leadersResult?.data?.[0]) {
                    setLeadersData(leadersResult.data[0]);
                }
                if (awardsResult?.data?.[0]) {
                    setAwardsData(awardsResult.data[0]);
                }
            } catch (error) {
                console.error("Failed to fetch page data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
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
                <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 mt-4 md:mt-6 lg:mt-8 mb-8 sm:mb-12 flex justify-center">
                    <div
                        className="relative w-full max-w-[1600px] h-auto min-h-[260px] sm:min-h-[350px] md:h-[486px] rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] overflow-hidden flex items-center justify-center shadow-lg transition-all duration-300"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: `url('${data.HeroSectionAboutus?.Hero_Image?.url ? `https://strapi.schoolforschools.ai${data.HeroSectionAboutus.Hero_Image.url}` : "/images/aboutus banner.svg"}')` }}
                        />

                        {/* Text Content */}
                        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-8 md:px-12 text-white w-full py-8 sm:py-10 md:py-0">
                            <h1 className="text-2xl sm:text-4xl md:text-[60px] font-semibold mb-2 md:mb-6 tracking-tight drop-shadow-md leading-tight">
                                {data.HeroSectionAboutus?.Title || "About Us"}
                            </h1>
                            <div className="text-base sm:text-xl md:text-[40px] leading-normal md:leading-[1.2] font-medium drop-shadow">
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
                            <div key={section.id} className="w-full bg-[#FAF8F5] py-10 sm:py-16 md:py-24">
                                <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-[1600px]">
                                    <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-16 xl:gap-24">
                                        {/* Text Left */}
                                        <div
                                            className="w-full lg:w-1/2 flex flex-col space-y-4 sm:space-y-6 lg:space-y-8"
                                            style={{ fontFamily: "'Poppins', sans-serif" }}
                                        >
                                            <h2 className="text-2xl sm:text-3xl md:text-[40px] leading-[1.2] font-semibold text-black tracking-tight">
                                                {section.Heading}
                                            </h2>
                                            <div className="text-[14px] sm:text-[16px] leading-relaxed text-[#353535] space-y-4 sm:space-y-6 font-normal">
                                                {renderParagraphs(section.Brief_description)}
                                            </div>
                                        </div>

                                        {/* Image Right */}
                                        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                                            <div className="relative w-full max-w-[582px] aspect-[4/3] rounded-[16px] sm:rounded-[24px] overflow-hidden shadow-sm">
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
                        <div key={section.id} className="w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-[1600px] mb-10 sm:mb-16 md:mb-24 mt-6 sm:mt-8 md:mt-16">
                            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 xl:gap-24">
                                {/* Image Left */}
                                <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
                                    <div className="relative w-full max-w-[582px] aspect-[4/3] rounded-[16px] sm:rounded-[24px] overflow-hidden shadow-sm">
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
                                    className="w-full lg:w-1/2 flex flex-col space-y-4 sm:space-y-6 lg:space-y-8"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    <h2 className="text-2xl sm:text-3xl md:text-[40px] leading-[1.2] font-semibold text-black tracking-tight">
                                        {section.Heading}
                                    </h2>
                                    <div className="text-[14px] sm:text-[16px] leading-relaxed text-[#353535] space-y-4 sm:space-y-6 font-normal">
                                        {renderParagraphs(section.Brief_description)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* Leaders Section (Combined below Intelligent School Systems) */}
                {leadersData && (
                    <section id="leaders" className="w-full py-12 sm:py-16 md:py-24 bg-gradient-to-b from-[#FAF8F5] via-white to-[#FF6B4A08] border-t border-gray-100">
                        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
                            {/* Leaders Header */}
                            <div className="flex flex-col items-center justify-center text-center mb-8 sm:mb-12 md:mb-16 w-full max-w-[1280px] mx-auto">
                                <h2 
                                    className="text-[#333535] text-[24px] sm:text-[36px] md:text-[48px] leading-tight md:leading-none capitalize text-center w-full"
                                    style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}
                                >
                                    {leadersData?.Badge || "Our Leaders"}
                                </h2>
                                <p 
                                    className="text-[#4A4A4A] text-[15px] sm:text-[18px] md:text-[24px] leading-normal md:leading-[36px] text-center w-full mt-3 sm:mt-4 md:mt-6"
                                    style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
                                >
                                    {leadersData?.Heading || "The minds shaping the future of schools"}
                                </p>
                            </div>

                            {/* Profile Cards */}
                            <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-8 md:gap-16">
                                {leadersData.Leader_ProfileCard?.map((leader: any, index: number) => {
                                    const isReverse = index % 2 !== 0;
                                    return (
                                        <div
                                            key={leader.id}
                                            className={`w-full bg-[#FFFFFF] rounded-[20px] sm:rounded-[32px] md:rounded-[48px] p-5 sm:p-10 xl:p-[64px] flex flex-col ${
                                                isReverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
                                            } items-center gap-6 sm:gap-8 xl:gap-[64px] shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-gray-100/80`}
                                        >
                                            {/* Circular Avatar Container */}
                                            <div className="w-[160px] h-[160px] sm:w-[240px] sm:h-[240px] xl:w-[360px] xl:h-[360px] rounded-full bg-gray-100 shrink-0 overflow-hidden relative shadow-md">
                                                <img 
                                                    src={leader.Profile_Picture?.url ? `https://strapi.schoolforschools.ai${leader.Profile_Picture.url}` : "/images/placeholder.svg"} 
                                                    alt={leader.Name || "Leader Profile"} 
                                                    className="w-full h-full object-cover" 
                                                />
                                            </div>

                                            {/* Text Content Container */}
                                            <div className="flex flex-col w-full max-w-[688px] min-w-0 items-center lg:items-start text-center lg:text-left">
                                                <h3 className="text-[#2D3436] font-['Figtree',_sans-serif] font-black text-[22px] sm:text-[32px] xl:text-[44px] leading-tight xl:leading-none tracking-normal uppercase w-full mb-[8px] sm:mb-[12px] break-words">
                                                    {leader.Name}
                                                </h3>
                                                <span className="inline-flex items-center justify-center bg-[#FDF8F3] text-[#F37521] px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-base xl:text-lg font-semibold w-fit mb-4 sm:mb-8 border border-[#F37521]/10 text-center">
                                                    {leader.designation}
                                                </span>
                                                
                                                {/* Description */}
                                                <div className="font-['Figtree',_sans-serif] font-normal text-[14px] sm:text-[16px] md:text-[18px] leading-[1.7] tracking-normal text-[#636E72] space-y-4 sm:space-y-6">
                                                    {renderParagraphs(leader.Details)}
                                                </div>

                                                <SocialMediaLinks socialMedia={leader.Social_Media} />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* Awards and Achievement Section */}
                {awardsData && (
                    <section className="w-full bg-[#FFFFFF] py-10 sm:py-16 md:py-[80px]">
                        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6 sm:gap-8 md:gap-12">
                            {awardsData.Heading && (
                                <h3 
                                    className="text-[#333535] text-[24px] sm:text-[36px] md:text-[48px] leading-tight md:leading-none capitalize text-center w-full max-w-[624px]"
                                    style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 800 }}
                                >
                                    {awardsData.Heading}
                                </h3>
                            )}
                            
                            {awardsData.Blog?.map((blogItem: any, index: number) => (
                                <div 
                                    key={blogItem.id || index}
                                    className="w-full max-w-[1280px] flex flex-col items-start text-left"
                                >
                                    <div className="flex flex-col items-start justify-center pt-4 sm:pt-8 md:pt-12 px-0 pb-4 sm:pb-6 gap-4 sm:gap-6 md:gap-[36px] w-full max-w-[1158px]">
                                        {/* Badge */}
                                        {blogItem.Badge_Text && (
                                            <span 
                                                className="text-[#F37521] uppercase text-[12px] sm:text-[14px] leading-tight tracking-normal"
                                                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
                                            >
                                                {blogItem.Badge_Text}
                                            </span>
                                        )}

                                        {/* Description */}
                                        {blogItem.Discription && (
                                            <div 
                                                className="text-[#636E72] text-[15px] sm:text-[18px] md:text-[24px] leading-relaxed md:leading-[42px] w-full"
                                                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
                                            >
                                                {typeof blogItem.Discription === 'string'
                                                    ? blogItem.Discription
                                                    : renderParagraphs(blogItem.Discription)}
                                            </div>
                                        )}
                                    </div>

                                    {/* Image */}
                                    {blogItem.Image?.url && (
                                        <div className="w-full h-auto aspect-[16/9] sm:aspect-[1280/563] mt-2 sm:mt-4 md:mt-auto relative rounded-[16px] sm:rounded-[24px] overflow-hidden">
                                            <img 
                                                src={blogItem.Image.url.startsWith('http') ? blogItem.Image.url : `https://strapi.schoolforschools.ai${blogItem.Image.url}`} 
                                                alt={blogItem.Badge_Text || awardsData.Heading || "Awards and Achievements"} 
                                                className="w-full h-full object-cover" 
                                            />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Reach Us For More Section */}
                <ErpGetDemoSection />
            </div>
            <Footer />
        </main>
    )
}
