"use client";

import { ChevronRight, Sparkles, ZoomIn } from "lucide-react";
import { getStrapiMediaUrl } from "@/lib/strapi";
import { renderStrapiRichText } from "@/lib/strapi-rich-text-renderer";
import type { FrameworkDeepDiveItem } from "@/components/new-home/framework-deep-dive-section";

interface SchoolPollDeepDiveProps {
  deepDiveItems: FrameworkDeepDiveItem[];
  activeDeepDiveIndex: number;
  onActiveIndexChange: (index: number) => void;
  onZoom: (image: { src: string; title: string }) => void;
}

export default function SchoolPollDeepDive({
  deepDiveItems,
  activeDeepDiveIndex,
  onActiveIndexChange,
  onZoom,
}: SchoolPollDeepDiveProps) {
  return (
    <>
          {/* Section 5: Architectural Insights (Interactive studio layout - clean Strapi text, no fabricated buzzwords) */}
          {deepDiveItems.length > 0 && (
            <section
              className="w-full py-margin-lg bg-surface-container-low/60 border-t border-surface-container"
              id="deep-dive"
            >
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                {/* Section Header */}
                <div className="max-w-3xl flex flex-col gap-space-xs">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/40 text-primary w-fit text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-[#f48120]" />
                    OPERATIONAL ARCHITECTURE
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                    Architectural Insights
                  </h2>
                </div>

                {/* Mobile Horizontal Pill Selector */}
                <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
                  {deepDiveItems.map((deepDive, idx) => {
                    const isActive = activeDeepDiveIndex === idx;
                    return (
                      <button
                        key={deepDive.id}
                        onClick={() => onActiveIndexChange(idx)}
                        className={`px-4 py-2.5 rounded-full text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${isActive
                            ? "bg-[#f48120] text-white shadow-md ring-2 ring-[#f48120]/30"
                            : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface border border-surface-container hover:bg-surface-container-low"
                          }`}
                      >
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive
                              ? "bg-white/25 text-white"
                              : "bg-surface-container text-on-surface-variant"
                            }`}
                        >
                          {deepDive.step}
                        </span>
                        <span className="truncate max-w-[200px]">{deepDive.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Main Interactive Studio (Desktop Split Layout) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left Side: Connected Step Navigator (Hidden on Mobile) */}
                  <div className="hidden lg:flex lg:col-span-5 flex-col relative pr-4">
                    <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#f48120] via-surface-container-high to-surface-container -z-0"></div>

                    <div className="flex flex-col gap-3 relative z-10 max-h-[640px] overflow-y-auto no-scrollbar pr-1">
                      {deepDiveItems.map((deepDive, idx) => {
                        const isActive = activeDeepDiveIndex === idx;

                        return (
                          <button
                            key={deepDive.id}
                            onClick={() => onActiveIndexChange(idx)}
                            className={`w-full text-left p-3.5 rounded-2xl transition-all duration-300 flex items-start gap-4 cursor-pointer group ${isActive
                                ? "bg-surface-container-lowest shadow-sm ring-1 ring-[#f48120]/25 pl-4"
                                : "hover:bg-surface-container-lowest/70 pl-3 opacity-80 hover:opacity-100"
                              }`}
                          >
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-all duration-300 ${isActive
                                  ? "bg-[#f48120] text-white shadow-sm ring-4 ring-[#f48120]/15 scale-105"
                                  : "bg-surface-container text-on-surface-variant group-hover:bg-primary-fixed/40 group-hover:text-primary"
                                }`}
                            >
                              {deepDive.step}
                            </div>

                            <div className="flex flex-col gap-0.5 min-w-0">
                              <h4
                                className={`text-sm font-bold truncate leading-snug transition-colors ${isActive
                                    ? "text-on-surface"
                                    : "text-on-surface-variant group-hover:text-on-surface"
                                  }`}
                              >
                                {deepDive.title}
                              </h4>
                            </div>

                            {isActive && (
                              <ChevronRight className="w-4 h-4 text-[#f48120] ml-auto shrink-0 self-center animate-pulse" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Side: Active Operational Studio Panel */}
                  <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 lg:p-10 border border-surface-container/70 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary-fixed/20 via-transparent to-transparent rounded-bl-full pointer-events-none"></div>

                    <div className="flex flex-col gap-6 relative z-10">
                      {/* Top Meta Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-container pb-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f48120]/10 text-[#f48120] font-label-xs text-xs font-bold uppercase tracking-wider">
                          <span>
                            WORKFLOW {deepDiveItems[activeDeepDiveIndex]?.step} OF{" "}
                            {deepDiveItems.length.toString().padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight leading-tight">
                        {deepDiveItems[activeDeepDiveIndex]?.title}
                      </h3>

                      {/* Detailed Narrative Explanation (100% Strapi Rich Text) */}
                      <div className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                        {typeof deepDiveItems[activeDeepDiveIndex]?.description === "string" ? (
                          <p>{deepDiveItems[activeDeepDiveIndex].description}</p>
                        ) : (
                          renderStrapiRichText(deepDiveItems[activeDeepDiveIndex]?.description)
                        )}
                      </div>

                      {/* If Strapi has image(s) for this QuestionCard, render single or multiple with consistent sizing & click-to-zoom */}
                      {(() => {
                        const currentItem = deepDiveItems[activeDeepDiveIndex];
                        const currentMediaList =
                          currentItem?.mediaList.length
                            ? currentItem.mediaList
                            : currentItem?.image
                              ? [{
                                  id: 0,
                                  url: currentItem.image,
                                  alt: currentItem.title,
                                }]
                              : [];
                        if (currentMediaList.length === 0) return null;

                        if (currentMediaList.length === 1) {
                          const singleImg = currentMediaList[0];
                          const singleUrl = getStrapiMediaUrl(singleImg.url);
                          return (
                            <div className="mt-4 flex flex-col items-center justify-center">
                              <div
                                onClick={() =>
                                  onZoom({
                                    src: singleUrl,
                                    title: deepDiveItems[activeDeepDiveIndex]?.title,
                                  })
                                }
                                className="group relative cursor-pointer rounded-2xl border border-surface-container hover:border-primary/50 bg-surface-container-low/50 p-2 sm:p-2.5 transition-all duration-300 max-w-sm sm:max-w-md w-fit mx-auto flex items-center justify-center shadow-xs hover:shadow-md"
                                title="Click to view full image"
                              >
                                <div className="relative overflow-hidden rounded-xl flex items-center justify-center bg-surface-container-lowest">
                                  <img
                                    src={singleUrl}
                                    alt={singleImg.alt || deepDiveItems[activeDeepDiveIndex]?.title}
                                    className="w-auto h-auto max-h-72 sm:max-h-80 max-w-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                                  />
                                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white backdrop-blur-[1px] rounded-xl pointer-events-none">
                                    <span className="px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5 shadow-md">
                                      <ZoomIn className="w-3.5 h-3.5 text-primary" /> Full View
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        }

                        // Multiple Media (2 or more images)
                        return (
                          <div className="mt-4 flex flex-col gap-2">
                            <div
                              className={`grid ${
                                currentMediaList.length === 2
                                  ? "grid-cols-2"
                                  : currentMediaList.length === 3
                                  ? "grid-cols-2 sm:grid-cols-3"
                                  : "grid-cols-2 sm:grid-cols-3"
                              } gap-2.5 sm:gap-3 w-full`}
                            >
                              {currentMediaList.map((imgItem, imgIdx) => {
                                const imgUrl = getStrapiMediaUrl(imgItem.url);
                                return (
                                  <div
                                    key={imgItem.id ?? imgIdx}
                                    onClick={() =>
                                      onZoom({
                                        src: imgUrl,
                                        title: `${deepDiveItems[activeDeepDiveIndex]?.title} (Image ${imgIdx + 1} of ${currentMediaList.length})`,
                                      })
                                    }
                                    className="group relative cursor-pointer overflow-hidden rounded-xl bg-surface-container-lowest border border-surface-container hover:border-primary/50 p-1.5 flex items-center justify-center shadow-xs hover:shadow-md transition-all duration-300"
                                    title="Click to view full image"
                                  >
                                    <div className="relative w-full overflow-hidden rounded-lg bg-surface-container-low/40 flex items-center justify-center min-h-[140px] sm:min-h-[180px]">
                                      <img
                                        src={imgUrl}
                                        alt={imgItem.alt || `${deepDiveItems[activeDeepDiveIndex]?.title} - ${imgIdx + 1}`}
                                        className="w-full h-auto max-h-48 sm:max-h-60 object-contain rounded transition-transform duration-300 group-hover:scale-[1.02]"
                                      />
                                      <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white backdrop-blur-[1px] rounded pointer-events-none">
                                        <span className="px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-semibold flex items-center gap-1 shadow">
                                          <ZoomIn className="w-3 h-3 text-primary" /> Zoom
                                        </span>
                                      </div>
                                      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/65 backdrop-blur-xs text-white text-[10px] font-mono pointer-events-none">
                                        {imgIdx + 1}/{currentMediaList.length}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    {/* Bottom Footer Ribbon with Step Switcher */}
                    <div className="mt-8 pt-5 border-t border-surface-container flex flex-wrap items-center justify-between gap-4 relative z-10">
                      <span className="text-xs font-medium text-on-surface-variant">
                        Operational Workflow Navigator
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            onActiveIndexChange(
                              activeDeepDiveIndex > 0
                                ? activeDeepDiveIndex - 1
                                : deepDiveItems.length - 1
                            )
                          }
                          className="px-3.5 py-1.5 rounded-xl border border-surface-container text-xs font-bold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
                        >
                          Previous
                        </button>
                        <button
                          onClick={() =>
                            onActiveIndexChange(
                              activeDeepDiveIndex < deepDiveItems.length - 1
                                ? activeDeepDiveIndex + 1
                                : 0
                            )
                          }
                          className="px-3.5 py-1.5 rounded-xl bg-primary text-white text-xs font-bold shadow-xs hover:bg-primary/90 transition-colors cursor-pointer"
                        >
                          Next Step
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
    </>
  );
}

