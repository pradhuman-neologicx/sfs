"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { fetchStrapi, getStrapiMediaUrl, extractStrapiMediaList } from "@/lib/strapi";
import {
  Home,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  X,
  Sparkles,
  ZoomIn,
} from "lucide-react";

interface SchoolPollFrameworkProps {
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

// Helper: Render Strapi Rich Text Blocks with boldClassName support
function renderRichText(blocks: any, pClassName?: string, boldClassName?: string) {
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
            if (child.bold) cls += ` font-bold ${boldClassName || "text-on-surface"}`;
            if (child.italic) cls += " italic";
            if (child.underline) cls += " underline";
            return (
              <span key={cIdx} className={cls.trim() || undefined}>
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
            <li key={iIdx} className="leading-relaxed">
              {item.children?.map((child: any, cIdx: number) => (
                <span
                  key={cIdx}
                  className={`${child.bold ? `font-bold ${boldClassName || "text-on-surface"}` : ""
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
  const target =
    highlightWord && text.toLowerCase().includes(highlightWord.toLowerCase())
      ? highlightWord
      : undefined;
  if (!target) return text;
  const regex = new RegExp(`(${target})`, "i");
  const parts = text.split(regex);
  return parts.map((part, index) =>
    part.toLowerCase() === target.toLowerCase() ? (
      <span key={index} className="text-[#f48120]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function SchoolPollFramework({
  onTabChange,
  activeTab = "school-polls",
  initialData,
}: SchoolPollFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState(0);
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
          "/api/schools-o-sin-actionframeworksections?filters[id][$eq]=12&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
        const res = await fetchStrapi<any>(endpoint);
        if (isMounted && res?.data && res.data.length > 0) {
          setData(res.data[0]);
        }
      } catch (err) {
        console.error("Failed to load poll framework from Strapi:", err);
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
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center font-montserrat">
        <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin mb-4"></div>
        <p className="text-on-surface-variant font-medium text-sm">
          Loading SchoolsOS Poll Management Framework...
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
    "School Poll Management System for Easy Digital Participation";
  const pageDescription =
    data.Discription?.trim() ||
    "View and respond to school polls with SchoolsOS. Access active polls, select an option, submit your response and check poll submission status easily.";

  // Hero Card Overview
  const heroCard = data.CardOverview?.[0];
  const heroExplaination = heroCard?.Explaination;
  const heroOverviewHeading =
    heroCard?.OverviewHading?.trim() ||
    heroCard?.Heading?.trim() ||
    pageHeading;
  const heroOverviewImage = heroCard?.OverviewImage;

  // Breadcrumb Title (derived from Strapi Heading)
  const breadcrumbTitle = "School Polls";

  // Section 2: Definition & Overview (Additional CardOverviews from Strapi)
  const additionalOverviews = data.CardOverview?.slice(1) || [];

  // Section 3: Key Features (Table format ONLY - Strapi KeyFeaturesTabel)
  let tableHeading = "Key Features of SchoolsOS Polls";
  let tableColumns: any[] = [];
  let tableRows: string[][] = [];

  const rawTable = Array.isArray(data?.KeyFeaturesTabel) && data.KeyFeaturesTabel.length > 0
    ? data.KeyFeaturesTabel[0]
    : null;

  if (rawTable && Array.isArray(rawTable.ColumnName) && rawTable.ColumnName.length > 0) {
    tableHeading = rawTable.KeyFeaturesHeading || rawTable.Heading || tableHeading;
    tableColumns = rawTable.ColumnName;

    const colLists: string[][] = tableColumns.map((col: any) =>
      extractTextList(col.points)
    );
    const maxRows = Math.max(...colLists.map((l: string[]) => l.length), 0);

    for (let r = 0; r < maxRows; r++) {
      const row = colLists.map((l: string[]) => l[r] || "");
      if (row.some((cell) => cell.trim().length > 0)) {
        tableRows.push(row);
      }
    }
  } else {
    tableColumns = [{ Heading: "Feature" }, { Heading: "What It Does" }];
    tableRows = [
      ["Poll List", "Displays existing polls available to the user"],
      ["Poll Search", "Helps users locate a poll from the available records"],
      ["Poll Details", "Opens the selected poll and its response options"],
      ["Option Selection", "Allows the user to choose from the available answers"],
      ["Poll Submission", "Submits the selected response through the platform"],
      ["Submission Status", "Indicates whether the poll has been submitted"],
      ["Submission Date", "Provides a place for submitted poll information"],
      ["Result Status", "The poll list includes a Show Results status field"],
      ["Mobile Poll Access", "Existing polls can also be accessed and submitted through the mobile workflow"],
    ];
  }

  // Section 4: StepsToResult Walkthroughs (Strapi-driven, consistent with /dashboard)
  const strapiStepsGroups =
    Array.isArray(data?.StepsToResult) && data.StepsToResult.length > 0
      ? data.StepsToResult
      : [
        {
          Heading: "How to Use Polls in SchoolsOS",
          Discription: "Follow the streamlined workflow to review available polls, select your preferred response, submit your vote, and track submission status.",
          StepsCard: [
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 1: Open the Poll Section", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "Go to Communications and select Poll. The Poll screen displays the polls currently available to the user." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 2: Review the Available Polls", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "The Poll list provides information that helps users understand the current status of each poll, including Poll Name, Created At, Is Submitted, and Show Results." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 3: Open the Required Poll", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "Select the required poll and use the View action to open its dedicated screen where the question and available choices can be reviewed." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 4: Select an Option", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "Review the available options and choose the response you want to submit. The selected option is visually highlighted before submission." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 5: Submit Your Response", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "After selecting an option, click Submit Vote to submit the response securely through the platform." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 6: Check the Updated Poll Status", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "After submission, return to the Poll section and view the updated poll status confirming your response has been recorded." }] },
              ],
            },
          ],
        },
      ];

  // Section 5: QuestionCard / Architectural Insights (Pure Strapi content)
  const strapiQuestions =
    Array.isArray(data?.QuestionCard) && data.QuestionCard.length > 0
      ? data.QuestionCard
      : [
        {
          Question: "View All Available School Polls in One Place",
          Answer: "The Poll tab gives users a centralized view of the polls available to them. Instead of accessing separate survey tools, users can check active inquiries directly inside SchoolsOS.",
        },
        {
          Question: "Check Whether a Poll Has Been Submitted",
          Answer: "The Poll list helps users distinguish between polls that have and have not yet been submitted, preventing duplicate submissions and ensuring clarity.",
        },
        {
          Question: "Choose and Submit a Poll Option",
          Answer: "Once a poll is opened, users can review its available response options and submit their choice cleanly with instant confirmation.",
        },
        {
          Question: "Polls as Part of School Communication",
          Answer: "Polls sit within the SchoolsOS Communications section alongside Circulars and Messages, creating an organized hub for bidirectional school feedback.",
        },
        {
          Question: "Access and Submit Polls on Mobile",
          Answer: "SchoolsOS also supports polls through its mobile workflow, allowing parents, teachers, and students to respond to campus polls on the go.",
        },
        {
          Question: "Benefits of SchoolsOS Polls",
          Answer: "SchoolsOS Polls provide a simple digital workflow for viewing and responding to school polls, boosting digital participation and gathering timely community input.",
        },
      ];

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
      : [
        { Question: "What is the SchoolsOS Poll feature?", Answer: "The SchoolsOS Poll feature provides a centralized digital workflow to publish, participate in, and track school-wide polls and surveys." },
        { Question: "Where can users find polls in SchoolsOS?", Answer: "Users can find polls under the Communications section by selecting the Poll tab." },
        { Question: "Can users view all available polls?", Answer: "Yes. The Poll section displays all active and completed polls relevant to the user's role." },
        { Question: "How do users respond to a poll?", Answer: "Users open the desired poll, select their preferred option from the list, and click Submit Vote." },
        { Question: "Can users see whether they have already submitted a poll?", Answer: "Yes. The poll list clearly indicates submission status with an Is Submitted status tag." },
        { Question: "Does SchoolsOS show when a poll was submitted?", Answer: "Yes. SchoolsOS records and displays the exact Submitted At timestamp for reference." },
        { Question: "Can users search for a poll?", Answer: "Yes. The search functionality allows users to locate specific polls by keyword quickly." },
        { Question: "Can users view their poll status after submission?", Answer: "Yes. Users can review their submitted answers and current poll progress at any time." },
        { Question: "Are polls available on the SchoolsOS mobile interface?", Answer: "Yes. Polls are fully accessible across both web and mobile workflows." },
        { Question: "Is Poll part of the SchoolsOS Communications module?", Answer: "Yes. Polls work seamlessly alongside Circulars and Messaging within Communications." },
      ];
  const faqTitle = data?.FAQTITLE?.trim() || "Frequently Asked Questions";

  const faqItems = strapiFaqs.map((faq: any) => ({
    question: faq.Question?.replace(/^\d+\.\s*/, "") || "",
    answer: faq.Answer,
  }));

  // Section 7: CTA
  const strapiCTA = data?.CTASection;
  const ctaInfoBlocks = Array.isArray(strapiCTA?.CTAInformation)
    ? strapiCTA.CTAInformation
    : [];
  const ctaTitle =
    ctaInfoBlocks.length > 0
      ? extractPlainText(ctaInfoBlocks[0]).trim()
      : "Make School Poll Participation Simple with SchoolsOS";
  const ctaDescBlocks = ctaInfoBlocks.length > 1 ? ctaInfoBlocks.slice(1) : [];
  const ctaButtonName =
    strapiCTA?.CTAButton?.[0]?.BTNName?.trim() || "Book a SchoolsOS Demo";
  const ctaButtonRoute =
    strapiCTA?.CTAButton?.[0]?.Route?.trim() || "/contact";

  return (
    <div className="w-full font-montserrat">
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
                    "item": "https://schoolforschools.ai/SchoolsOS/poll",
                  },
                ],
              },
              ...(faqItems.length > 0
                ? [
                  {
                    "@type": "FAQPage",
                    "mainEntity": faqItems.map((item: any) => ({
                      "@type": "Question",
                      "name": item.question,
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": extractPlainText(item.answer),
                      },
                    })),
                  },
                ]
                : []),
            ],
          }),
        }}
      />

      <main className="w-full pt-6 bg-background">
        <div className="flex flex-col w-full">

          {/* Section 1: Hero & Overview (Consistent with /dashboard and Profile) */}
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
                  Feature: {breadcrumbTitle}
                </span>
              </nav>

              {/* Hero Header & Value Proposition (Full 12 columns, no specs card) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                <div className="lg:col-span-12 flex flex-col gap-space-md">
                  <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                    {renderHeadingWithOrange(pageHeading, "Easy Digital Participation")}
                  </h1>

                  {pageDescription && (
                    <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                      {pageDescription}
                    </p>
                  )}

                  {heroExplaination && (
                    <div className="font-body-lg text-body-lg text-on-surface-variant max-w-4xl leading-relaxed">
                      {typeof heroExplaination === "string" ? (
                        <p>{heroExplaination}</p>
                      ) : (
                        renderRichText(heroExplaination)
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Overview Image or Dynamic Placeholder (Only Strapi-driven, no arbitrary images) */}
              <div className="w-full mt-space-md flex justify-center">
                <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                  {heroOverviewImage?.url ? (
                    <img
                      src={getStrapiMediaUrl(heroOverviewImage.url)}
                      alt={heroOverviewHeading}
                      className="w-full h-auto object-contain rounded-xl cursor-pointer"
                      onClick={() =>
                        setZoomImage({
                          src: getStrapiMediaUrl(heroOverviewImage.url),
                          title: heroOverviewHeading,
                        })
                      }
                    />
                  ) : (
                    <ImagePlaceholder
                      title={heroOverviewHeading || "School Polls Overview Screenshot"}
                      subtitle="Overview Image Placeholder. Upload in Strapi under CardOverview[0].OverviewImage to display here."
                      aspectRatio="aspect-[16/8]"
                    />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Additional CardOverviews (Definition & Overview) (Consistent with /dashboard) */}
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
                    {renderHeadingWithOrange(card.Heading, "Poll Feature")}
                  </h2>
                  {card.OverviewHading && (
                    <h3 className="font-title-md text-title-md text-primary font-semibold">
                      {card.OverviewHading}
                    </h3>
                  )}
                  {card.Explaination && (
                    <div className="font-body-lg text-body-lg text-on-surface-variant mt-space-xs leading-relaxed">
                      {typeof card.Explaination === "string" ? (
                        <p className="whitespace-pre-line leading-relaxed">{card.Explaination}</p>
                      ) : (
                        renderRichText(card.Explaination)
                      )}
                    </div>
                  )}
                </div>

                {card.OverviewImage?.url && (
                  <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                    <img
                      src={getStrapiMediaUrl(card.OverviewImage.url)}
                      alt={card.OverviewHading || card.Heading}
                      className="w-full h-auto object-contain rounded-xl cursor-pointer"
                      onClick={() =>
                        setZoomImage({
                          src: getStrapiMediaUrl(card.OverviewImage.url),
                          title: card.OverviewHading || card.Heading,
                        })
                      }
                    />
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
                      {group.Heading || "How to Use Polls in SchoolsOS"}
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
                      const rawStepTitle =
                        details.length > 0
                          ? extractPlainText(details[0])
                          : `Step ${idx + 1}`;
                      const stepTitle = rawStepTitle.replace(
                        /^Step\s*\d+\s*:\s*/i,
                        ""
                      );
                      const stepDescBlocks = details.slice(1);
                      const stepMediaList = extractStrapiMediaList(card.Image || card.StepsImage);
                      const hasMultipleMedia = stepMediaList.length > 1;

                      return (
                        <div
                          key={idx}
                          className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container"
                        >
                          <div
                            className={`${hasMultipleMedia ? "lg:col-span-7" : "lg:col-span-8"
                              } flex flex-col gap-space-md ${isEven ? "order-1" : "order-1 lg:order-2"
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
                            ) : stepMediaList.length > 1 ? (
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
                  {deepDiveItems.map((deepDive: any, idx: number) => {
                    const isActive = activeDeepDiveIndex === idx;
                    return (
                      <button
                        key={deepDive.id}
                        onClick={() => setActiveDeepDiveIndex(idx)}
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
                      {deepDiveItems.map((deepDive: any, idx: number) => {
                        const isActive = activeDeepDiveIndex === idx;

                        return (
                          <button
                            key={deepDive.id}
                            onClick={() => setActiveDeepDiveIndex(idx)}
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
                          renderRichText(deepDiveItems[activeDeepDiveIndex]?.description)
                        )}
                      </div>

                      {/* If Strapi has image(s) for this QuestionCard, render single or multiple with consistent sizing & click-to-zoom */}
                      {(() => {
                        const currentMediaList = deepDiveItems[activeDeepDiveIndex]?.mediaList || [];
                        if (currentMediaList.length === 0 && deepDiveItems[activeDeepDiveIndex]?.image) {
                          currentMediaList.push({
                            id: 0,
                            url: deepDiveItems[activeDeepDiveIndex].image,
                            alt: deepDiveItems[activeDeepDiveIndex].title,
                          });
                        }
                        if (currentMediaList.length === 0) return null;

                        if (currentMediaList.length === 1) {
                          const singleImg = currentMediaList[0];
                          const singleUrl = getStrapiMediaUrl(singleImg.url);
                          return (
                            <div className="mt-4 flex flex-col items-center justify-center">
                              <div
                                onClick={() =>
                                  setZoomImage({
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
                              {currentMediaList.map((imgItem: any, imgIdx: number) => {
                                const imgUrl = getStrapiMediaUrl(imgItem.url);
                                return (
                                  <div
                                    key={imgItem.id ?? imgIdx}
                                    onClick={() =>
                                      setZoomImage({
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
                            setActiveDeepDiveIndex((prev) =>
                              prev > 0 ? prev - 1 : deepDiveItems.length - 1
                            )
                          }
                          className="px-3.5 py-1.5 rounded-xl border border-surface-container text-xs font-bold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
                        >
                          Previous
                        </button>
                        <button
                          onClick={() =>
                            setActiveDeepDiveIndex((prev) =>
                              prev < deepDiveItems.length - 1 ? prev + 1 : 0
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

          {/* Section 6: Frequently Asked Questions (Standardized Accordion from Strapi) */}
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
                        key={index}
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
                              {typeof faq.answer === "string" ? (
                                <p>{faq.answer}</p>
                              ) : (
                                renderRichText(faq.answer)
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

          {/* Section 7: CTA Section (100% Strapi-Driven with text-white bold highlight) */}
          {strapiCTA && (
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
                        {renderRichText(ctaDescBlocks, "font-body-lg text-body-lg text-gray-300 leading-relaxed mb-4", "text-white")}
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

      {/* Lightbox / Fullscreen Image Zoom Modal */}
      {zoomImage && (
        <div
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200 cursor-zoom-out"
        >
          <div className="relative max-w-5xl w-full flex flex-col items-center">
            <div className="w-full flex items-center justify-between pb-3 text-white">
              <span className="font-title-sm font-semibold truncate max-w-md">
                {zoomImage.title}
              </span>
              <button
                onClick={() => setZoomImage(null)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Close image zoom"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={zoomImage.src}
              alt={zoomImage.title}
              className="max-h-[82vh] w-auto max-w-full object-contain rounded-xl border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
}
