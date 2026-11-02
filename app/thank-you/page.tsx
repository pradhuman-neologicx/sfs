import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Sparkles } from "lucide-react";
import Footer from "@/components/new-home/footer";

export const metadata: Metadata = {
  title: "Thank You for Your Interest in SchoolsOS | School For Schools",
  description:
    "Your enquiry has been received. Our team will connect with you shortly to understand your school’s needs and demonstrate how SchoolsOS simplifies everyday school management.",
  openGraph: {
    title: "Thank You for Your Interest in SchoolsOS | School For Schools",
    description:
      "Your enquiry has been received. Our team will connect with you shortly to understand your school’s needs and demonstrate how SchoolsOS simplifies everyday school management.",
    url: "https://schoolforschools.ai/thank-you",
    type: "website",
  },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F7EFE6] via-[#FAF5EE] to-[#EFE7DC] text-[#1E293B] flex flex-col items-center selection:bg-[#FCEEE6] selection:text-[#C4532B] w-full overflow-x-hidden relative font-sans">
      {/* Ambient Background Shading Layers */}
      <div className="absolute inset-0 pointer-events-none -z-0 overflow-hidden" aria-hidden="true">
        {/* Subtle Architectural Dot Matrix */}
        <div className="absolute inset-0 bg-[radial-gradient(#D65B2E_0.8px,transparent_0.8px)] [background-size:28px_28px] opacity-[0.035]" />

        {/* Top Radiant Warm Ambient Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] max-w-[95vw] h-[540px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#FBD7BE]/55 via-[#F8EDE0]/25 to-transparent blur-3xl" />

        {/* Left Side Soft Terracotta Ambient Shade */}
        <div className="absolute top-1/4 -left-32 w-[460px] h-[460px] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-[#F6D0B7]/35 via-[#FAF2E8]/15 to-transparent rounded-full blur-3xl" />

        {/* Right Side Warm Golden Ambient Shade */}
        <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-[#FCDFCA]/45 via-[#FCF5ED]/20 to-transparent rounded-full blur-3xl" />

        {/* Bottom Shaded Vignette Blending to Footer */}
        <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#E4D7C8]/70 to-transparent" />
      </div>

      {/* Main Page Content */}
      <main className="w-full pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 flex flex-col items-center relative flex-1 z-10">
        
        {/* Main 2-Column Responsive Grid */}
        <div className="w-full max-w-[1340px] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-start z-10">
          
          {/* ========================================================= */}
          {/* LEFT COLUMN: HERO CONFIRMATION & CTAS                     */}
          {/* ========================================================= */}
          <div className="flex flex-col w-full">
            {/* Success Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 text-xs font-semibold mb-4 w-fit shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span>Enquiry Successfully Received</span>
            </div>

            {/* Top Gradient Accent Bar */}
            <div className="w-14 sm:w-16 h-1 rounded-full bg-gradient-to-r from-[#4A154B] via-[#9B3C58] to-[#E26D46] mb-4 sm:mb-5" />

            {/* Main Left Heading */}
            <h1 className="font-serif text-[28px] xs:text-3xl sm:text-4xl lg:text-[34px] xl:text-[38px] font-bold tracking-tight text-[#1B2533] leading-[1.2] break-words">
              Thank You for Your Interest in{" "}
              <span className="text-[#C4532B]">
                SchoolsOS!
              </span>
            </h1>

            {/* Paragraph */}
            <p className="text-[#556070] text-sm sm:text-base leading-relaxed mt-3.5 sm:mt-4 font-sans max-w-xl">
              Your enquiry has been received. Our team will connect with you
              shortly to understand your school’s needs and demonstrate how
              SchoolsOS simplifies everyday school management.
            </p>

            {/* Status Strip (Enquiry Status: Received) */}
            <div className="flex items-center gap-3 py-3 sm:py-3.5 border-y border-[#E2D5C5] my-5 sm:my-6 text-xs sm:text-sm max-w-xl">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A7B6E]">
                Enquiry Status:
              </span>
              <span className="inline-flex items-center gap-2 font-semibold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                Received
              </span>
            </div>

            {/* Two Action Buttons - Full-width stacked on mobile, side-by-side on sm+ */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1 w-full max-w-xl">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#C4532B] hover:bg-[#B34017] text-white text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 active:scale-[0.98] text-center"
              >
                <span>Book a Demo</span>
                <ArrowRight className="w-4 h-4 text-white shrink-0" />
              </Link>
              <Link
                href="/SchoolsOS"
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#D5C7B7] bg-white hover:bg-[#FAF6F0] text-[#1B2533] hover:text-[#C4532B] text-xs sm:text-sm font-semibold shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 active:scale-[0.98] text-center"
              >
                <span>Know More About SchoolsOS</span>
                <ArrowRight className="w-4 h-4 text-[#C4532B] shrink-0" />
              </Link>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: DISCOVER SCHOOLSOS & SOFISTO (NO CARD)      */}
          {/* ========================================================= */}
          <div className="flex flex-col w-full">
            {/* Subheading */}
            <span className="text-xs font-bold uppercase tracking-wider text-[#C4532B] block mb-4">
              SMARTER SCHOOL MANAGEMENT STARTS HERE
            </span>

            {/* Top Accent Bar matching Left Column */}
            <div className="w-14 sm:w-16 h-1 rounded-full bg-gradient-to-r from-[#E26D46] via-[#9B3C58] to-[#4A154B] mb-4 sm:mb-5" />

            {/* Main Heading */}
            <h2 className="font-serif text-[28px] xs:text-3xl sm:text-4xl lg:text-[34px] xl:text-[38px] font-bold text-[#1B2533] tracking-tight leading-[1.2] mb-3 sm:mb-4">
              Discover SchoolsOS &amp; SOFISTO
            </h2>

            {/* Description */}
            <p className="text-[#556070] text-sm sm:text-base leading-relaxed font-sans max-w-xl">
              Discover how SchoolsOS streamlines academics, administration and
              daily school operations through one integrated platform.
            </p>

            {/* Secondary Heading: What Is SOFISTO? */}
            <div className="py-4 sm:py-4.5 border-y border-[#E2D5C5] my-5 sm:my-6 max-w-xl">
              <div className="flex items-center gap-2 mb-1.5">
                <Sparkles className="w-4 h-4 text-[#C4532B] shrink-0" />
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1B2533]">
                  What Is SOFISTO?
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#556070] leading-relaxed font-sans">
                Meet SOFISTO, your AI-powered school assistant, designed to
                simplify everyday tasks and make day-to-day school management
                easier.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1 w-full max-w-xl">
              <Link
                href="/SchoolsOS"
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#D5C7B7] bg-white hover:bg-[#FAF6F0] text-[#1B2533] hover:text-[#C4532B] text-xs sm:text-sm font-semibold shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 active:scale-[0.98] text-center"
              >
                <span>Know More About SchoolsOS</span>
                <ArrowRight className="w-4 h-4 text-[#C4532B] shrink-0" />
              </Link>
              <Link
                href="/SchoolsOS#sofisto"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#C4532B] hover:bg-[#B34017] text-white text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 active:scale-[0.98] text-center"
              >
                <span>Discover SOFISTO</span>
                <Sparkles className="w-4 h-4 text-white shrink-0" />
              </Link>
            </div>
          </div>

        </div>
      </main>

      {/* Global Application Footer with Quick Links, Legal Links & Contact details */}
      <Footer />
    </div>
  );
}
