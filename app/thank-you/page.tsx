import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Phone, Mail } from "lucide-react";
import Footer from "@/components/new-home/footer";

export const metadata: Metadata = {
  title: "Application Received — Thank You | School For Schools",
  description:
    "We have safely received your inquiry and will review all details within 24 business hours.",
  openGraph: {
    title: "Application Received — Thank You | School For Schools",
    description:
      "We have safely received your inquiry and will review all details within 24 business hours.",
    url: "https://schoolforschools.ai/thank-you",
    type: "website",
  },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-[#FBF7F0] text-[#1E293B] flex flex-col items-center selection:bg-[#FCEEE6] selection:text-[#C4532B] w-full">
      {/* Main Page Content */}
      <main className="w-full pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col items-center relative flex-1">
        {/* Background Subtle Warm Ambient Glow */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[900px] max-w-full h-[450px] bg-gradient-to-b from-[#FCEEE6]/70 via-[#FDF8F3]/30 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Main 2-Column Responsive Grid: Left (Hero + Admissions Concierge) & Right (What Happens Next) */}
      <div className="w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-start z-10">
        
        {/* ========================================================= */}
        {/* LEFT COLUMN: HERO (NO CONTAINER) + ADMISSIONS CONCIERGE   */}
        {/* ========================================================= */}
        <div className="flex flex-col">
          {/* Top Gradient Accent Bar */}
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#4A154B] via-[#9B3C58] to-[#E26D46] mb-5" />

          {/* Heading - Unboxed & Natural */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[52px] font-medium tracking-tight text-[#1B2533] leading-[1.14]">
            Application Received —{" "}
            <span className="italic font-serif text-[#3D1445] font-normal">
              Thank
            </span>{" "}
            <span className="font-serif text-[#C85327] font-semibold">You!</span>
          </h1>

          {/* Subtitle / Paragraph */}
          <p className="text-[#556070] text-sm sm:text-base leading-relaxed mt-4 font-sans">
            We are delighted to welcome your family to this journey. Our dedicated
            admissions council has safely received your inquiry and will review
            all details within{" "}
            <strong className="font-semibold text-[#1E293B]">
              24 business hours
            </strong>
            .
          </p>

          {/* Standard Confirmation Metadata Strip (Clean typography, NO pill container) */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3.5 border-y border-[#E8DDD0] my-6 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C7E70]">
                REF ID:
              </span>
              <span className="font-mono font-bold text-[#1E293B]">
                #MK-2025-0842
              </span>
            </div>
            <span className="hidden sm:inline text-[#D8CEBF]">•</span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C7E70]">
                SUBMITTED:
              </span>
              <span className="font-medium text-[#1E293B]">
                Today, 11:42 AM
              </span>
            </div>
            <span className="hidden sm:inline text-[#D8CEBF]">•</span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C7E70]">
                STATUS:
              </span>
              <span className="font-semibold text-emerald-700">
                Received
              </span>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-3">
            <Link
              href="/SchoolsOS/dashboard"
              aria-label="Back to Dashboard"
              title="Back to Dashboard"
              className="w-10 h-10 rounded-xl border border-[#D8CEBF] bg-white hover:bg-[#F9F6F0] text-[#334155] hover:text-[#1E293B] transition-all active:scale-95 flex items-center justify-center shadow-2xs shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D65B2E] to-[#B8441A] hover:from-[#C85025] hover:to-[#A73C14] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 active:scale-95"
            >
              <span>Book Priority Tour</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Contact Section Styled Exactly Like User Reference Pattern */}
          <div className="mt-8 pt-8 border-t border-[#E8DDD0]">
            <div className="text-sm font-normal text-[#475569] mb-1 font-sans">
              Contact Us
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1B2533] tracking-tight">
              Get In Touch
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mt-3 leading-relaxed max-w-lg font-sans">
              Have an urgent question or wish to reschedule your consultation?
              Feel free to reach out to our admissions team directly.
            </p>

            {/* Contact Card with Phone & Email (Matches User's Reference Card) */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 shadow-xs mt-6 max-w-lg">
              {/* Phone Row */}
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-[#1A5B40] shrink-0 stroke-[1.75]" />
                <a
                  href="tel:+919311898992"
                  className="text-base sm:text-lg text-[#1E293B] font-medium hover:text-[#C4532B] transition-colors"
                >
                  +91 9311898992
                </a>
              </div>

              {/* Divider Line */}
              <div className="border-b border-[#E2E8F0] my-4 sm:my-5" />

              {/* Email Row */}
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-[#1A5B40] shrink-0 stroke-[1.75]" />
                <a
                  href="mailto:info@schoolforschools.ai"
                  className="text-base sm:text-lg text-[#1E293B] font-medium hover:text-[#C4532B] transition-colors"
                >
                  info@schoolforschools.ai
                </a>
              </div>
            </div>

            {/* Subtle Hours & Confirmation Note */}
            <div className="text-xs text-[#71685C] mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 max-w-lg px-1">
              <span>Support Hours: Mon–Fri, 9:00 AM – 6:00 PM</span>
              <span className="text-[#8C7E70]">Receipt dispatched to email</span>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: WHAT HAPPENS NEXT (TIMELINE & PROSPECTUS)   */}
        {/* ========================================================= */}
        <div className="flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#C4532B] block mb-1">
                NEXT STEPS
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E293B]">
                What Happens Next
              </h2>
            </div>

            <span className="text-xs text-[#71685C] font-medium tracking-wide shrink-0">
              Estimated 2–3 Days
            </span>
          </div>

          {/* Stepper Timeline (Separate individual cards, no outer box) */}
          <div className="relative flex flex-col gap-4 pl-1">
            {/* Connecting Vertical Line */}
            <div className="absolute left-[15px] top-6 bottom-6 w-0.5 bg-[#E8DDD0] -z-0" />

            {/* Step 1 Card */}
            <div className="relative flex items-start gap-3 sm:gap-4 z-10">
              <div className="w-8 h-8 rounded-full bg-[#D65B2E] text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0 mt-1">
                1
              </div>
              <div className="flex-1 bg-white border border-[#EFE7DC] rounded-2xl p-5 sm:p-6 shadow-xs hover:border-[#D65B2E]/40 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-[#1E293B] text-base sm:text-lg">
                    Application Review
                  </h3>
                  <span className="text-xs font-semibold text-amber-700 shrink-0">
                    In Progress
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
                  Our admissions council evaluates submitted student records,
                  academic focus areas, and class cohort availability with
                  attentive care.
                </p>
              </div>
            </div>

            {/* Step 2 Card */}
            <div className="relative flex items-start gap-3 sm:gap-4 z-10">
              <div className="w-8 h-8 rounded-full bg-white border-2 border-[#D8CEBF] text-[#71685C] font-bold flex items-center justify-center text-sm shrink-0 mt-1">
                2
              </div>
              <div className="flex-1 bg-white border border-[#EFE7DC] rounded-2xl p-5 sm:p-6 shadow-xs hover:border-[#D65B2E]/40 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-[#1E293B] text-base sm:text-lg">
                    Admissions Consultation
                  </h3>
                  <span className="text-xs font-medium text-[#64748B] shrink-0">
                    Within 24 hrs
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
                  A dedicated counselor contacts your family via phone or
                  scheduled video call to understand your child&apos;s distinct
                  aspirations and address questions.
                </p>
              </div>
            </div>

            {/* Step 3 Card */}
            <div className="relative flex items-start gap-3 sm:gap-4 z-10">
              <div className="w-8 h-8 rounded-full bg-white border-2 border-[#D8CEBF] text-[#71685C] font-bold flex items-center justify-center text-sm shrink-0 mt-1">
                3
              </div>
              <div className="flex-1 bg-white border border-[#EFE7DC] rounded-2xl p-5 sm:p-6 shadow-xs hover:border-[#D65B2E]/40 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-[#1E293B] text-base sm:text-lg">
                    Campus Visit &amp; Prospectus Handover
                  </h3>
                  <span className="text-xs font-semibold text-[#C4532B] shrink-0">
                    Final Step
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
                  Experience our innovative classrooms, maker labs, and arts
                  pavilion firsthand with an immersive personal campus
                  walkthrough.
                </p>
              </div>
            </div>
          </div>

          {/* Curriculum & Insights Prospectus Download Banner */}
          <div className="mt-5 bg-white border border-[#EFE7DC] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#C4532B] block">
                CURRICULUM &amp; INSIGHTS
              </span>
              <span className="font-bold text-base sm:text-lg text-[#1E293B] block mt-0.5">
                Academic Prospectus 2025–26
              </span>
            </div>

            <button
              type="button"
              className="w-full sm:w-auto bg-[#2B1432] hover:bg-[#3E1C48] text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all text-center cursor-pointer active:scale-95 shadow-xs"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>
      </main>

      {/* Global Application Footer */}
      <Footer />
    </div>
  );
}
