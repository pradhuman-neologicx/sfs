"use client";
import { extractPlainText, extractTextList } from "@/lib/strapi-rich-text";
import { renderHeadingWithOrange } from "@/lib/highlight-heading";
import FrameworkDeepDiveCompactSection from "@/components/new-home/framework-deep-dive-compact-section";
import { renderStrapiRichText as renderRichText } from "@/lib/strapi-rich-text-renderer";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Home,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Sparkles,
  X,
  ZoomIn,
  Maximize2,
  ExternalLink,
} from "lucide-react";
import { getStrapiMediaUrl, extractStrapiMediaList } from "@/lib/strapi";

interface ProfileSettingsFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
  initialData?: any;
}

// Reusable clean placeholder component for missing Strapi images (identical to /dashboard)
interface ImagePlaceholderProps {
  title?: string;
  subtitle?: string;
  aspectRatio?: string;
  className?: string;
}

function ImagePlaceholder({
  title = "Screenshot Placeholder",
  subtitle = "Image not yet uploaded in Strapi",
  aspectRatio = "aspect-[16/10]",
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`w-full ${aspectRatio} min-h-[200px] rounded-2xl border-2 border-dashed border-primary/25 bg-surface-container-low/60 flex flex-col items-center justify-center p-6 sm:p-8 text-center transition-all ${className}`}
    >
      <span className="font-label-md text-label-md uppercase tracking-wider font-bold text-primary">
        {title}
      </span>
      {subtitle && (
        <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant mt-1.5 max-w-sm">
          {subtitle}
        </p>
      )}
      <div className="mt-3 px-3 py-1 rounded-full bg-surface-container text-[11px] font-mono text-outline border border-surface-container-high/60">
        Media will appear here when uploaded in Strapi
      </div>
    </div>
  );
}


// Helper: Render Strapi Rich Text Blocks

// Helper: Extract list of text items from Strapi rich text blocks (for table rows/columns)


export default function ProfileSettingsFramework({
  onTabChange,
  activeTab = "profile-settings",
  initialData,
}: ProfileSettingsFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const data = initialData;
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState<number>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Close zoom modal on ESC key and prevent background scroll
  useEffect(() => {
    if (!zoomImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomImage(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [zoomImage]);

  // =========================================================================
  // DATA EXTRACTION (STRAPI FIRST, MATCHING /DASHBOARD SPECIFICATION)
  // =========================================================================

  const pageHeading =
    data?.Heading?.trim() ||
    data?.CardOverview?.[0]?.Heading?.trim() ||
    "Teacher Profile & Account Settings in SchoolsOS";

  // Section 1: Hero Card Overview
  const heroCard = data?.CardOverview?.[0];
  const heroOverviewHeading =
    heroCard?.OverviewHading?.trim() ||
    heroCard?.Heading?.trim() ||
    pageHeading;
  const heroOverviewImage = heroCard?.OverviewImage;
  const heroExplaination = heroCard?.Explaination;

  // Section 2: Additional CardOverview items (Definition & Overview)
  const additionalOverviews =
    Array.isArray(data?.CardOverview) && data.CardOverview.length > 1
      ? data.CardOverview.slice(1)
      : [];

  // Section 3: Key Features Table
  const strapiTable = data?.KeyFeaturesTabel?.[0];
  const tableHeading =
    strapiTable?.KeyFeaturesHeading?.trim() ||
    "Key Features Matrix";

  let tableColumns: any[] = [];
  let tableRows: string[][] = [];

  if (strapiTable?.ColumnName && strapiTable.ColumnName.length > 0) {
    tableColumns = strapiTable.ColumnName;
    const colLists = tableColumns.map((col: any) => extractTextList(col.points));
    const maxRows = Math.max(...colLists.map((l: string[]) => l.length), 0);
    for (let r = 0; r < maxRows; r++) {
      const rowData: string[] = [];
      for (let c = 0; c < tableColumns.length; c++) {
        rowData.push(colLists[c][r] || "");
      }
      tableRows.push(rowData);
    }
  }

  // Section 4: StepsToResult Walkthroughs (Strapi-driven, consistent with /dashboard)
  const strapiStepsGroups =
    Array.isArray(data?.StepsToResult) && data.StepsToResult.length > 0
      ? data.StepsToResult
      : [];

  // Section 5: QuestionCard / Architectural Insights (Pure Strapi Data)
  const strapiQuestions =
    Array.isArray(data?.QuestionCard) && data.QuestionCard.length > 0
      ? data.QuestionCard
      : [];

  const deepDiveItems = strapiQuestions.map((qc: any, qIdx: number) => {
    let mediaList = extractStrapiMediaList(qc.Image);
    if (mediaList.length === 0 && qc.Image?.url) {
      mediaList = [{ id: 0, url: qc.Image.url, alt: qc.Question || "" }];
    }
    const imgUrl = mediaList.length > 0 ? getStrapiMediaUrl(mediaList[0].url) : null;
    return {
      id: `qcard-${qIdx}`,
      step: (qIdx + 1).toString().padStart(2, "0"),
      title: qc.Question || `Focus Area ${(qIdx + 1).toString().padStart(2, "0")}`,
      description: qc.Answer,
      mediaList,
      image: imgUrl,
    };
  });

  // Section 6: Frequently Asked Questions
  const strapiFaqs =
    Array.isArray(data?.FrequentlyAskedQuestion) && data.FrequentlyAskedQuestion.length > 0
      ? data.FrequentlyAskedQuestion
      : [];
  const faqTitle = data?.FAQTITLE?.trim() || "Frequently Asked Questions";

  const faqItems = strapiFaqs.map((faq: any) => ({
    question: faq.Question?.replace(/^\d+\.\s*/, "") || "",
    answer: faq.Answer,
  }));

  // Section 7: CTA
  const strapiCTA = data?.CTASection;
  const ctaButtonName =
    strapiCTA?.CTAButton?.[0]?.BTNName?.trim() || "Book a SchoolsOS Demo";
  const ctaButtonRoute =
    strapiCTA?.CTAButton?.[0]?.Route?.trim() || "/contact";

  return (
    <div className="w-full font-montserrat">
      <main className="w-full pt-6 bg-background">
        <div className="flex flex-col w-full">

          {/* Section 1: Hero & Overview (Consistent with /dashboard) */}
          <section className="relative w-full overflow-hidden bg-surface py-margin-md lg:py-margin-lg">
            <div className="absolute -top-32 right-0 w-[550px] h-[550px] bg-gradient-to-br from-primary-fixed/25 via-primary-container/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>

            <div className="max-w-7xl mx-auto px-margin relative z-10 flex flex-col gap-space-lg">
              {/* Breadcrumb Bar */}
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant"
              >
                <Link
                  className="hover:text-primary transition-colors flex items-center gap-1"
                  href="/"
                >
                  <Home className="w-4 h-4" />
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-outline-variant" />
                <Link
                  className="hover:text-primary transition-colors"
                  href="/SchoolsOS"
                >
                  SchoolsOS
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-outline-variant" />
                <span className="text-primary font-bold">
                  Feature: Teacher Profile & Account Settings
                </span>
              </nav>

              {/* Hero Header & Value Proposition with Compact Hero Media Showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div
                  className={
                    heroOverviewImage?.url
                      ? "lg:col-span-7 xl:col-span-8 flex flex-col gap-space-md"
                      : "lg:col-span-12 flex flex-col gap-space-md"
                  }
                >
                  <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                    {renderHeadingWithOrange(pageHeading, "SchoolsOS")}
                  </h1>

                  {heroExplaination && (
                    <div className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
                      {renderRichText(heroExplaination)}
                    </div>
                  )}
                </div>

                {/* Hero Media: Small, mobile-optimized phone mockup preview with click-to-enlarge */}
                {heroOverviewImage?.url && (
                  <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end items-center w-full">
                    <div
                      onClick={() =>
                        setZoomImage({
                          src: getStrapiMediaUrl(heroOverviewImage.url),
                          title: heroOverviewHeading || pageHeading,
                        })
                      }
                      className="group relative cursor-pointer rounded-3xl bg-surface-container-lowest border border-surface-container/80 shadow-md hover:shadow-2xl hover:border-primary/50 p-2.5 sm:p-3 transition-all duration-300 max-w-[280px] xs:max-w-[310px] sm:max-w-[340px] w-full"
                      title="Click to view full image"
                    >
                      {/* Phone screen container */}
                      <div className="relative overflow-hidden rounded-2xl bg-surface-container-low flex justify-center items-center">
                        <img
                          src={getStrapiMediaUrl(heroOverviewImage.url)}
                          alt={heroOverviewHeading}
                          className="w-full h-auto max-h-[460px] sm:max-h-[500px] object-contain rounded-2xl transition-transform duration-300 group-hover:scale-[1.02]"
                        />

                        {/* Hover Overlay with Zoom Prompt */}
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center backdrop-blur-[1px]">
                          <div className="px-4 py-2 rounded-full bg-black/80 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-2 shadow-lg">
                            <ZoomIn className="w-4 h-4 text-primary" />
                            <span>Click for full view</span>
                          </div>
                        </div>

                        {/* Top-right subtle expand icon pill */}
                        <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium flex items-center gap-1.5 shadow pointer-events-none group-hover:bg-primary group-hover:text-white transition-colors">
                          <Maximize2 className="w-3 h-3" />
                          <span>Full View</span>
                        </div>
                      </div>

                      {/* Small Caption below preview */}
                      <div className="mt-2.5 px-1 flex items-center justify-between text-[11px] text-on-surface-variant">
                        <span className="font-medium truncate max-w-[190px]">
                          {heroOverviewHeading || "Teacher Profile Screen"}
                        </span>
                        <span className="text-primary font-semibold flex items-center gap-0.5">
                          Enlarge <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>


            </div>
          </section>

          {/* Section 2: Additional CardOverviews (Definition / Architecture) (Consistent with /dashboard) */}
          {additionalOverviews.map((card: any, idx: number) => (
            <section
              key={idx}
              className="w-full py-margin-lg bg-surface-container-low"
            >
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="flex flex-col gap-space-xs max-w-full">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    DEFINITION & OVERVIEW
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                    {renderHeadingWithOrange(card.Heading, "Profile")}
                  </h2>
                  {card.OverviewHading && (
                    <h3 className="font-title-md text-title-md text-primary font-semibold">
                      {card.OverviewHading}
                    </h3>
                  )}
                  {card.Explaination && (
                    <div className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs leading-relaxed">
                      {renderRichText(card.Explaination)}
                    </div>
                  )}
                </div>

                {card.OverviewImage?.url && (
                  <div className="w-full flex justify-center">
                    <div
                      onClick={() =>
                        setZoomImage({
                          src: getStrapiMediaUrl(card.OverviewImage.url),
                          title: card.OverviewHading || card.Heading || "Profile & Settings Overview",
                        })
                      }
                      className="group relative cursor-pointer max-w-[320px] sm:max-w-[360px] w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm hover:shadow-lg hover:border-primary/40 p-2 sm:p-3 transition-all duration-300"
                      title="Click to view full image"
                    >
                      <div className="relative overflow-hidden rounded-xl bg-surface-container-low flex justify-center items-center">
                        <img
                          src={getStrapiMediaUrl(card.OverviewImage.url)}
                          alt={card.OverviewHading || card.Heading}
                          className="w-full h-auto max-h-[460px] object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center backdrop-blur-[1px]">
                          <div className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5 shadow-md">
                            <ZoomIn className="w-4 h-4 text-primary" /> Click for full view
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          ))}

          {/* Section 3: Key Features Table (NO dots indicator, clean dashboard style) */}
          {tableColumns.length > 0 && tableRows.length > 0 && (
            <section className="w-full py-margin-lg bg-surface-container-lowest border-t border-surface-container">
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    CORE CAPABILITIES
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {tableHeading}
                  </h3>
                </div>

                <div className="overflow-x-auto rounded-xl shadow-sm bg-surface-container-lowest border border-surface-container">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container text-on-surface-variant font-label-xs text-label-xs uppercase tracking-wider">
                        {tableColumns.map((col: any, cIdx: number) => (
                          <th
                            key={cIdx}
                            className="py-space-md px-space-lg font-bold"
                          >
                            {col.Heading}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-high font-body-md text-body-md text-on-surface">
                      {tableRows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="hover:bg-surface-container-low transition-colors"
                        >
                          <td className="py-space-md px-space-lg font-title-sm text-title-sm font-bold text-on-surface">
                            {row[0]}
                          </td>
                          {row.slice(1).map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="py-space-md px-space-lg text-on-surface-variant font-medium"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* Section 4: StepsToResult Walkthrough (Consistent with /dashboard design, Strapi-driven images) */}
          {strapiStepsGroups.map((group: any, gIdx: number) => {
            const stepsCards = Array.isArray(group.StepsCard) ? group.StepsCard : [];
            if (stepsCards.length === 0) return null;

            return (
              <section
                key={gIdx}
                className="w-full py-margin-lg bg-surface border-t border-surface-container"
              >
                <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                  <div className="flex flex-col gap-space-xs max-w-3xl">
                    <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                      PRACTICAL WALKTHROUGH & WORKFLOW
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                      {group.Heading || "How to Access & Manage Profile"}
                    </h2>
                    {group.Discription && (
                      <p className="font-body-lg text-body-lg text-on-surface-variant">
                        {group.Discription}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-lg">
                    {stepsCards.map((card: any, idx: number) => {
                      const isEven = idx % 2 === 0;
                      const details = card.StepsDetail || [];
                      const stepTitle =
                        details.length > 0
                          ? extractPlainText(details[0])
                          : `Step ${idx + 1}`;
                      const stepDescBlocks = details.slice(1);
                      const stepMediaList = extractStrapiMediaList(card.Image || card.StepsImage);
                      const hasMedia = stepMediaList.length > 0;
                      const hasMultipleMedia = stepMediaList.length > 1;

                      return (
                        <div
                          key={idx}
                          className={`p-space-xl rounded-xl bg-surface-container-lowest shadow-sm ${
                            hasMedia
                              ? "grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center"
                              : "flex flex-col"
                          } border border-surface-container`}
                        >
                          <div
                            className={`${
                              hasMedia
                                ? `${
                                    hasMultipleMedia ? "lg:col-span-7" : "lg:col-span-8"
                                  } flex flex-col gap-space-md ${
                                    isEven ? "order-1" : "order-1 lg:order-2"
                                  }`
                                : "w-full flex flex-col gap-space-md"
                            }`}
                          >
                            <div className="flex items-center gap-space-sm">
                              <span className="w-8 h-8 rounded-full bg-primary-container text-white font-bold flex items-center justify-center text-label-md">
                                {idx + 1}
                              </span>
                              <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-bold">
                                Step {idx + 1}
                              </span>
                            </div>
                            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                              {stepTitle}
                            </h3>
                            {stepDescBlocks.length > 0 && (
                              <div className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                                {renderRichText(stepDescBlocks)}
                              </div>
                            )}
                          </div>

                          {/* Step Media Container: Single or Multiple Images if present in Strapi - only if uploaded */}
                          {hasMedia && (
                            <div
                              className={`${hasMultipleMedia ? "lg:col-span-5" : "lg:col-span-4"
                                } bg-surface-container-low p-space-md rounded-xl flex items-center justify-center ${isEven ? "order-2" : "order-2 lg:order-1"
                                }`}
                            >
                              {stepMediaList.length === 1 ? (
                              <div
                                onClick={() =>
                                  setZoomImage({
                                    src: getStrapiMediaUrl(stepMediaList[0].url),
                                    title: stepTitle,
                                  })
                                }
                                className="relative group/stepImg cursor-pointer overflow-hidden rounded-lg w-full flex items-center justify-center"
                                title="Click to view full image"
                              >
                                <img
                                  src={getStrapiMediaUrl(stepMediaList[0].url)}
                                  alt={stepMediaList[0].alt || stepTitle}
                                  className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container transition-transform duration-200 group-hover/stepImg:scale-[1.02]"
                                />
                                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover/stepImg:opacity-100 transition-opacity flex items-center justify-center rounded-lg pointer-events-none">
                                  <span className="px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5 shadow">
                                    <ZoomIn className="w-3.5 h-3.5 text-primary" /> Full View
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div
                                className={`grid ${stepMediaList.length === 2 ? "grid-cols-2" : "grid-cols-2"
                                  } gap-2.5 w-full`}
                              >
                                {stepMediaList.map((imgItem, imgIdx) => (
                                  <div
                                    key={imgItem.id ?? imgIdx}
                                    onClick={() =>
                                      setZoomImage({
                                        src: getStrapiMediaUrl(imgItem.url),
                                        title: `${stepTitle} (Image ${imgIdx + 1} of ${stepMediaList.length})`,
                                      })
                                    }
                                    className="relative group/stepImg cursor-pointer overflow-hidden rounded-lg bg-surface-container-lowest border border-surface-container p-1 flex items-center justify-center shadow-xs hover:border-primary/50 transition-colors"
                                    title="Click to view full image"
                                  >
                                    <img
                                      src={getStrapiMediaUrl(imgItem.url)}
                                      alt={imgItem.alt || `${stepTitle} - ${imgIdx + 1}`}
                                      className="w-full h-auto max-h-48 sm:max-h-60 object-contain rounded transition-transform duration-200 group-hover/stepImg:scale-[1.02]"
                                    />
                                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover/stepImg:opacity-100 transition-opacity flex items-center justify-center rounded pointer-events-none">
                                      <span className="px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-semibold flex items-center gap-1 shadow">
                                        <ZoomIn className="w-3 h-3 text-primary" /> Zoom
                                      </span>
                                    </div>
                                    <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/65 backdrop-blur-xs text-white text-[10px] font-mono pointer-events-none">
                                      {imgIdx + 1}/{stepMediaList.length}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          })}

          <FrameworkDeepDiveCompactSection
            deepDiveItems={deepDiveItems}
            activeDeepDiveIndex={activeDeepDiveIndex}
            onActiveIndexChange={setActiveDeepDiveIndex}
            onZoom={setZoomImage}
          />

          {/* Section 6: Frequently Asked Questions (Consistent with /dashboard) */}
          {faqItems.length > 0 && (
            <section
              className="w-full py-margin-lg bg-surface border-t border-surface-container"
              id="faqs"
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
                  {faqItems.map((faq: any, index: number) => {
                    const isOpen = openFaq === index;
                    return (
                      <div
                        key={index}
                        className={`rounded-2xl transition-all duration-300 overflow-hidden border ${isOpen
                            ? "bg-surface-container-lowest border-primary-container/40 shadow-md ring-1 ring-primary-container/20"
                            : "bg-surface-container-lowest border-surface-container hover:border-surface-container-high shadow-sm"
                          }`}
                      >
                        <button
                          onClick={() => toggleFaq(index)}
                          className="w-full p-space-lg text-left flex items-center justify-between gap-space-md transition-colors cursor-pointer"
                        >
                          <h3 className="font-title-md text-title-md font-bold text-on-surface pr-4">
                            {faq.question}
                          </h3>
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen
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
                              {renderRichText(faq.answer)}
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

          {/* Section 7: CTA Banner (Consistent with /dashboard) */}
          <section className="w-full py-margin-lg bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="relative rounded-2xl bg-gray-900 text-white p-space-lg lg:p-margin-md overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-3xl flex flex-col gap-space-md">
                  <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight leading-tight text-white">
                    Manage Your SchoolsOS Profile from One Place
                  </h2>
                  <div className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    {strapiCTA?.CTAInformation ? (
                      renderRichText(strapiCTA.CTAInformation, "text-gray-300 leading-relaxed mb-2")
                    ) : (
                      <p>
                        Keep important teacher account information easy to access through one profile. With SchoolsOS Profile & Settings, teachers can review personal and contact information, check transport and KRA details, switch linked accounts where applicable, access app information, and update their password from the mobile interface.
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
        </div>
      </main>

      {/* Lightbox Zoom Modal (Click-to-zoom for hero, steps, or detail images) */}
      {zoomImage && (
        <div
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200 cursor-zoom-out"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[94vh] bg-surface-container-lowest rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-surface-container cursor-default"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-surface-container bg-surface-container-low/70">
              <div className="flex items-center gap-2.5 min-w-0 pr-4">
                <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
                  SchoolsOS Preview
                </span>
                <span className="font-title-sm text-sm sm:text-base font-bold text-on-surface truncate">
                  {zoomImage.title}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={zoomImage.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                  title="Open full resolution in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setZoomImage(null)}
                  className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: Full-Resolution Image Display */}
            <div className="overflow-auto max-h-[84vh] p-4 sm:p-6 flex items-center justify-center bg-black/40">
              <img
                src={zoomImage.src}
                alt={zoomImage.title}
                className="max-w-full max-h-[80vh] w-auto object-contain rounded-xl shadow-2xl border border-white/10"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
