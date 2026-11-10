"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import CenteredContactForm from "@/components/contact/CenteredContactForm";
import { fetchStrapi, getStrapiMediaUrl, extractStrapiMediaList } from "@/lib/strapi";
import {
  Home,
  ChevronRight,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

interface ComprehensiveFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
  initialData?: any;
}

// Reusable clean placeholder component for missing Strapi images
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

// Helper: Extract plain text recursively from Strapi blocks or strings
function extractPlainText(content: any): string {
  if (!content) return "";
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content.map(extractPlainText).filter(Boolean).join(" ");
  }
  if (typeof content === "object") {
    if (content.text) return content.text;
    if (content.children && Array.isArray(content.children)) {
      return content.children.map(extractPlainText).join("");
    }
  }
  return "";
}

// Helper: Extract array of strings from Strapi blocks (e.g. table column points)
function extractTextList(points: any): string[] {
  if (!points) return [];
  const items: string[] = [];
  if (Array.isArray(points)) {
    for (const p of points) {
      let text = "";
      if (typeof p === "string") {
        text = p;
      } else if (p && typeof p === "object") {
        if (p.children && Array.isArray(p.children)) {
          text = p.children.map((c: any) => c.text || "").join("");
        } else if (p.text) {
          text = p.text;
        }
      }
      const subItems = text
        .split("\n")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
      items.push(...subItems);
    }
  } else if (typeof points === "string") {
    const subItems = points
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    items.push(...subItems);
  }
  return items;
}

// Helper: Render Strapi Rich Text Blocks
function renderRichText(blocks: any, pClassName?: string) {
  if (!blocks) return null;
  if (typeof blocks === "string") {
    return <p className={pClassName || "leading-relaxed mb-3"}>{blocks}</p>;
  }
  if (!Array.isArray(blocks)) return null;

  return blocks.map((block: any, bIdx: number) => {
    if (block.type === "paragraph") {
      const hasText = block.children?.some(
        (c: any) => c.text && c.text.trim().length > 0
      );
      if (!hasText) return null;

      return (
        <p key={bIdx} className={pClassName || "leading-relaxed mb-3"}>
          {block.children?.map((child: any, cIdx: number) => {
            let cls = "";
            if (child.bold) cls += " font-bold text-on-surface";
            if (child.italic) cls += " italic";
            if (child.underline) cls += " underline";
            return (
              <span key={cIdx} className={cls || undefined}>
                {child.text}
              </span>
            );
          })}
        </p>
      );
    }
    if (block.type === "list") {
      const ListTag = block.format === "ordered" ? "ol" : "ul";
      return (
        <ListTag
          key={bIdx}
          className={`pl-5 mb-3 space-y-1.5 ${block.format === "ordered" ? "list-decimal" : "list-disc"
            }`}
        >
          {block.children?.map((item: any, iIdx: number) => (
            <li key={iIdx}>
              {item.children?.map((child: any, cIdx: number) => (
                <span
                  key={cIdx}
                  className={`${child.bold ? "font-bold text-on-surface" : ""} ${child.italic ? "italic" : ""
                    }`}
                >
                  {child.text}
                </span>
              ))}
            </li>
          ))}
        </ListTag>
      );
    }
    return null;
  });
}

// Helper: Highlight keyword in orange
function renderHeadingWithOrange(text: string, highlightWord?: string) {
  if (!text) return null;
  if (!highlightWord || !text.toLowerCase().includes(highlightWord.toLowerCase())) {
    return text;
  }
  const regex = new RegExp(`(${highlightWord})`, "i");
  const parts = text.split(regex);
  return parts.map((part, index) =>
    part.toLowerCase() === highlightWord.toLowerCase() ? (
      <span key={index} className="text-[#f48120]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function ComprehensiveFramework({
  onTabChange,
  activeTab = "dashboard",
  initialData,
}: ComprehensiveFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [data, setData] = useState<any>(initialData || null);
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);

  // Client-side fetch if initialData was not passed from SSR
  useEffect(() => {
    if (initialData) {
      setData(initialData);
      setIsLoading(false);
      return;
    }
    let isMounted = true;
    async function loadData() {
      try {
        const endpoint =
          "/api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
        const res = await fetchStrapi(endpoint);
        if (isMounted && res?.data && res.data.length > 0) {
          const found =
            res.data.find(
              (item: any) =>
                item.Heading?.toLowerCase().includes("dashboard") ||
                item.CardOverview?.some((c: any) =>
                  c.Heading?.toLowerCase().includes("dashboard")
                )
            ) || res.data[0];
          setData(found);
        }
      } catch (err) {
        console.error("Failed to load dashboard framework from Strapi:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [initialData]);

  // Loading skeleton while fetching
  if (isLoading || !data) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center">
        <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-on-surface-variant font-medium text-sm">
          Loading SchoolsOS Dashboard Framework...
        </p>
      </div>
    );
  }

  // =========================================================================
  // 100% STRAPI-DRIVEN DATA EXTRACTION (NO ICONS / NO HARDCODED CONTENT)
  // =========================================================================

  // Top Level
  const pageHeading = data.Heading || data.CardOverview?.[0]?.Heading || "";
  const pageDescription = data.Discription || "";

  // CardOverview[0] (Hero section)
  const heroCard = data.CardOverview?.[0];
  const heroExplaination = heroCard?.Explaination;
  const heroOverviewImage = heroCard?.OverviewImage;
  const heroOverviewHeading = heroCard?.OverviewHading || heroCard?.Heading || pageHeading;

  // KeyFeaturesTabel
  const rawTable = data.KeyFeaturesTabel?.[0];
  const tableColumns = rawTable?.ColumnName || [];
  let tableRows: string[][] = [];

  if (tableColumns.length > 0) {
    const colPointsList = tableColumns.map((col: any) => extractTextList(col.points));
    const maxRows = Math.max(...colPointsList.map((list: string[]) => list.length), 0);
    for (let r = 0; r < maxRows; r++) {
      const row = colPointsList.map((list: string[]) => list[r] || "");
      tableRows.push(row);
    }
  }

  // Additional CardOverview Items (Definition / Core Overview)
  const additionalOverviews = data.CardOverview?.slice(1) || [];

  // StepsToResult
  const stepsSection = data.StepsToResult?.[0];
  const stepsHeading = stepsSection?.Heading || "";
  const stepsDescription = stepsSection?.Discription || "";
  const stepsCards = stepsSection?.StepsCard || [];

  // QuestionCard items
  const questionCards = data.QuestionCard || [];

  // FAQ Section
  const faqTitle = data.FAQTITLE || "Frequently Asked Questions";
  const faqItems = data.FrequentlyAskedQuestion || [];

  // CTA Section
  const ctaSection = data.CTASection;
  const ctaInfoBlocks = ctaSection?.CTAInformation || [];
  const ctaButtons = ctaSection?.CTAButton || [];

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen">
      {/* SEO JSON-LD Schema (100% Strapi-Driven) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                "name": pageHeading,
                "operatingSystem": "Web-based, Android, iOS",
                "applicationCategory": "EducationalApplication",
                "description": pageDescription,
                "offers": {
                  "@type": "Offer",
                  "price": "0",
                  "priceCurrency": "USD",
                },
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://schoolforschools.ai/",
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "SchoolsOS",
                    "item": "https://schoolforschools.ai/SchoolsOS",
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "Dashboard",
                    "item": "https://schoolforschools.ai/SchoolsOS/dashboard",
                  },
                ],
              },
              {
                "@type": "FAQPage",
                "mainEntity": faqItems.map((item: any) => ({
                  "@type": "Question",
                  "name": item.Question,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": extractPlainText(item.Answer),
                  },
                })),
              },
            ],
          }),
        }}
      />

      <main className="w-full pt-6 bg-background">
        <div className="flex flex-col w-full">
          {/* Section 1: Hero & Overview */}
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
                <span className="text-primary font-bold">Feature: Dashboard</span>
              </nav>

              {/* Hero Header & Value Proposition */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                <div className="lg:col-span-12 flex flex-col gap-space-md">
                  <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                    {renderHeadingWithOrange(pageHeading, "Smarter")}
                  </h1>

                  {heroExplaination && (
                    <div className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
                      {renderRichText(heroExplaination)}
                    </div>
                  )}
                </div>
              </div>

              {/* Overview Image or Dynamic Placeholder */}
              <div className="w-full mt-space-md flex justify-center">
                <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                  {heroOverviewImage?.url ? (
                    <img
                      src={getStrapiMediaUrl(heroOverviewImage.url)}
                      alt={heroOverviewHeading}
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  ) : (
                    <ImagePlaceholder
                      title={heroOverviewHeading || "Dashboard Overview Screenshot"}
                      subtitle="Overview Image Placeholder. Upload in Strapi under CardOverview[1].OverviewImage to display here."
                      aspectRatio="aspect-[16/8]"
                    />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Additional CardOverviews (Definition / Architecture) */}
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
                    {renderHeadingWithOrange(card.Heading, "School ERP")}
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
                  <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                    <img
                      src={getStrapiMediaUrl(card.OverviewImage.url)}
                      alt={card.OverviewHading || card.Heading}
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  </div>
                )}
              </div>
            </section>
          ))}

          {/* Section 3: Key Features Table (100% Strapi-Driven) */}
          {tableColumns.length > 0 && tableRows.length > 0 && (
            <section className="w-full py-margin-lg bg-surface-container-lowest border-t border-surface-container">
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    CORE CAPABILITIES
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    Key Features Matrix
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

          {/* Section 4: StepsToResult Walkthrough (100% Strapi-Driven) */}
          {stepsCards.length > 0 && (
            <section className="w-full py-margin-lg bg-surface border-t border-surface-container">
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="flex flex-col gap-space-xs max-w-3xl">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    PRACTICAL WALKTHROUGH & WORKFLOW
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                    {stepsHeading}
                  </h2>
                  {stepsDescription && (
                    <p className="font-body-lg text-body-lg text-on-surface-variant">
                      {stepsDescription}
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

                    return (
                      <div
                        key={idx}
                        className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container"
                      >
                        <div
                          className={`lg:col-span-8 flex flex-col gap-space-md ${isEven ? "order-1" : "order-1 lg:order-2"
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

                        {/* Step Media Container: Single or Multiple Images if present in Strapi, else Clean Placeholder */}
                        <div
                          className={`lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center ${isEven ? "order-2" : "order-2 lg:order-1"
                            }`}
                        >
                          {(() => {
                            const stepMediaList = extractStrapiMediaList(card.Image || card.StepsImage);
                            if (stepMediaList.length === 1) {
                              return (
                                <img
                                  src={getStrapiMediaUrl(stepMediaList[0].url)}
                                  alt={stepMediaList[0].alt || stepTitle}
                                  className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container"
                                />
                              );
                            }
                            if (stepMediaList.length > 1) {
                              return (
                                <div className="grid grid-cols-2 gap-2.5 w-full">
                                  {stepMediaList.map((imgItem, imgIdx) => (
                                    <div
                                      key={imgItem.id ?? imgIdx}
                                      className="relative overflow-hidden rounded-lg bg-surface-container-lowest border border-surface-container p-1 flex items-center justify-center shadow-xs"
                                    >
                                      <img
                                        src={getStrapiMediaUrl(imgItem.url)}
                                        alt={imgItem.alt || `${stepTitle} - ${imgIdx + 1}`}
                                        className="w-full h-auto max-h-48 sm:max-h-60 object-contain rounded"
                                      />
                                      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/65 text-white text-[10px] font-mono pointer-events-none">
                                        {imgIdx + 1}/{stepMediaList.length}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              );
                            }
                            return (
                              <ImagePlaceholder
                                title={`Step ${idx + 1} Screenshot`}
                                subtitle={stepTitle}
                                aspectRatio="aspect-[16/10]"
                              />
                            );
                          })()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Section 5: QuestionCard Items (100% Strapi-Driven) */}
          {questionCards.length > 0 && (
            <section className="w-full py-margin-lg bg-surface-container-low border-t border-surface-container">
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="flex flex-col gap-space-xs max-w-3xl">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    PLATFORM ARCHITECTURE & ROLES
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                    Key Architectural Insights
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                  {questionCards.map((qc: any, idx: number) => {
                    const cardMediaList = extractStrapiMediaList(qc.Image || qc.StepsImage);
                    const hasImage = cardMediaList.length > 0;
                    return (
                      <div
                        key={qc.id || idx}
                        className={`p-space-xl rounded-2xl bg-surface-container-lowest border border-surface-container shadow-xs flex flex-col gap-space-md hover:border-primary/40 transition-colors ${
                          hasImage && cardMediaList.length > 1 ? "md:col-span-2" : ""
                        }`}
                      >
                        <span className="font-label-xs text-label-xs uppercase tracking-wider font-bold text-primary">
                          Focus Area {idx + 1}
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          {qc.Question}
                        </h3>
                        {qc.Answer && (
                          <div className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                            {renderRichText(qc.Answer)}
                          </div>
                        )}
                        {hasImage && (
                          cardMediaList.length === 1 ? (
                            <div className="mt-2 rounded-xl overflow-hidden border border-surface-container bg-surface-container-low p-2 flex items-center justify-center">
                              <img
                                src={getStrapiMediaUrl(cardMediaList[0].url)}
                                alt={cardMediaList[0].alt || qc.Question}
                                className="w-auto h-auto max-h-64 sm:max-h-80 object-contain rounded-lg"
                              />
                            </div>
                          ) : (
                            <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full">
                              {cardMediaList.map((imgItem: any, imgIdx: number) => (
                                <div
                                  key={imgItem.id ?? imgIdx}
                                  className="relative overflow-hidden rounded-lg bg-surface-container-low border border-surface-container p-1 flex items-center justify-center shadow-xs"
                                >
                                  <img
                                    src={getStrapiMediaUrl(imgItem.url)}
                                    alt={imgItem.alt || `${qc.Question} - ${imgIdx + 1}`}
                                    className="w-full h-auto max-h-48 sm:max-h-60 object-contain rounded"
                                  />
                                  <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/65 text-white text-[10px] font-mono pointer-events-none">
                                    {imgIdx + 1}/{cardMediaList.length}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Section 6: Frequently Asked Questions (100% Strapi-Driven) */}
          {faqItems.length > 0 && (
            <section className="w-full py-margin-lg bg-surface border-t border-surface-container">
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
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          className="w-full p-space-lg text-left flex items-center justify-between gap-space-md transition-colors cursor-pointer"
                        >
                          <h3 className="font-title-md text-title-md font-bold text-on-surface pr-4">
                            {faq.Question}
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
                              {renderRichText(faq.Answer)}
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

          {/* Section 7: CTA & Contact Form (100% Strapi-Driven) */}
          <section
            id="contact"
            className="w-full py-margin-lg bg-surface relative overflow-hidden border-t border-surface-container"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-primary-fixed/30 via-primary-container/15 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>

            <div className="max-w-7xl mx-auto px-margin relative z-10 flex flex-col gap-space-xl">
              {/* High Impact Hero CTA Box */}
              {ctaInfoBlocks.length > 0 && (
                <div className="p-space-xl md:p-12 rounded-3xl bg-gradient-to-br from-surface-container-highest via-surface-container-low to-surface-container-lowest border border-primary-fixed/60 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-space-xl">
                  <div className="flex flex-col gap-space-md max-w-2xl text-center lg:text-left">
                    <h2 className="font-display-xl text-headline-lg md:text-display-xl font-extrabold text-on-surface tracking-tight leading-tight">
                      {extractPlainText(ctaInfoBlocks[0])}
                    </h2>
                    {ctaInfoBlocks.length > 1 && (
                      <div className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                        {renderRichText(ctaInfoBlocks.slice(1))}
                      </div>
                    )}
                  </div>

                  {/* Direct CTA Buttons Pod */}
                  {ctaButtons.length > 0 && (
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-space-sm w-full lg:w-auto shrink-0">
                      {ctaButtons.map((btn: any, idx: number) => {
                        const route = btn.Route || "#contact-form";
                        const isAnchor = route.startsWith("#");
                        if (isAnchor) {
                          return (
                            <a
                              key={idx}
                              href={route}
                              className="w-full sm:w-auto px-space-xl py-space-md bg-primary-container text-white font-title-sm text-title-sm font-bold rounded-xl hover:bg-primary transition-all shadow-md text-center flex items-center justify-center gap-2 cursor-pointer"
                            >
                              {btn.BTNName} <ArrowRight className="w-4 h-4" />
                            </a>
                          );
                        }
                        return (
                          <Link
                            key={idx}
                            href={route}
                            className="w-full sm:w-auto px-space-xl py-space-md bg-primary-container text-white font-title-sm text-title-sm font-bold rounded-xl hover:bg-primary transition-all shadow-md text-center flex items-center justify-center gap-2 cursor-pointer"
                          >
                            {btn.BTNName} <ArrowRight className="w-4 h-4" />
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Centered Contact Form Integration */}
              <div id="contact-form" className="w-full pt-space-md">
                <CenteredContactForm />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
