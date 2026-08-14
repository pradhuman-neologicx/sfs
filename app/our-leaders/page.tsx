import { Linkedin, Twitter } from "lucide-react"
import ErpGetDemoSection from "@/components/new-home/erp-get-demo-section"
import Footer from "@/components/new-home/footer"

export default function OurLeadersPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#FF6B4A15] to-[#4A90D900]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center text-center">
            
            {/* Badge */}
            <div className="animate-fade-in-up mb-8 inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#FF6B4A]/30 bg-[#FF6B4A]/10 text-[#FF6B4A] font-bold text-sm tracking-wide shadow-[0_0_15px_rgba(255,107,74,0.15)] backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,107,74,0.3)]">
              Our Leaders
            </div>

            {/* Main Heading Text */}
            <h1 className="animate-fade-in-up animation-delay-100 max-w-4xl text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#353535] leading-tight md:leading-tight">
              The minds shaping the future of schools
            </h1>
            
          </div>
        </div>
      </section>

      {/* Profile Card Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pb-32">
        <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-[64px]">
          
          {/* First Profile Card */}
          <div className="w-full bg-[#FFFFFF] rounded-[24px] md:rounded-[48px] p-6 sm:p-12 xl:p-[64px] flex flex-col lg:flex-row items-center gap-8 xl:gap-[64px] shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            {/* Circular Image Container */}
            <div className="w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] xl:w-[400px] xl:h-[400px] rounded-full bg-gray-100 shrink-0 overflow-hidden relative">
              <img 
                src="/images/Leader/Rectangle.svg" 
                alt="Mr. Abhishek Bansal Profile" 
                className="w-full h-full object-cover" 
              />
            </div>

            {/* Text Content Container */}
            <div className="flex flex-col w-full max-w-[688px] min-w-0 items-center lg:items-start text-center lg:text-left">
              <h2 className="text-[#2D3436] font-['Figtree',_sans-serif] font-black text-[20px] sm:text-[32px] xl:text-[48px] leading-none tracking-normal uppercase w-full whitespace-nowrap mb-[12px]">
                Mr. ABHISHEK BANSAL
              </h2>
              <h3 className="inline-flex items-center justify-center bg-[#FDF8F3] text-[#F37521] px-5 py-2 rounded-full text-sm sm:text-lg font-semibold w-fit mb-6 sm:mb-8 border border-[#F37521]/10">
                Chairman & Co-founder
              </h3>
              
              {/* Description */}
              <div className="font-['Figtree',_sans-serif] font-normal text-[16px] md:text-[18px] leading-[1.7] tracking-normal text-[#636E72] space-y-6">
                <p>
                  True leadership does more than build and lead successful enterprises. It not only anticipates the future, but also shapes it with transformative ideas.
                </p>
                <p>
                  That's exactly what Mr. Abhishek Bansal endeavours to accomplish with SFS.
                </p>
                <p>
                  As Co-founder and Chairman, he provides the strategic direction, governance and mentorship that drive the organisation's long-term growth. His decision to back SFS stems from a deep conviction that technology can fundamentally transform the way schools operate and educate. More than an investor, he has been a trusted mentor, empowering the organisation to pursue bold ideas with clarity, discipline and purpose.
                </p>
                <p>
                  Under his guidance, SFS continues to build solutions that don't simply address the needs of today, but help define the future of education itself.
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-4 mt-8 justify-center lg:justify-start">
                <a href="#" className="w-[40px] h-[40px] rounded-[20px] bg-[#FDF8F3] flex items-center justify-center transition-colors hover:bg-orange-100 shadow-sm" aria-label="LinkedIn">
                  <Linkedin className="w-[18px] h-[18px] text-[#F37521]" />
                </a>
                <a href="#" className="w-[40px] h-[40px] rounded-[20px] bg-[#FDF8F3] flex items-center justify-center transition-colors hover:bg-orange-100 shadow-sm" aria-label="Twitter">
                  <Twitter className="w-[18px] h-[18px] text-[#F37521]" />
                </a>
              </div>
            </div>
          </div>

          {/* Second Profile Card */}
          <div className="w-full bg-[#FFFFFF] rounded-[24px] md:rounded-[48px] p-6 sm:p-12 xl:p-[64px] flex flex-col lg:flex-row-reverse items-center gap-8 xl:gap-[64px] shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            {/* Circular Image Container */}
            <div className="w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] xl:w-[400px] xl:h-[400px] rounded-full bg-gray-100 shrink-0 overflow-hidden relative">
              <img 
                src="/images/Leader/Rectangle (1).svg" 
                alt="Second Leader Profile" 
                className="w-full h-full object-cover" 
              />
            </div>

            {/* Text Content Container */}
            <div className="flex flex-col w-full max-w-[688px] min-w-0 items-center lg:items-start text-center lg:text-left">
              <h2 className="text-[#2D3436] font-['Figtree',_sans-serif] font-black text-[20px] sm:text-[32px] xl:text-[48px] leading-none tracking-normal uppercase w-full whitespace-nowrap mb-[12px]">
                Mr. GIRISH KUMAR SACHDEV
              </h2>
              <h3 className="inline-flex items-center justify-center bg-[#FDF8F3] text-[#F37521] px-5 py-2 rounded-full text-sm sm:text-lg font-semibold w-fit mb-6 sm:mb-8 border border-[#F37521]/10">
                Executive Director & Founder
              </h3>
              
              {/* Description */}
              <div className="font-['Figtree',_sans-serif] font-normal text-[16px] md:text-[18px] leading-[1.7] tracking-normal text-[#636E72] space-y-6">
                <p>
                  Almost every meaningful innovation begins with a refusal to accept the way things are. True leadership is about challenging the status quo and having the conviction to create a better way forward.
                </p>
                <p>
                  After spending more than two decades working closely with schools, educators and institutional leaders, Girish Kumar Sachdev witnessed first-hand the operational challenges that stood in the way of educational excellence. Instead of accepting them as inevitable, he envisioned a new way for schools to function, where technology serves as an intelligent partner rather than just another software application.
                </p>
                <p>
                  For him, School for Schools is far more than a technology company. It is a mission to free schools from administrative complexity, so educators can devote more time, energy and attention to what truly matters: education.
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-4 mt-8 justify-center lg:justify-start">
                <a href="#" className="w-[40px] h-[40px] rounded-[20px] bg-[#FDF8F3] flex items-center justify-center transition-colors hover:bg-orange-100 shadow-sm" aria-label="LinkedIn">
                  <Linkedin className="w-[18px] h-[18px] text-[#F37521]" />
                </a>
                <a href="#" className="w-[40px] h-[40px] rounded-[20px] bg-[#FDF8F3] flex items-center justify-center transition-colors hover:bg-orange-100 shadow-sm" aria-label="Twitter">
                  <Twitter className="w-[18px] h-[18px] text-[#F37521]" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Reach Us For More Section */}
      <ErpGetDemoSection bgStyle={{ background: '#FFFFFF' }} />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
