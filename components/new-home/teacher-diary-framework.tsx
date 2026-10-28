"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { fetchStrapi, getStrapiMediaUrl } from "@/lib/strapi";
import {
  Home,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  X,
  Eye,
} from "lucide-react";

interface TeacherDiaryFrameworkProps {
  onTabChange?: (tab: string) => void;
  activeTab?: string;
  initialData?: any;
}

// Clean placeholder component for missing Strapi images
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
      className={`w-full ${aspectRatio} min-h-[220px] rounded-2xl border-2 border-dashed border-primary/25 bg-surface-container-low/60 flex flex-col items-center justify-center p-6 sm:p-8 text-center transition-all ${className}`}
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
          className={`pl-5 mb-3 space-y-1.5 ${
            block.format === "ordered" ? "list-decimal" : "list-disc"
          }`}
        >
          {block.children?.map((item: any, iIdx: number) => (
            <li key={iIdx} className="leading-relaxed">
              {item.children?.map((child: any, cIdx: number) => (
                <span
                  key={cIdx}
                  className={`${
                    child.bold ? "font-bold text-on-surface" : ""
                  } ${child.italic ? "italic" : ""}`}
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

// Helper: Extract list of text items from Strapi rich text blocks (for table rows/columns)
function extractTextList(richText: any): string[] {
  if (!richText) return [];
  if (typeof richText === "string") {
    return richText
      .split("\n")
      .map((l: string) => l.trim())
      .filter(Boolean);
  }
  if (!Array.isArray(richText)) return [];

  const items: string[] = [];

  for (const block of richText) {
    if (block.type === "paragraph" && block.children) {
      const text = block.children
        .map((child: any) => child.text || "")
        .join("")
        .trim();
      if (text) {
        const lines = text
          .split("\n")
          .map((l: string) => l.trim())
          .filter(Boolean);
        items.push(...lines);
      }
    } else if (block.type === "list" && block.children) {
      for (const item of block.children) {
        if (item.children) {
          const text = item.children
            .map((child: any) => child.text || "")
            .join("")
            .trim();
          if (text) items.push(text);
        }
      }
    }
  }

  return items;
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

// Helper: Parse FeatureCard component from Strapi KeyFeatureCard (if present)
function parseFeatureCard(card: any, idx: number) {
  const blocks = card.Card_Description || [];
  if (!Array.isArray(blocks) || blocks.length === 0) {
    return { title: `Feature ${idx + 1}`, descBlocks: [] };
  }
  const firstBlockText = extractPlainText(blocks[0]).trim();
  const title = firstBlockText || `Feature ${idx + 1}`;
  const descBlocks = blocks.slice(1);
  return { title, descBlocks };
}

export default function TeacherDiaryFramework({
  onTabChange,
  activeTab = "teacher-diary",
  initialData,
}: TeacherDiaryFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [data, setData] = useState<any>(initialData || null);
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);

  // Client-side fetch fallback if initialData was not provided via SSR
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
          "/api/schools-o-sin-actionframeworksections?filters[id][$eq]=15&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
        const res = await fetchStrapi<any>(endpoint);
        if (isMounted && res?.data && res.data.length > 0) {
          setData(res.data[0]);
          return;
        }

        // Fallback: search across all sections
        const fallbackEndpoint =
          "/api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
        const fallbackRes = await fetchStrapi<any>(fallbackEndpoint);
        if (isMounted && fallbackRes?.data && fallbackRes.data.length > 0) {
          const diaryItems = fallbackRes.data.filter((item: any) =>
            item.Heading?.toLowerCase().includes("diary")
          );
          const withTable = diaryItems.find(
            (item: any) =>
              Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
          );
          setData(withTable || diaryItems[0] || null);
        }
      } catch (err) {
        console.error("Failed to load teacher diary framework from Strapi:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [initialData]);

  if (isLoading || !data) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center">
        <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-on-surface-variant font-medium text-sm">
          Loading SchoolsOS Teacher Diary Framework...
        </p>
      </div>
    );
  }

  // =========================================================================
  // 100% STRAPI-DRIVEN DATA EXTRACTION (NO HARDCODED/STATIC FALLBACK IMAGES)
  // =========================================================================

  // 1. Top Level & Hero (from Strapi)
  const pageHeading =
    data.Heading?.trim() ||
    data.CardOverview?.[0]?.Heading?.trim() ||
    "Digital Teacher Diary Management System for Schools";
  const pageDescription =
    data.Discription?.trim() ||
    "Manage daily teaching records with SchoolsOS Teacher Diary. Record class, section, subject, lessons, topics covered, modules, homework and notebook details.";

  // Hero Card Overview
  const heroCard = data.CardOverview?.[0];
  const heroExplaination = heroCard?.Explaination;
  const heroOverviewHeading =
    heroCard?.OverviewHading?.trim() ||
    heroCard?.Heading?.trim() ||
    pageHeading;
  const heroOverviewImage = heroCard?.OverviewImage;

  // Breadcrumb Title (derived from Strapi Heading)
  const breadcrumbTitle =
    data.Heading
      ?.replace(/^Digital\s+/i, "")
      ?.replace(/\s+System(\s+for.*)?$/i, "")
      ?.trim() || "Teacher Diary";

  // Section 2: Module Overview (All Additional CardOverviews from Strapi)
  const additionalOverviews = data.CardOverview?.slice(1) || [];

  // Section 3: Key Features (Table format ONLY - Strapi KeyFeaturesTabel or fallback table)
  const strapiTables = Array.isArray(data?.KeyFeaturesTabel)
    ? data.KeyFeaturesTabel.filter(
        (t: any) => Array.isArray(t?.ColumnName) && t.ColumnName.length > 0
      )
    : [];
  const keyFeatureSections = data?.KeyFeatureCard || [];

  // Section 4: Practical Walkthrough & Workflow Sections (StepsToResult from Strapi)
  const stepsSections = data.StepsToResult || [];

  // Section 5: QuestionCards (Operational Workflows & Key Value from Strapi)
  const allQuestionCards = data.QuestionCard || [];
  const benefitCard = allQuestionCards.find((q: any) =>
    q.Question?.toLowerCase().includes("benefit")
  );
  const operationalCards = allQuestionCards.filter(
    (q: any) => !q.Question?.toLowerCase().includes("benefit")
  );

  // Section 6: FAQs (from Strapi)
  const faqTitle = data.FAQTITLE?.trim() || "Frequently Asked Questions";
  const faqItems = data.FrequentlyAskedQuestion || [];

  // Section 7: CTA Section (from Strapi)
  const ctaSection = data.CTASection;
  const ctaInfoBlocks = ctaSection?.CTAInformation || [];
  const ctaTitle =
    ctaInfoBlocks.length > 0
      ? extractPlainText(ctaInfoBlocks[0]).trim()
      : "Keep Daily Teaching Records Organized with SchoolsOS";
  const ctaDescBlocks = ctaInfoBlocks.length > 1 ? ctaInfoBlocks.slice(1) : [];
  const ctaButton = ctaSection?.CTAButton?.[0];
  const ctaButtonName = ctaButton?.BTNName || "Book a SchoolsOS Demo";
  const ctaButtonRoute = ctaButton?.Route || "/contact";

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen">
      {/* SEO JSON-LD Schema */}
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
                    "name": breadcrumbTitle,
                    "item": "https://schoolforschools.ai/SchoolsOS/teacher-diary",
                  },
                ],
              },
              ...(faqItems.length > 0
                ? [
                    {
                      "@type": "FAQPage",
                      "mainEntity": faqItems.map((item: any) => ({
                        "@type": "Question",
                        "name": item.Question?.trim(),
                        "acceptedAnswer": {
                          "@type": "Answer",
                          "text": extractPlainText(item.Answer),
                        },
                      })),
                    },
                  ]
                : []),
            ],
          }),
        }}
      />

      {/* Lightbox Modal for Fullscreen Image Zoom */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setZoomImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden border border-surface-container flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-container bg-surface-container-low">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#f48120]"></span>
                <h3 className="font-title-sm text-sm font-bold text-on-surface">
                  {zoomImage.title}
                </h3>
              </div>
              <button
                onClick={() => setZoomImage(null)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                aria-label="Close fullscreen preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-surface-container-lowest flex items-center justify-center max-h-[80vh] overflow-auto">
              <img
                src={zoomImage.src}
                alt={zoomImage.title}
                className="w-auto h-auto max-h-[75vh] max-w-full object-contain rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      )}

      <main className="w-full pt-6 bg-background">
        <div className="flex flex-col w-full">
          {/* Top Breadcrumb & Hero Area */}
          <section className="relative w-full overflow-hidden bg-surface py-margin-md lg:py-margin-lg">
            <div className="absolute -top-32 right-0 w-[550px] h-[550px] bg-gradient-to-br from-primary-fixed/25 via-primary-container/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>

            <div className="max-w-7xl mx-auto px-margin relative z-10 flex flex-col gap-space-lg">
              {/* Breadcrumb Bar */}
              <div className="flex flex-wrap items-center justify-between gap-space-sm">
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
                    href="/SchoolsOS#schoolos-in-action"
                  >
                    SchoolsOS
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-outline-variant" />
                  <span className="text-primary font-bold">
                    Feature: {breadcrumbTitle}
                  </span>
                </nav>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-sm border border-surface-container">
                  <span className="w-2 h-2 rounded-full bg-[#f48120] animate-pulse"></span>
                  <span className="font-label-xs text-label-xs uppercase tracking-wider text-primary font-extrabold">
                    SchoolsOS • {breadcrumbTitle}
                  </span>
                </div>
              </div>

              {/* Hero Header & Copy */}
              <div className="flex flex-col gap-space-md max-w-4xl">
                <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                  {renderHeadingWithOrange(pageHeading, "Teaching Records")}
                </h1>
                {pageDescription && (
                  <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    {pageDescription}
                  </p>
                )}
                {heroExplaination && (
                  <div className="p-space-md sm:p-space-lg rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    {renderRichText(heroExplaination)}
                  </div>
                )}
              </div>

              {/* Hero Showcase / Media */}
              {heroOverviewImage?.url ? (
                <div className="w-full mt-space-md flex justify-center">
                  <div
                    onClick={() =>
                      setZoomImage({
                        src: getStrapiMediaUrl(heroOverviewImage.url),
                        title: heroOverviewHeading,
                      })
                    }
                    className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4 cursor-zoom-in group relative"
                  >
                    <img
                      src={getStrapiMediaUrl(heroOverviewImage.url)}
                      alt={heroOverviewHeading}
                      className="w-full h-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-xl">
                      <span className="px-4 py-2 rounded-full bg-black/80 text-white text-xs font-semibold flex items-center gap-2 shadow-lg">
                        <Eye className="w-4 h-4" />
                        <span>Click to expand software interface</span>
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full mt-space-md flex justify-center">
                  <ImagePlaceholder
                    title={`${heroOverviewHeading} Interface`}
                    subtitle="Software interface screenshot from SchoolsOS Teacher Diary"
                    aspectRatio="aspect-[16/9]"
                  />
                </div>
              )}
            </div>
          </section>

          {/* Additional Module Overview Sections (from Strapi CardOverview[1..n]) */}
          {additionalOverviews.map((card: any, idx: number) => {
            const heading =
              card.Heading?.trim() ||
              card.OverviewHading?.trim() ||
              "";
            const explaination = card.Explaination;
            const overviewImg = card.OverviewImage;

            return (
              <section
                key={card.id || idx}
                className="w-full py-margin-lg bg-surface-container-low"
                id={`overview-${idx}`}
              >
                <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                  <div className="flex flex-col gap-space-md max-w-4xl">
                    {heading && (
                      <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                        {renderHeadingWithOrange(heading)}
                      </h2>
                    )}
                    {explaination && (
                      <div className="space-y-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                        {renderRichText(explaination)}
                      </div>
                    )}
                  </div>

                  {overviewImg?.url && (
                    <div className="w-full mt-space-md flex justify-center">
                      <div
                        onClick={() =>
                          setZoomImage({
                            src: getStrapiMediaUrl(overviewImg.url),
                            title: heading || "Module Overview",
                          })
                        }
                        className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4 cursor-zoom-in group relative"
                      >
                        <img
                          src={getStrapiMediaUrl(overviewImg.url)}
                          alt={heading || "Module Overview"}
                          className="w-full h-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-xl">
                          <span className="px-3.5 py-1.5 rounded-full bg-black/80 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg">
                            <Eye className="w-4 h-4" />
                            <span>Click to expand</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            );
          })}

          {/* Key Features Section (Table format ONLY - Strapi KeyFeaturesTabel or fallback table) */}
          {strapiTables.length > 0 ? (
            strapiTables.map((table: any, tIdx: number) => {
              const tableColumns = (table.ColumnName || []).map(
                (col: any) => col.Heading || "Feature"
              );
              const colPointsList = (table.ColumnName || []).map((col: any) =>
                extractTextList(col.points)
              );
              const maxRows = Math.max(
                ...colPointsList.map((list: string[]) => list.length),
                0
              );
              const tableRows: string[][] = [];
              for (let r = 0; r < maxRows; r++) {
                const row = colPointsList.map((list: string[]) => list[r] || "");
                tableRows.push(row);
              }
              const sectionTitle =
                table.KeyFeaturesHeading?.trim() ||
                table.Heading?.trim() ||
                `Key Features of SchoolsOS ${breadcrumbTitle}`;
              const sectionDesc =
                table.Discription?.trim() || table.Description?.trim() || "";

              return (
                <section
                  key={table.id || tIdx}
                  className="w-full py-margin-lg bg-surface border-t border-surface-container"
                  id={`key-features-${tIdx}`}
                >
                  <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                    <div className="max-w-3xl flex flex-col gap-space-xs">
                      <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                        KEY CAPABILITIES
                      </span>
                      <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                        {renderHeadingWithOrange(sectionTitle, "Key Features")}
                      </h2>
                      {sectionDesc && (
                        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                          {sectionDesc}
                        </p>
                      )}
                    </div>

                    <div className="overflow-x-auto rounded-xl shadow-sm bg-surface-container-lowest border border-surface-container">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-surface-container text-on-surface-variant font-label-xs text-label-xs uppercase tracking-wider">
                            {tableColumns.map((colName: string, cIdx: number) => (
                              <th
                                key={cIdx}
                                className="py-space-md px-space-lg font-bold text-on-surface"
                              >
                                {colName}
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
                              <td className="py-space-md px-space-lg font-title-sm text-title-sm font-bold text-on-surface align-top whitespace-nowrap sm:whitespace-normal">
                                {row[0]}
                              </td>
                              {row.slice(1).map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="py-space-md px-space-lg text-on-surface-variant font-normal leading-relaxed align-top"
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
              );
            })
          ) : (
            // Fallback table format (used when Strapi KeyFeaturesTabel is not yet configured)
            (() => {
              const kfc = keyFeatureSections[0];
              const sectionTitle =
                kfc?.Heading?.trim() ||
                `Key Features of SchoolsOS ${breadcrumbTitle}`;
              const sectionDesc =
                kfc?.Discription?.trim() || kfc?.Description?.trim() || "";

              const fallbackColumns = [
                "Feature / Capability",
                "Description & Functionality",
              ];

              const fallbackRows =
                keyFeatureSections.length > 0 && kfc?.FeatureCards?.length > 0
                  ? kfc.FeatureCards.map((card: any, cIdx: number) => {
                      const { title, descBlocks } = parseFeatureCard(card, cIdx);
                      return {
                        title,
                        descBlocks,
                        rawText: extractPlainText(descBlocks).trim(),
                      };
                    })
                  : [
                      {
                        title: "Class Selection",
                        descBlocks: [],
                        rawText:
                          "Records the class for which the diary entry is being created.",
                      },
                      {
                        title: "Section Selection",
                        descBlocks: [],
                        rawText:
                          "Associates the entry with the required class section.",
                      },
                      {
                        title: "Subject Selection",
                        descBlocks: [],
                        rawText:
                          "Connects the diary entry with the relevant subject.",
                      },
                      {
                        title: "Lesson Selection",
                        descBlocks: [],
                        rawText:
                          "Allows teachers to select the lesson being taught.",
                      },
                      {
                        title: "Number of Periods",
                        descBlocks: [],
                        rawText:
                          "Records how many periods were used for the teaching session.",
                      },
                      {
                        title: "Topics Covered",
                        descBlocks: [],
                        rawText:
                          "Records the topics covered during classroom delivery.",
                      },
                      {
                        title: "Modules Covered",
                        descBlocks: [],
                        rawText:
                          "Records the module or modules covered.",
                      },
                      {
                        title: "Homework Status",
                        descBlocks: [],
                        rawText:
                          "Records whether homework was given to students.",
                      },
                      {
                        title: "Notebook Collection",
                        descBlocks: [],
                        rawText:
                          "Records whether student notebooks were collected for correction.",
                      },
                      {
                        title: "Notebook Dates",
                        descBlocks: [],
                        rawText:
                          "Stores notebook collection and return dates for audit.",
                      },
                      {
                        title: "Existing Diary Records",
                        descBlocks: [],
                        rawText:
                          "Provides access to previously created entries for review.",
                      },
                      {
                        title: "Edit Diary",
                        descBlocks: [],
                        rawText:
                          "Allows an existing Teacher Diary entry to be updated at any time.",
                      },
                    ];

              return (
                <section
                  className="w-full py-margin-lg bg-surface border-t border-surface-container"
                  id="key-features"
                >
                  <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                    <div className="max-w-3xl flex flex-col gap-space-xs">
                      <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                        KEY CAPABILITIES
                      </span>
                      <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                        {renderHeadingWithOrange(sectionTitle, "Key Features")}
                      </h2>
                      {sectionDesc && (
                        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                          {sectionDesc}
                        </p>
                      )}
                    </div>

                    <div className="overflow-x-auto rounded-xl shadow-sm bg-surface-container-lowest border border-surface-container">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-surface-container text-on-surface-variant font-label-xs text-label-xs uppercase tracking-wider">
                            {fallbackColumns.map((colName: string, cIdx: number) => (
                              <th
                                key={cIdx}
                                className="py-space-md px-space-lg font-bold text-on-surface"
                              >
                                {colName}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-surface-container-high font-body-md text-body-md text-on-surface">
                          {fallbackRows.map((row: any, rIdx: number) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-surface-container-low transition-colors"
                            >
                              <td className="py-space-md px-space-lg font-title-sm text-title-sm font-bold text-on-surface align-top whitespace-nowrap sm:whitespace-normal">
                                {row.title}
                              </td>
                              <td className="py-space-md px-space-lg text-on-surface-variant font-normal leading-relaxed align-top">
                                {row.descBlocks && row.descBlocks.length > 0 ? (
                                  <div>
                                    {renderRichText(
                                      row.descBlocks,
                                      "leading-relaxed mb-1.5 last:mb-0"
                                    )}
                                  </div>
                                ) : (
                                  row.rawText
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              );
            })()
          )}

          {/* Practical Walkthrough & Workflow Sections (StepsToResult from Strapi) */}
          {stepsSections.map((stepsSection: any, sIdx: number) => {
            const stepsHeading = stepsSection?.Heading?.trim() || "";
            const stepsDescription = stepsSection?.Discription?.trim() || "";
            const stepsCards = stepsSection?.StepsCard || [];

            if (stepsCards.length === 0) return null;

            return (
              <section
                key={stepsSection.id || sIdx}
                className={`w-full py-margin-lg ${
                  sIdx % 2 === 0 ? "bg-surface-container-low" : "bg-surface"
                }`}
                id={`walkthrough-${sIdx}`}
              >
                <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                  <div className="flex flex-col gap-space-xs max-w-3xl">
                    <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                      PRACTICAL WALKTHROUGH & WORKFLOW
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                      {stepsHeading}
                    </h2>
                    {stepsDescription && (
                      <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed whitespace-pre-line">
                        {stepsDescription}
                      </p>
                    )}
                  </div>

                  {/* Step Cards Stack */}
                  <div className="flex flex-col gap-gutter-lg">
                    {stepsCards.map((card: any, idx: number) => {
                      const isEven = idx % 2 === 0;
                      const details = card.StepsDetail || [];
                      const rawStepTitle =
                        details.length > 0
                          ? extractPlainText(details[0]).trim()
                          : `Step ${idx + 1}`;
                      const stepTitle = rawStepTitle.replace(
                        /^Step\s*\d+\s*:\s*/i,
                        ""
                      );
                      const stepDescBlocks = details.slice(1);
                      return (
                        <div
                          key={card.id || idx}
                          className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container"
                        >
                          <div
                            className={`lg:col-span-7 flex flex-col gap-space-md ${
                              isEven ? "order-1" : "order-1 lg:order-2"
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

                          {/* Step Media: Strapi Image Media or Clean Placeholder */}
                          <div
                            className={`lg:col-span-5 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center ${
                              isEven ? "order-2" : "order-2 lg:order-1"
                            }`}
                          >
                            {card.Image?.url ? (
                              <div
                                onClick={() =>
                                  setZoomImage({
                                    src: getStrapiMediaUrl(card.Image.url),
                                    title: stepTitle,
                                  })
                                }
                                className="w-full cursor-zoom-in group relative rounded-lg overflow-hidden"
                              >
                                <img
                                  src={getStrapiMediaUrl(card.Image.url)}
                                  alt={stepTitle}
                                  className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container transition-transform duration-300 group-hover:scale-[1.01]"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-lg">
                                  <span className="px-3 py-1 rounded-full bg-black/80 text-white text-xs font-medium flex items-center gap-1.5">
                                    <Eye className="w-3.5 h-3.5" />
                                    <span>Click to view full screen</span>
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <ImagePlaceholder
                                title={`Step ${idx + 1} Screenshot`}
                                subtitle={stepTitle}
                                aspectRatio="aspect-[16/10]"
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          })}

          {/* Operational Workflows & Deep Dive (from Strapi QuestionCards with Image Support) */}
          {operationalCards.length > 0 && (
            <section className="w-full py-margin-lg bg-surface border-t border-surface-container">
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="max-w-3xl flex flex-col gap-space-xs">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    OPERATIONAL WORKFLOWS
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                    {renderHeadingWithOrange(
                      `In-Depth ${breadcrumbTitle} Workflows`,
                      breadcrumbTitle
                    )}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                  {operationalCards.map((card: any, idx: number) => {
                    const hasImage = Boolean(card.Image?.url);
                    const strapiImg = card.Image?.url
                      ? getStrapiMediaUrl(card.Image.url)
                      : null;

                    if (hasImage && strapiImg) {
                      return (
                        <div
                          key={card.id || idx}
                          className="md:col-span-2 p-space-xl rounded-2xl bg-surface-container-lowest border border-surface-container shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center hover:border-primary/40 transition-colors"
                        >
                          <div className="lg:col-span-7 flex flex-col gap-space-md">
                            <span className="font-label-xs text-label-xs uppercase tracking-wider font-bold text-primary">
                              {`Focus Area ${(idx + 1).toString().padStart(2, "0")}`}
                            </span>
                            <h3 className="font-title-lg text-title-lg font-bold text-on-surface">
                              {card.Question?.trim()}
                            </h3>
                            {card.Answer && (
                              <div className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                                {renderRichText(card.Answer)}
                              </div>
                            )}
                          </div>
                          <div
                            onClick={() =>
                              setZoomImage({
                                src: strapiImg,
                                title: card.Question?.trim(),
                              })
                            }
                            className="lg:col-span-5 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center cursor-zoom-in group relative"
                          >
                            <img
                              src={strapiImg}
                              alt={card.Question?.trim()}
                              className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container transition-transform duration-300 group-hover:scale-[1.01]"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-xl">
                              <span className="px-3 py-1 rounded-full bg-black/80 text-white text-xs font-medium flex items-center gap-1.5">
                                <Eye className="w-3.5 h-3.5" />
                                <span>Click to enlarge</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={card.id || idx}
                        className="p-space-xl rounded-2xl bg-surface-container-lowest border border-surface-container shadow-xs flex flex-col gap-space-md hover:border-primary/40 transition-colors"
                      >
                        <span className="font-label-xs text-label-xs uppercase tracking-wider font-bold text-primary">
                          {`Focus Area ${(idx + 1).toString().padStart(2, "0")}`}
                        </span>
                        <h3 className="font-title-lg text-title-lg font-bold text-on-surface">
                          {card.Question?.trim()}
                        </h3>
                        {card.Answer && (
                          <div className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                            {renderRichText(card.Answer)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Benefits Section (from Strapi QuestionCard with "benefit" + Image Support) */}
          {benefitCard && (
            <section className="w-full py-margin-lg bg-surface-container-low border-t border-surface-container">
              <div className="max-w-7xl mx-auto px-margin">
                <div className="p-space-lg lg:p-margin-md rounded-2xl bg-surface-container-lowest border border-surface-container shadow-sm flex flex-col gap-space-md">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
                    <div
                      className={
                        benefitCard.Image?.url
                          ? "lg:col-span-7 flex flex-col gap-space-xs"
                          : "lg:col-span-12 flex flex-col gap-space-xs"
                      }
                    >
                      <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                        KEY VALUE & BENEFITS
                      </span>
                      <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                        {benefitCard.Question?.trim()}
                      </h2>
                      {benefitCard.Answer && (
                        <div className="flex flex-col gap-space-xs font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-2">
                          {renderRichText(benefitCard.Answer)}
                        </div>
                      )}
                    </div>
                    {benefitCard.Image?.url && (
                      <div
                        onClick={() =>
                          setZoomImage({
                            src: getStrapiMediaUrl(benefitCard.Image.url),
                            title: benefitCard.Question?.trim(),
                          })
                        }
                        className="lg:col-span-5 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center cursor-zoom-in group relative"
                      >
                        <img
                          src={getStrapiMediaUrl(benefitCard.Image.url)}
                          alt={benefitCard.Question?.trim()}
                          className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container transition-transform duration-300 group-hover:scale-[1.01]"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-xl">
                          <span className="px-3 py-1 rounded-full bg-black/80 text-white text-xs font-medium flex items-center gap-1.5">
                            <Eye className="w-3.5 h-3.5" />
                            <span>Click to enlarge</span>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Frequently Asked Questions Section (100% Strapi-Driven) */}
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
                  {faqItems.map((faq: any, index: number) => {
                    const isOpen = openFaq === index;
                    return (
                      <div
                        key={faq.id || index}
                        className={`rounded-2xl transition-all duration-300 overflow-hidden border ${
                          isOpen
                            ? "bg-surface-container-lowest border-primary-container/40 shadow-md ring-1 ring-primary-container/20"
                            : "bg-surface-container-lowest border-surface-container hover:border-surface-container-high shadow-xs"
                        }`}
                      >
                        <button
                          onClick={() => setOpenFaq(isOpen ? null : index)}
                          className="w-full p-space-lg text-left flex items-center justify-between gap-space-md transition-colors cursor-pointer"
                        >
                          <h3 className="font-title-md text-title-md font-bold text-on-surface pr-4">
                            {faq.Question?.trim()}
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

          {/* CTA Banner Section (100% Strapi-Driven) */}
          {ctaSection && (
            <section className="w-full py-margin-lg bg-surface-container-low">
              <div className="max-w-7xl mx-auto px-margin">
                <div className="relative rounded-2xl bg-gray-900 text-white p-space-lg lg:p-margin-md overflow-hidden shadow-xl">
                  <div className="relative z-10 max-w-3xl flex flex-col gap-space-md">
                    {ctaTitle && (
                      <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight leading-tight text-white">
                        {ctaTitle}
                      </h2>
                    )}
                    {ctaDescBlocks.length > 0 ? (
                      <div className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                        {renderRichText(ctaDescBlocks)}
                      </div>
                    ) : pageDescription ? (
                      <p className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                        {pageDescription}
                      </p>
                    ) : null}
                    {ctaButtonName && (
                      <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                        <Link
                          href={ctaButtonRoute}
                          className="px-space-xl py-space-md rounded-xl bg-[#f48120] text-white font-title-sm text-title-sm font-bold shadow-md hover:bg-[#d97018] transition-all active:scale-[0.98] inline-flex items-center gap-2"
                        >
                          <span>{ctaButtonName}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
