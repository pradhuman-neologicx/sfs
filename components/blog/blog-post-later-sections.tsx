"use client";

import {
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Users,
  ShieldCheck,
  Building2,
  GraduationCap,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { COMPARISON_ROWS, FAQS } from "@/components/blog/blog-post-content-data";

interface BlogPostLaterSectionsProps {
  scrollToSection: (id: string) => void;
  openFaqIndex: number | null;
  onFaqToggle: (index: number | null) => void;
}

export default function BlogPostLaterSections({
  scrollToSection,
  openFaqIndex,
  onFaqToggle,
}: BlogPostLaterSectionsProps) {
  return (
    <>
<section id="stakeholders" className="w-full py-12 sm:py-16 lg:py-20 bg-surface-container-low scroll-mt-20 sm:scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 sm:gap-10 lg:gap-12">
              <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  COMMUNITY BENEFIT
                </span>
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                  Who is School For Schools For? <span className="text-[#f48120]">Every Stakeholder</span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                  A school management ecosystem is not valuable only to administrators. Students and parents are important participants in the everyday flow of school information.
                </p>
              </div>

              {/* 4 Stakeholder Cards from Doc */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center font-bold">
                    <Building2 className="w-5 h-5 text-[#f48120]" />
                  </div>
                  <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">For School Leaders</h3>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Improved operational visibility across school processes, helping leaders guide institutional direction with reliable information.
                  </p>
                </div>

                <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5 text-[#f48120]" />
                  </div>
                  <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">For Administrators</h3>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Easier access to information needed throughout the day without repetitive searching across separate files and disconnected apps.
                  </p>
                </div>

                <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center font-bold">
                    <GraduationCap className="w-5 h-5 text-[#f48120]" />
                  </div>
                  <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">For Teachers</h3>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Bringing frequently used academic and administrative functions—attendance, timetables, and homework—into a straightforward digital environment.
                  </p>
                </div>

                <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f48120] border border-orange-200/60 flex items-center justify-center font-bold">
                    <Users className="w-5 h-5 text-[#f48120]" />
                  </div>
                  <h3 className="font-title-md text-base sm:text-lg font-bold text-on-surface">For Parents &amp; Students</h3>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Clearer access to timetables, homework assignments, transport updates, and notifications through the organised mobile application.
                  </p>
                </div>
              </div>

              {/* Stakeholder Circle Image */}
              <div className="p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-5 relative w-full aspect-[16/11] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container max-w-lg mx-auto lg:max-w-none">
                  <Image
                    src="/images/blog/blog_img-005.png"
                    alt="School stakeholders collaborating smoothly"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 450px"
                    className="object-contain p-2 sm:p-3"
                  />
                </div>

                <div className="lg:col-span-7 flex flex-col gap-2.5 sm:gap-3">
                  <span className="font-label-xs text-xs uppercase tracking-wider text-primary font-bold">
                    THE REAL BENEFIT
                  </span>
                  <h3 className="font-headline-sm text-lg sm:text-xl font-bold text-on-surface">
                    The Benefit is Not Simply Digitisation. It is a Connection.
                  </h3>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    When different stakeholders can access the information relevant to them through the same wider ecosystem, communication becomes less fragmented. Schools include people with different roles, responsibilities and levels of digital familiarity—technology therefore begins to adapt to the way people naturally communicate.
                  </p>
                </div>
              </div>

              {/* Chapter Pagination Footer */}
              <div className="pt-6 border-t border-neutral-200/80 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">Section 06 &bull; Stakeholders</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("future-ready")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48120] hover:underline cursor-pointer group"
                >
                  <span>Next: Future-Ready Schools</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 8. SECTION: FUTURE-READY SCHOOLS & EVALUATIVE CRITERIA                     */}
          {/* ========================================================================= */}
          <section id="future-ready" className="w-full py-12 sm:py-16 lg:py-20 bg-surface scroll-mt-20 sm:scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 sm:gap-10 lg:gap-12">
              <div className="max-w-3xl flex flex-col gap-2.5 sm:gap-3">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  FORWARD-LOOKING EDUCATION
                </span>
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                  What Makes a School <span className="text-[#f48120]">&ldquo;Future-Ready&rdquo;</span>?
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-on-surface-variant leading-relaxed">
                  A future-ready school is not necessarily the school with the greatest number of screens, applications or digital devices. Technology alone does not make education better.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  <p>
                    A future-ready school adopts useful technologies without losing sight of what education is ultimately about: <em>students, teachers, learning and human development.</em>
                  </p>
                  <p>
                    That requires schools to think beyond short-term digitisation. They need systems that can support evolving expectations, growing amounts of information, and emerging technologies such as artificial intelligence.
                  </p>
                  <p>
                    School For Schools has signalled a broader interest in areas such as <strong>Robotics, AI, and STEM</strong>, preparing students to respond to tomorrow&apos;s educational environment.
                  </p>

                  {/* Practical Standard Card from Doc */}
                  <div className="p-4 sm:p-6 rounded-2xl bg-surface-container-lowest border-l-4 border-[#f48120] border border-surface-container shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#f48120] block mb-1">
                      The Evaluative Standard
                    </span>
                    <p className="font-semibold text-on-surface italic text-sm sm:text-base leading-relaxed">
                      &ldquo;Technology should solve problems before it creates new possibilities. That is a useful standard against which any school management system can be evaluated.&rdquo;
                    </p>
                  </div>
                </div>

                {/* Right Image */}
                <div className="lg:col-span-5 w-full max-w-lg mx-auto lg:max-w-none p-3 sm:p-4 lg:p-6 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-3">
                  <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container">
                    <Image
                      src="/images/blog/blog_img-006.png"
                      alt="Future-Ready School Architecture"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 500px, 450px"
                      className="object-contain p-3 sm:p-4"
                    />
                  </div>
                  <p className="text-xs text-on-surface-variant italic text-center">
                    Comprehensive digital architecture supporting long-term institutional evolution.
                  </p>
                </div>
              </div>

              {/* Chapter Pagination Footer */}
              <div className="pt-6 border-t border-neutral-200/80 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">Section 07 &bull; Future-Ready Schools</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("comparison")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48120] hover:underline cursor-pointer group"
                >
                  <span>Next: SchoolsOS vs Traditional</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 9. SECTION: TRADITIONAL ERP VS SCHOOLSOS COMPARISON MATRIX                 */}
          {/* ========================================================================= */}
          <section
            id="comparison"
            className="w-full py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-stone-50/70 via-white to-stone-50/40 border-y border-surface-container scroll-mt-20 sm:scroll-mt-24"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-8 sm:gap-10 lg:gap-12">
              <div className="text-center flex flex-col items-center gap-2.5 max-w-3xl mx-auto">
                <span className="font-label-xs text-xs text-primary uppercase tracking-wider font-bold">
                  SYSTEMIC COMPARISON
                </span>
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl lg:text-4xl text-on-surface font-extrabold tracking-tight">
                  SchoolsOS vs <span className="text-[#f48120]">Traditional School Administration</span>
                </h2>
                <p className="font-body-md text-xs sm:text-sm md:text-base text-on-surface-variant leading-relaxed max-w-2xl">
                  Traditional administration often results in a digital version of fragmentation. An integrated approach connects relevant school processes into one ecosystem:
                </p>
              </div>

              {/* Side-by-Side Comparison Grid with Real Doc Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
                {/* Left Column: Traditional Administration */}
                <div className="p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-white border border-rose-200/80 shadow-xs flex flex-col justify-between gap-5 sm:gap-6">
                  <div>
                    <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-rose-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200/80 flex items-center justify-center font-bold shadow-2xs">
                          <Building2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-title-md text-base sm:text-lg font-bold text-gray-900">
                            Traditional School Administration
                          </h3>
                          <p className="text-xs text-rose-600 font-medium">Siloed tools &amp; manual paperwork</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-semibold border border-rose-200">
                        Legacy Setup
                      </span>
                    </div>

                    <div className="space-y-3 sm:space-y-3.5 pt-4 sm:pt-5">
                      {COMPARISON_ROWS.map((col, idx) => (
                        <div
                          key={idx}
                          className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-rose-50/40 border border-rose-100 flex items-start gap-3"
                        >
                          <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                            <XCircle className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <h4 className="text-xs sm:text-sm font-bold text-gray-900">
                                {col.traditionalTitle}
                              </h4>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-rose-600 border border-rose-200 shrink-0">
                                {col.category}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed">
                              {col.traditionalDesc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-rose-100 text-xs text-rose-700 font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                    <span>Moving between separate files and apps creates digital fragmentation</span>
                  </div>
                </div>

                {/* Right Column: SchoolsOS Connected Ecosystem */}
                <div className="p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-white border-2 border-[#f48120]/60 shadow-lg flex flex-col justify-between gap-5 sm:gap-6 relative overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-orange-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#f48120] to-[#e07212] text-white flex items-center justify-center font-bold shadow-xs">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-title-md text-base sm:text-lg font-bold text-gray-900">
                            SchoolsOS Connected Ecosystem
                          </h3>
                          <p className="text-xs text-[#f48120] font-bold">Unified AI-powered architecture</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-orange-50 text-[#f48120] font-bold border border-orange-200">
                        Connected Standard
                      </span>
                    </div>

                    <div className="space-y-3 sm:space-y-3.5 pt-4 sm:pt-5">
                      {COMPARISON_ROWS.map((col, idx) => (
                        <div
                          key={idx}
                          className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-orange-50/40 border border-orange-200/70 flex items-start gap-3 hover:bg-orange-50/70 transition-colors"
                        >
                          <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <h4 className="text-xs sm:text-sm font-bold text-gray-900">
                                {col.schoolsOSTitle}
                              </h4>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-[#f48120] border border-orange-200 font-semibold shrink-0">
                                {col.category}
                              </span>
                            </div>
                            <p className="text-xs text-gray-700 leading-relaxed">
                              {col.schoolsOSDesc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-orange-100 text-xs text-emerald-700 font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span>Important school processes work together within the same ecosystem</span>
                  </div>
                </div>
              </div>

              {/* Bottom Key Takeaway Callout Banner - Real Doc Quote */}
              <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-white border border-surface-container shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#f48120] flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-on-surface">
                      School For Schools Guiding Principle
                    </h4>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      &ldquo;Technology should not become one more thing for a school to manage. It should help the school manage better.&rdquo;
                    </p>
                  </div>
                </div>
                <Link
                  href="/SchoolsOS"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f48120] text-white text-xs font-bold hover:bg-[#e07212] transition-colors shrink-0 shadow-xs"
                >
                  <span>Explore SchoolsOS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Chapter Pagination Footer */}
              <div className="pt-6 border-t border-neutral-200/80 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">Section 08 &bull; Comparison Matrix</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("faqs")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f48120] hover:underline cursor-pointer group"
                >
                  <span>Next: 11 Official FAQs</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 10. SECTION: FREQUENTLY ASKED QUESTIONS (FAQ ACCORDION)                   */}
          {/* ========================================================================= */}
          <section id="faqs" className="w-full py-12 sm:py-16 lg:py-20 bg-surface border-t border-surface-container scroll-mt-20 sm:scroll-mt-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 sm:gap-10">
              <div className="text-center flex flex-col items-center gap-2 max-w-2xl mx-auto">
                <h2 className="font-headline-lg text-xl sm:text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              {/* Accordion List */}
              <div className="flex flex-col gap-3 sm:gap-4">
                {FAQS.map((faq, index) => {
                  const isOpen = openFaqIndex === index
                  return (
                    <div
                      key={index}
                      className={`rounded-2xl transition-all duration-300 overflow-hidden border ${isOpen
                          ? "bg-surface-container-lowest border-primary-container/40 shadow-md ring-1 ring-primary-container/20"
                          : "bg-surface-container-lowest border-surface-container hover:border-surface-container-high shadow-xs"
                        }`}
                    >
                      <button
                        type="button"
                        onClick={() => onFaqToggle(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="w-full p-4 sm:p-5 lg:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 transition-colors cursor-pointer"
                      >
                        <h3 className="font-title-md text-sm sm:text-base font-bold text-on-surface pr-2">
                          {faq.q}
                        </h3>
                        <div
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen
                              ? "bg-orange-50 text-[#f48120] rotate-180"
                              : "bg-surface-container text-on-surface-variant"
                            }`}
                        >
                          <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-0 border-t border-surface-container-low/60 mt-1">
                          <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed pt-3 sm:pt-4">
                            {faq.a}
                          </p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 11. SECTION: ABOUT AUTHOR CARD                                            */}
          {/* ========================================================================= */}
          <section className="w-full py-12 sm:py-16 bg-surface-container-low/50 border-t border-surface-container">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#f48120] text-white flex items-center justify-center font-bold text-lg sm:text-xl shrink-0 shadow-md">
                  SFS
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <h3 className="font-headline-sm text-base sm:text-lg font-bold text-on-surface">
                    About School For Schools
                  </h3>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    School For Schools is an education technology company focused on helping schools bring technology and learning together. Through SchoolsOS and conversational tools like SOFISTO, School For Schools makes everyday operations simpler, more connected and easier for administrators, teachers, students and parents to navigate.
                  </p>
                  <div className="pt-2 sm:pt-3 flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
                    <Link
                      href="/SchoolsOS"
                      className="text-xs font-bold text-[#f48120] hover:underline flex items-center gap-1"
                    >
                      <span>Explore SchoolsOS Platform</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <span className="text-surface-container hidden sm:inline">•</span>
                    <Link
                      href="/about-us"
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      About Company
                    </Link>
                    <span className="text-surface-container hidden sm:inline">•</span>
                    <Link
                      href="/contact"
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      Contact Team
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
    </>
  );
}

