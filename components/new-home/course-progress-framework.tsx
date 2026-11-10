"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { fetchStrapi, getStrapiMediaUrl, extractStrapiMediaList } from "@/lib/strapi";
import { Home, ChevronRight, ChevronDown, ArrowRight } from "lucide-react";

interface CourseProgressFrameworkProps {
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

// Helper: Extract array of strings from Strapi blocks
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
          className={`pl-5 mb-3 space-y-2 ${block.format === "ordered" ? "list-decimal" : "list-disc"
            }`}
        >
          {block.children?.map((item: any, iIdx: number) => {
            const itemText = item.children
              ?.map((c: any) => c.text || "")
              .join("")
              .trim();
            const lower = itemText.toLowerCase();

            let badgeStyle = "";
            if (lower === "complete" || lower === "completed") {
              badgeStyle =
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300";
            } else if (lower === "in progress" || lower === "in-progress") {
              badgeStyle =
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#f48120]/15 text-[#d97018] border border-[#f48120]/30";
            } else if (lower === "pending") {
              badgeStyle =
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-300";
            }

            return (
              <li key={iIdx} className="leading-relaxed">
                {badgeStyle ? (
                  <span className={badgeStyle}>{itemText}</span>
                ) : (
                  item.children?.map((child: any, cIdx: number) => (
                    <span
                      key={cIdx}
                      className={`${child.bold ? "font-bold text-on-surface" : ""
                        } ${child.italic ? "italic" : ""}`}
                    >
                      {child.text}
                    </span>
                  ))
                )}
              </li>
            );
          })}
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

// Helper: Parse FeatureCard component from Strapi KeyFeatureCard (No dummy icons)
function parseFeatureCard(card: any, idx: number) {
  const blocks = card.Card_Description || card.CardDescription || [];
  let title = `Feature ${idx + 1}`;
  let descBlocks = blocks;

  if (Array.isArray(blocks) && blocks.length > 0) {
    const firstBlock = blocks[0];
    if (firstBlock?.type === "paragraph" && firstBlock.children) {
      const extractedTitle = firstBlock.children
        .map((c: any) => c.text || "")
        .join("")
        .trim();
      if (extractedTitle) {
        title = extractedTitle;
        descBlocks = blocks.slice(1);
      }
    }
  }

  return { title, descBlocks };
}

export default function CourseProgressFramework({
  onTabChange,
  activeTab = "course-progress",
  initialData,
}: CourseProgressFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [data, setData] = useState<any>(initialData || null);
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);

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
          "/api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
        const res = await fetchStrapi(endpoint);
        if (isMounted && res?.data && res.data.length > 0) {
          const found =
            res.data.find(
              (item: any) =>
                item.Heading?.toLowerCase().includes("course progress") ||
                item.CardOverview?.some((c: any) =>
                  c.Heading?.toLowerCase().includes("course progress")
                )
            ) || null;
          setData(found);
        }
      } catch (err) {
        console.error("Failed to load course progress from Strapi:", err);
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
          Loading SchoolsOS Course Progress Framework...
        </p>
      </div>
    );
  }

  // =========================================================================
  // 100% STRAPI-DRIVEN DATA EXTRACTION (NO DUMMY ICONS / ZERO UNNECESSARY STUFF)
  // =========================================================================

  // 1. Top Level & Hero (all from Strapi)
  const pageHeading =
    data.Heading?.trim() ||
    data.CardOverview?.[0]?.Heading?.trim() ||
    "Course Progress Tracking Software for Schools";
  const pageDescription = data.Discription?.trim() || "";

  const heroCard = data.CardOverview?.[0];
  const heroExplaination = heroCard?.Explaination;
  const heroOverviewHeading =
    heroCard?.OverviewHading?.trim() ||
    heroCard?.Heading?.trim() ||
    pageHeading;
  const heroOverviewImage = heroCard?.OverviewImage;

  // 2. Additional CardOverview Items (all from Strapi CardOverview.slice(1))
  const additionalOverviews = data.CardOverview?.slice(1) || [];

  // 3. KeyFeatureCard (Repeatable component from Strapi)
  const keyFeatureSections = data.KeyFeatureCard || [];

  // 4. Backward/Forward compatibility: KeyFeaturesTabel
  const rawKeyFeatures = data.KeyFeaturesTabel?.[0];
  const keyFeaturesTableHeading = rawKeyFeatures?.KeyFeaturesHeading?.trim() || "";
  const keyFeaturesTableDescription = rawKeyFeatures?.Discription?.trim() || "";
  const featureCol0Points = extractTextList(rawKeyFeatures?.ColumnName?.[0]?.points);
  const featureCol1Points = extractTextList(rawKeyFeatures?.ColumnName?.[1]?.points);
  const tableFeatureItems: Array<{ title: string; desc: string }> = [];
  const maxTableFeatures = Math.max(featureCol0Points.length, featureCol1Points.length);
  for (let i = 0; i < maxTableFeatures; i++) {
    if (featureCol0Points[i] || featureCol1Points[i]) {
      tableFeatureItems.push({
        title: featureCol0Points[i] || `Feature ${i + 1}`,
        desc: featureCol1Points[i] || "",
      });
    }
  }

  // 5. StepsToResult (Workflow Walkthroughs from Strapi)
  const stepsSections = data.StepsToResult || [];

  // 6. Question Cards (Operational Workflows & Deep Dives from Strapi)
  const questionCards = data.QuestionCard || [];

  // 7. FAQ Section (all from Strapi)
  const faqTitle = data.FAQTITLE?.trim() || "Frequently Asked Questions";
  const faqItems = data.FrequentlyAskedQuestion || [];

  // 8. CTA Section (all from Strapi)
  const ctaSection = data.CTASection;
  const ctaInfoBlocks = ctaSection?.CTAInformation || [];
  const ctaButtons = ctaSection?.CTAButton || [];
  const ctaTitle =
    ctaInfoBlocks.length > 0 ? extractPlainText(ctaInfoBlocks[0]).trim() : "";
  const ctaDescBlocks = ctaInfoBlocks.slice(1);
  const ctaButtonName = ctaButtons[0]?.BTNName?.trim() || "Book a SchoolsOS Demo";
  const ctaButtonRoute = ctaButtons[0]?.Route?.trim() || "/contact";

  return (
    <div className="bg-background font-body-md text-on-surface min-h-screen">
      {/* Dynamic SEO JSON-LD Schema driven 100% by Strapi */}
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
                    "name": pageHeading,
                    "item": "https://schoolforschools.ai/SchoolsOS/course-progress",
                  },
                ],
              },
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
            ],
          }),
        }}
      />

      <main className="w-full pt-6 bg-background">
        <div className="flex flex-col w-full">
          {/* Top Breadcrumb & Hero Area */}
          <section className="relative w-full overflow-hidden bg-surface py-margin-md lg:py-margin-lg">
            <div className="absolute -top-32 right-0 w-[550px] h-[550px] bg-gradient-to-br from-primary-fixed/25 via-primary-container/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0"></div>

            <div className="max-w-7xl mx-auto px-margin relative z-10 flex flex-col gap-space-lg">
              {/* Clean Breadcrumb Bar (No dummy badges) */}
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
                <span className="text-primary font-bold">{pageHeading}</span>
              </nav>

              {/* Hero Header & Value Proposition */}
              <div className="flex flex-col gap-gutter-lg max-w-4xl">
                <div className="flex flex-col gap-space-md">
                  <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                    {renderHeadingWithOrange(pageHeading, "Progress")}
                  </h1>

                  {heroExplaination ? (
                    <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                      {renderRichText(heroExplaination)}
                    </div>
                  ) : pageDescription ? (
                    <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                      {pageDescription}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Center Overview Image or Clean Placeholder */}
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
                      title={heroOverviewHeading || "Course Progress Overview Screenshot"}
                      subtitle="Upload in Strapi under CardOverview[0].OverviewImage to display here"
                      aspectRatio="aspect-[16/8]"
                    />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Additional CardOverviews (100% Strapi-Driven) */}
          {additionalOverviews.map((card: any, idx: number) => (
            <section
              key={card.id || idx}
              className="w-full py-margin-lg bg-surface-container-low"
            >
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="max-w-3xl flex flex-col gap-space-xs">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    OVERVIEW & INSIGHTS
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                    {renderHeadingWithOrange(card.Heading?.trim() || "")}
                  </h2>
                  {card.OverviewHading && (
                    <h3 className="font-title-md text-title-md text-primary font-semibold">
                      {card.OverviewHading}
                    </h3>
                  )}
                  {card.Explaination && (
                    <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed mt-space-xs">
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

          {/* ========================================================================= */}
          {/* NEW SECTION: KeyFeatureCard (100% Strapi-Driven - No Dummy Icons)        */}
          {/* ========================================================================= */}
          {keyFeatureSections.length > 0 &&
            keyFeatureSections.map((kfc: any, kIdx: number) => {
              const cards = kfc.FeatureCards || [];
              if (cards.length === 0) return null;

              const sectionTitle = kfc.Heading?.trim() || "Key Features";
              const sectionDesc =
                kfc.Discription?.trim() || kfc.Description?.trim() || "";

              return (
                <section
                  key={kfc.id || kIdx}
                  className="w-full py-margin-lg bg-surface"
                  id={`key-features-${kIdx}`}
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

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                      {cards.map((card: any, cIdx: number) => {
                        const { title, descBlocks } = parseFeatureCard(card, cIdx);

                        return (
                          <div
                            key={card.id || cIdx}
                            className="p-space-lg rounded-2xl bg-surface-container-lowest shadow-xs flex flex-col justify-between border border-surface-container hover:border-primary/40 hover:shadow-md transition-all duration-300"
                          >
                            <div className="flex flex-col gap-space-sm">
                              <div className="flex items-center justify-between">
                                <span className="font-label-xs text-label-xs uppercase tracking-wider font-bold text-primary">
                                  Feature 0{cIdx + 1}
                                </span>
                              </div>

                              <h3 className="font-title-lg text-title-lg text-on-surface font-bold tracking-tight">
                                {title}
                              </h3>

                              {descBlocks.length > 0 && (
                                <div className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                                  {renderRichText(descBlocks)}
                                </div>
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

          {/* Backward/Forward Compatibility: KeyFeaturesTabel (No Dummy Icons) */}
          {tableFeatureItems.length > 0 && keyFeatureSections.length === 0 && (
            <section className="w-full py-margin-lg bg-surface-container-low">
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="max-w-3xl flex flex-col gap-space-xs">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    CORE CAPABILITIES
                  </span>
                  <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">
                    {keyFeaturesTableHeading}
                  </h2>
                  {keyFeaturesTableDescription && (
                    <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                      {keyFeaturesTableDescription}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                  {tableFeatureItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs flex flex-col gap-space-sm border border-surface-container hover:border-primary/40 transition-colors"
                    >
                      <span className="font-label-xs text-label-xs uppercase tracking-wider font-bold text-primary">
                        Capability {idx + 1}
                      </span>
                      <h3 className="font-title-lg text-title-lg font-bold text-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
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
                className={`w-full py-margin-lg ${sIdx % 2 === 0 ? "bg-surface-container-low" : "bg-surface"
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
                            className={`lg:col-span-7 flex flex-col gap-space-md ${isEven ? "order-1" : "order-1 lg:order-2"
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

                          {/* Step Media: Strapi Image (Single or Multiple) or Empty Placeholder */}
                          <div
                            className={`lg:col-span-5 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center ${isEven ? "order-2" : "order-2 lg:order-1"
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
            );
          })}

          {/* Operational Workflows (from Strapi QuestionCards - No Dummy Icons) */}
          {questionCards.length > 0 && (
            <section className="w-full py-margin-lg bg-surface border-t border-surface-container">
              <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-xl">
                <div className="max-w-3xl flex flex-col gap-space-xs">
                  <span className="font-label-xs text-label-xs text-primary uppercase tracking-wider font-bold">
                    OPERATIONAL WORKFLOWS
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                    In-Depth Curriculum Workflows
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                  {questionCards.map((card: any, idx: number) => {
                    const cardMediaList = extractStrapiMediaList(card.Image);
                    const hasImage = cardMediaList.length > 0;
                    return (
                      <div
                        key={card.id || idx}
                        className={`p-space-xl rounded-2xl bg-surface-container-lowest border border-surface-container shadow-xs flex flex-col gap-space-md hover:border-primary/40 transition-colors ${
                          hasImage && cardMediaList.length > 1 ? "md:col-span-2" : ""
                        }`}
                      >
                        <span className="font-label-xs text-label-xs uppercase tracking-wider font-bold text-primary">
                          Focus Area 0{idx + 1}
                        </span>
                        <h3 className="font-title-lg text-title-lg font-bold text-on-surface">
                          {card.Question?.trim()}
                        </h3>
                        {card.Answer && (
                          <div className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                            {renderRichText(card.Answer)}
                          </div>
                        )}
                        {hasImage && (
                          cardMediaList.length === 1 ? (
                            <div className="mt-2 rounded-xl overflow-hidden border border-surface-container bg-surface-container-low p-2 flex items-center justify-center">
                              <img
                                src={getStrapiMediaUrl(cardMediaList[0].url)}
                                alt={cardMediaList[0].alt || card.Question?.trim()}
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
                                    alt={imgItem.alt || `${card.Question?.trim()} - ${imgIdx + 1}`}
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

          {/* Frequently Asked Questions Section (100% Strapi-Driven - No Dummy Icons) */}
          {faqItems.length > 0 && (
            <section
              className="w-full py-margin-lg bg-surface-container-low border-t border-surface-container"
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
                        className={`rounded-2xl transition-all duration-300 overflow-hidden border ${isOpen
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

          {/* CTA Banner Section (100% Strapi-Driven) */}
          {ctaSection && (
            <section className="w-full py-margin-lg bg-surface">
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
