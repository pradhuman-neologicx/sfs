"use client"

import { Linkedin, Twitter, Instagram, Facebook, Youtube, Globe } from "lucide-react"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import Footer from "@/components/new-home/footer"
import { useEffect, useState } from "react"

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
    <div className="flex items-center gap-4 mt-8 justify-center lg:justify-start relative z-20">
      {socialMedia.map((social: any, index: number) => {
        if (!social.Platform) return null;
        
        const Icon = socialIcons[social.Platform];
        if (!Icon) return null;

        // If no link is provided, use # and prevent default so it doesn't jump to the top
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

export default function OurLeadersPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOurLeaders = async () => {
        try {
            const response = await fetch('https://strapi.schoolforschools.ai/api/our-leaders-aboutuss?populate[Leader_ProfileCard][populate]=*');
            const result = await response.json();
            if (result.data && result.data.length > 0) {
                setData(result.data[0]);
            }
        } catch (error) {
            console.error("Failed to fetch our leaders data:", error);
        } finally {
            setLoading(false);
        }
    };

    fetchOurLeaders();
  }, []);

  if (loading) {
      return (
          <main className="min-h-screen bg-gradient-to-b from-[#FF6B4A15] to-[#4A90D900] animate-pulse">
              {/* Hero Section Skeleton */}
              <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
                  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="flex flex-col items-center justify-center text-center">
                          {/* Badge Skeleton */}
                          <div className="w-36 h-9 rounded-full bg-gray-200/80 mb-8"></div>
                          {/* Heading Skeleton */}
                          <div className="w-full max-w-2xl h-10 md:h-14 bg-gray-200/80 rounded-2xl mb-4"></div>
                          <div className="w-3/4 max-w-md h-8 md:h-12 bg-gray-200/70 rounded-xl"></div>
                      </div>
                  </div>
              </section>

              {/* Profile Card Section Skeleton */}
              <section className="relative px-4 sm:px-6 lg:px-8 pb-32">
                  <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-[64px]">
                      {[1, 2].map((idx) => {
                          const isReverse = idx % 2 === 0;
                          return (
                              <div
                                  key={idx}
                                  className={`w-full bg-[#FFFFFF] rounded-[24px] md:rounded-[48px] p-6 sm:p-12 xl:p-[64px] flex flex-col ${
                                      isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
                                  } items-center gap-8 xl:gap-[64px] shadow-sm`}
                              >
                                  {/* Circular Avatar Skeleton */}
                                  <div className="w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] xl:w-[400px] xl:h-[400px] rounded-full bg-gray-200/80 shrink-0"></div>

                                  {/* Content Skeleton */}
                                  <div className="flex flex-col w-full max-w-[688px] items-center lg:items-start text-center lg:text-left space-y-4">
                                      {/* Name Skeleton */}
                                      <div className="w-3/4 h-8 sm:h-12 bg-gray-200/80 rounded-xl"></div>
                                      {/* Designation Skeleton */}
                                      <div className="w-48 h-8 bg-gray-200/70 rounded-full"></div>
                                      {/* Details Paragraph Skeletons */}
                                      <div className="w-full space-y-3 pt-2">
                                          <div className="w-full h-4 bg-gray-200/70 rounded"></div>
                                          <div className="w-11/12 h-4 bg-gray-200/70 rounded"></div>
                                          <div className="w-4/5 h-4 bg-gray-200/70 rounded"></div>
                                          <div className="w-full h-4 bg-gray-200/70 rounded"></div>
                                      </div>
                                      {/* Social Buttons Skeleton */}
                                      <div className="flex items-center gap-4 pt-4">
                                          <div className="w-10 h-10 rounded-full bg-gray-200/80"></div>
                                          <div className="w-10 h-10 rounded-full bg-gray-200/80"></div>
                                      </div>
                                  </div>
                              </div>
                          );
                      })}
                  </div>
              </section>
              <Footer />
          </main>
      );
  }

  if (!data) return null;
  
  const renderRichText = (blocks: any[]) => {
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
    <main className="min-h-screen bg-gradient-to-b from-[#FF6B4A15] to-[#4A90D900]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center text-center">
            
            {/* Badge */}
            <div className="animate-fade-in-up mb-8 inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#FF6B4A]/30 bg-[#FF6B4A]/10 text-[#FF6B4A] font-bold text-sm tracking-wide shadow-[0_0_15px_rgba(255,107,74,0.15)] backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,107,74,0.3)]">
              {data?.Badge || "Our Leaders"}
            </div>

            {/* Main Heading Text */}
            <h1 className="animate-fade-in-up animation-delay-100 max-w-4xl text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#353535] leading-tight md:leading-tight">
              {data?.Heading || "The minds shaping the future of schools"}
            </h1>
            
          </div>
        </div>
      </section>

      {/* Profile Card Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pb-32">
        <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-[64px]">
          
          {data.Leader_ProfileCard?.map((leader: any, index: number) => {
            const isReverse = index % 2 !== 0;
            return (
              <div key={leader.id} className={`w-full bg-[#FFFFFF] rounded-[24px] md:rounded-[48px] p-6 sm:p-12 xl:p-[64px] flex flex-col ${isReverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 xl:gap-[64px] shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}>
                {/* Circular Image Container */}
                <div className="w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] xl:w-[400px] xl:h-[400px] rounded-full bg-gray-100 shrink-0 overflow-hidden relative">
                  <img 
                    src={leader.Profile_Picture?.url ? `https://strapi.schoolforschools.ai${leader.Profile_Picture.url}` : "/images/placeholder.svg"} 
                    alt={leader.Name || "Leader Profile"} 
                    className="w-full h-full object-cover" 
                  />
                </div>

                {/* Text Content Container */}
                <div className={`flex flex-col w-full max-w-[688px] min-w-0 items-center lg:items-start text-center lg:text-left`}>
                  <h2 className="text-[#2D3436] font-['Figtree',_sans-serif] font-black text-[20px] sm:text-[32px] xl:text-[48px] leading-none tracking-normal uppercase w-full whitespace-nowrap mb-[12px]">
                    {leader.Name}
                  </h2>
                  <h3 className="inline-flex items-center justify-center bg-[#FDF8F3] text-[#F37521] px-5 py-2 rounded-full text-sm sm:text-lg font-semibold w-fit mb-6 sm:mb-8 border border-[#F37521]/10">
                    {leader.designation}
                  </h3>
                  
                  {/* Description */}
                  <div className="font-['Figtree',_sans-serif] font-normal text-[16px] md:text-[18px] leading-[1.7] tracking-normal text-[#636E72] space-y-6">
                    {renderRichText(leader.Details)}
                  </div>

                  {/* Social Icons */}
                  <SocialMediaLinks socialMedia={leader.Social_Media} />
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* Reach Us For More Section */}
      <ErpGetDemoSection bgStyle={{ background: '#FFFFFF' }} />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}

