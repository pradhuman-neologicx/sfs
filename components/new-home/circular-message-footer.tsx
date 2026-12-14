"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { renderStrapiRichText } from "@/lib/strapi-rich-text-renderer";

interface FaqItem {
  question: string;
  answer: unknown;
}

interface CircularMessageFooterProps {
  faqItems: FaqItem[];
  faqTitle: string;
  openFaq: number | null;
  onFaqToggle: (index: number) => void;
  ctaTitle: string;
  ctaDescBlocks: unknown[];
  ctaButtonRoute: string;
  ctaButtonName: string;
}

export default function CircularMessageFooter({
  faqItems,
  faqTitle,
  openFaq,
  onFaqToggle,
  ctaTitle,
  ctaDescBlocks,
  ctaButtonRoute,
  ctaButtonName,
}: CircularMessageFooterProps) {
  return (
    <>
          {/* Section 6: Frequently Asked Questions (from Strapi) */}
          {faqItems.length > 0 && (
            <section
              className="w-full py-margin-lg bg-surface border-t border-surface-container"
              id="faq"
            >
              <div className="max-w-4xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="text-center flex flex-col items-center gap-space-xs max-w-2xl mx-auto">
                  <span className="px-space-md py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-xs text-label-xs font-bold uppercase tracking-wider">
                    QUESTIONS & ANSWERS
                  </span>
                  <h2 className="font-headline-lg text-headline-lg font-extrabold text-on-surface tracking-tight">
                    {faqTitle}
                  </h2>
                </div>

                <div className="flex flex-col gap-space-md">
                  {faqItems.map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div
                        key={index}
                        className={`rounded-2xl transition-all duration-300 overflow-hidden border ${
                          isOpen
                            ? "bg-surface-container-lowest border-primary-container/40 shadow-md ring-1 ring-primary-container/20"
                            : "bg-surface-container-lowest border-surface-container hover:border-surface-container-high shadow-xs"
                        }`}
                      >
                        <button
                          onClick={() => onFaqToggle(index)}
                          className="w-full p-space-lg text-left flex items-center justify-between gap-space-md transition-colors cursor-pointer"
                        >
                          <h3 className="font-title-md text-title-md font-bold text-on-surface pr-4">
                            {faq.question}
                          </h3>
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                              isOpen
                                ? "bg-primary-fixed text-primary rotate-180"
                                : "bg-surface-container text-on-surface-variant"
                            }`}
                          >
                            <ChevronDown className="w-5 h-5" />
                          </div>
                        </button>

                        {isOpen && (
                          <div className="px-space-lg pb-space-lg pt-0 border-t border-surface-container-low/60 mt-space-xs">
                            <div className="font-body-md text-body-md text-on-surface-variant leading-relaxed pt-space-md">
                              {typeof faq.answer === "string" ? (
                                <p>{faq.answer}</p>
                              ) : (
                                renderStrapiRichText(faq.answer)
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Section 7: CTA Banner Section (from Strapi) */}
          <section className="w-full py-margin-lg bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="relative rounded-2xl bg-gray-900 text-white p-space-lg lg:p-margin-md overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-3xl flex flex-col gap-space-md">
                  <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight leading-tight text-white">
                    {ctaTitle}
                  </h2>
                  <div className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    {ctaDescBlocks.length > 0 ? (
                      renderStrapiRichText(
                        ctaDescBlocks,
                        "text-gray-300 leading-relaxed mb-2 last:mb-0",
                        "text-white"
                      )
                    ) : (
                      <p>
                        Bring circulars and everyday school messaging into one connected communication system. With SchoolsOS Circular & Messages, teachers can access official circulars, view attachments, manage incoming and sent messages, reply to communication, and create new messages for staff or students.
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                    <Link
                      href={ctaButtonRoute}
                      className="px-space-xl py-space-md rounded-lg bg-[#f48120] text-white font-title-sm text-title-sm font-bold shadow-md hover:bg-[#d97018] transition-all active:scale-[0.98] inline-flex items-center gap-2"
                    >
                      <span>{ctaButtonName}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
    </>
  );
}

