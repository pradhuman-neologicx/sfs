"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Home,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Sparkles,
  X,
} from "lucide-react";
import { fetchStrapi, getStrapiMediaUrl } from "@/lib/strapi";

interface EventsHolidaysFrameworkProps {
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

export default function EventsHolidaysFramework({
  onTabChange,
  activeTab = "events-holidays",
  initialData,
}: EventsHolidaysFrameworkProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [data, setData] = useState<any>(initialData || null);
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);
  const [activeDeepDiveIndex, setActiveDeepDiveIndex] = useState<number>(0);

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
        const res = await fetchStrapi<any>(endpoint);
        if (isMounted && res?.data && res.data.length > 0) {
          const eventItems = res.data.filter((item: any) =>
            item.Heading?.toLowerCase().includes("event") ||
            item.Heading?.toLowerCase().includes("holiday") ||
            item.CardOverview?.some((c: any) =>
              c.Heading?.toLowerCase().includes("event") ||
              c.Heading?.toLowerCase().includes("holiday")
            )
          );
          if (eventItems[0]) {
            setData(eventItems[0]);
            return;
          }
        }
      } catch (err) {
        console.error("Failed to load events & holidays framework from Strapi:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [initialData]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // =========================================================================
  // DATA EXTRACTION (100% STRAPI FIRST, EXACT SAME PATTERN AS /DASHBOARD)
  // =========================================================================

  const pageHeading =
    data?.Heading?.trim() ||
    data?.CardOverview?.[0]?.Heading?.trim() ||
    "School Events & Holiday Calendar for Better Schedule Visibility";

  // Section 1: Hero Card Overview
  const heroCard = data?.CardOverview?.[0];
  const heroOverviewHeading =
    heroCard?.OverviewHading?.trim() ||
    heroCard?.Heading?.trim() ||
    pageHeading;
  const heroOverviewImage = heroCard?.OverviewImage;
  const heroExplaination =
    heroCard?.Explaination ||
    data?.Discription ||
    "View school events and holidays with SchoolsOS. Check monthly calendars, upcoming events, holiday dates and event details from web and mobile.";

  // Section 2: Additional CardOverview items (Definition & Overview)
  const additionalOverviews =
    Array.isArray(data?.CardOverview) && data.CardOverview.length > 1
      ? data.CardOverview.slice(1)
      : [
          {
            Heading: "What is the SchoolsOS Events & Holidays Calendar?",
            Explaination:
              "SchoolsOS Events & Holidays is a digital school calendar feature that allows users to view important school events and holidays according to month and date.\n\nThe web interface presents events in a monthly calendar format, while the mobile interface provides a calendar together with an Events List & Holidays section.\n\nThe SchoolsOS documentation confirms that users can view the Events & Calendars module and access upcoming events for each month.",
          },
        ];

  // Section 3: Key Features Table
  const strapiTable = data?.KeyFeaturesTabel?.[0];
  const tableHeading =
    strapiTable?.KeyFeaturesHeading?.trim() ||
    "Key Features of SchoolsOS Events & Holidays";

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
  } else {
    // Standard high-quality features from PDF specification
    tableColumns = [{ Heading: "Feature" }, { Heading: "What It Does" }];
    tableRows = [
      ["Monthly Calendar View", "Displays school events within a month-based calendar"],
      ["Events & Holidays", "Provides visibility into scheduled events and holidays"],
      ["Month Navigation", "Allows users to move between previous and next months"],
      ["Event Labels", "Displays events directly against relevant calendar dates"],
      ["Colour-Coded Events", "Uses colour-coded labels to distinguish calendar events"],
      ["Today Highlight", "Highlights the current date on the calendar"],
      ["Upcoming Events", "Allows users to view upcoming school events"],
      ["Mobile Calendar", "Provides event calendar access through mobile"],
      ["Events List & Holidays", "Displays event and holiday information beneath the mobile calendar"],
    ];
  }

  // Section 4: StepsToResult Walkthroughs (Strapi-driven, consistent with /dashboard)
  const strapiStepsGroups =
    Array.isArray(data?.StepsToResult) && data.StepsToResult.length > 0
      ? data.StepsToResult
      : [
          {
            Heading: "How to View Events & Holidays in SchoolsOS",
            Discription: "Follow the monthly calendar and mobile event viewing workflow.",
            StepsCard: [
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 1: Open Events & Calendars", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Go to Events & Calendars from the SchoolsOS navigation menu. The Events Calendar opens in a monthly calendar format." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 2: View the Current Month", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "The calendar displays the dates for the selected month. Any available school event or holiday is shown against its corresponding date." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 3: Identify Events and Holidays", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Events appear as labels or chips on their scheduled calendar dates with colour-coded event labels." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 4: Move to the Previous or Next Month", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Use the Previous and Next buttons to navigate through different months without leaving the Events & Calendars module." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 5: Check the Current Date", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "The calendar identifies the current date with a visual Today Highlight to make current schedule tracking effortless." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 6: View Events & Holidays on Mobile", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Users can open the Events area and view a monthly calendar from their mobile device with navigation controls." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 7: View Events from Recent Updates", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Within the mobile interface, Events can also be accessed directly from the Recent Updates area." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 8: View the Events List & Holidays", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Along with the calendar view, SchoolsOS displays an Events List & Holidays section with detailed scheduled items." }] },
                ],
              },
            ],
          },
        ];

  // Section 5: QuestionCard / Architectural Insights (Pure Strapi or PDF content)
  const strapiQuestions =
    Array.isArray(data?.QuestionCard) && data.QuestionCard.length > 0
      ? data.QuestionCard
      : [
          {
            Question: "View Upcoming School Events Month by Month",
            Answer: "The Events & Calendars module is organized around monthly scheduling. Users can open a month, review the events scheduled within it, and then move forward or backward to check another month. The SchoolsOS mobile documentation specifically states that users can view upcoming events in the calendar for each month.",
          },
          {
            Question: "Keep Holidays Visible Alongside School Events",
            Answer: "School holidays are important dates that affect classes, activities, and everyday school schedules. SchoolsOS keeps holiday information connected with the wider school calendar. The Dashboard documentation also identifies Upcoming Events as a school events and holiday calendar, reinforcing the connection between event scheduling and holiday visibility within SchoolsOS.",
          },
          {
            Question: "Use Colour-Coded Calendar Events",
            Answer: "SchoolsOS uses event chips or labels to make scheduled items visible directly on calendar dates. These event labels are colour-coded, helping users visually identify scheduled items as they review the month. This gives the calendar more context than a date-only view.",
          },
          {
            Question: "Access Events Across Web and Mobile",
            Answer: "SchoolsOS provides Events & Calendars through both the web interface and mobile workflow. On the web, users can view the full monthly Events Calendar and navigate between months. On mobile, users can access the calendar together with an Events List & Holidays area and review upcoming dates while away from a desktop.",
          },
          {
            Question: "Benefits of SchoolsOS Events & Holidays",
            Answer: "SchoolsOS Events & Holidays gives users one structured place to check important school dates. Teachers and other authorized users can view events month by month, identify holidays, move between different months, see event labels against specific dates, and access upcoming events through mobile.",
          },
        ];

  const deepDiveItems = strapiQuestions.map((qc: any, qIdx: number) => ({
    id: `qcard-${qIdx}`,
    step: (qIdx + 1).toString().padStart(2, "0"),
    title: qc.Question || `Focus Area ${(qIdx + 1).toString().padStart(2, "0")}`,
    description: qc.Answer,
    image: qc.Image?.url ? getStrapiMediaUrl(qc.Image.url) : null,
  }));

  // Section 6: Frequently Asked Questions
  const strapiFaqs =
    Array.isArray(data?.FrequentlyAskedQuestion) && data.FrequentlyAskedQuestion.length > 0
      ? data.FrequentlyAskedQuestion
      : [
          { Question: "What are SchoolsOS Events & Holidays?", Answer: "SchoolsOS Events & Holidays is a calendar feature that allows users to view school events, upcoming activities, and holidays according to month and date." },
          { Question: "Can users view school events in a monthly calendar?", Answer: "Yes. SchoolsOS provides a monthly calendar showing school events." },
          { Question: "Can users view school holidays?", Answer: "Yes. SchoolsOS supports viewing events and holidays within the calendar workflow, and the mobile interface includes an Events List & Holidays section." },
          { Question: "Can users move between different months?", Answer: "Yes. The Events Calendar includes Previous and Next controls that allow users to change the displayed month." },
          { Question: "How are events displayed on the calendar?", Answer: "Events are displayed as labels or event chips on their corresponding calendar dates." },
          { Question: "Are calendar events colour-coded?", Answer: "Yes. The SchoolsOS documentation describes event chips as colour-coded event labels on calendar dates." },
          { Question: "Does SchoolsOS highlight the current date?", Answer: "Yes. The Events Calendar includes a Today Highlight to make the current date easier to identify." },
          { Question: "Can users see upcoming events?", Answer: "Yes. SchoolsOS allows users to view upcoming events in the calendar for each month." },
          { Question: "Can Events & Holidays be viewed on mobile?", Answer: "Yes. SchoolsOS includes a mobile Events workflow where users can view the monthly calendar and upcoming event information." },
          { Question: "Does SchoolsOS provide an events and holidays list?", Answer: "Yes. The mobile workflow includes an Events List & Holidays section, and the SchoolsOS training material confirms that users can view the list of events and holidays." },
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
      : "Stay Updated with School Events & Holidays in SchoolsOS";
  const ctaDescBlocks = ctaInfoBlocks.length > 1 ? ctaInfoBlocks.slice(1) : [];
  const ctaButtonName =
    strapiCTA?.CTAButton?.[0]?.BTNName?.trim() || "Book a SchoolsOS Demo";
  const ctaButtonRoute =
    strapiCTA?.CTAButton?.[0]?.Route?.trim() || "/contact";

  return (
    <div className="w-full font-montserrat">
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
                  Feature: Events & Holidays
                </span>
              </nav>

              {/* Hero Header & Value Proposition */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                <div className="lg:col-span-12 flex flex-col gap-space-md">
                  <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                    {renderHeadingWithOrange(pageHeading, "Schedule Visibility")}
                  </h1>

                  {heroExplaination && (
                    <div className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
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
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  ) : (
                    <ImagePlaceholder
                      title={heroOverviewHeading || "Events & Holidays Overview Screenshot"}
                      subtitle="Overview Image Placeholder. Upload in Strapi under CardOverview[1].OverviewImage to display here."
                      aspectRatio="aspect-[16/8]"
                    />
                  )}
                </div>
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
                    {renderHeadingWithOrange(card.Heading, "Events & Holidays")}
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
                      className="w-full h-auto object-contain rounded-xl"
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
                      {group.Heading || "How to View Events & Holidays in SchoolsOS"}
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

                      return (
                        <div
                          key={idx}
                          className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container"
                        >
                          <div
                            className={`lg:col-span-8 flex flex-col gap-space-md ${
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

                          {/* Step Media Container: Image if present in Strapi, else Clean Placeholder */}
                          <div
                            className={`lg:col-span-4 bg-surface-container-low p-space-md rounded-xl flex items-center justify-center ${
                              isEven ? "order-2" : "order-2 lg:order-1"
                            }`}
                          >
                            {card.Image?.url ? (
                              <img
                                src={getStrapiMediaUrl(card.Image.url)}
                                alt={stepTitle}
                                className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container cursor-pointer"
                                onClick={() =>
                                  setZoomImage({
                                    src: getStrapiMediaUrl(card.Image.url),
                                    title: stepTitle,
                                  })
                                }
                              />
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
                        className={`px-4 py-2.5 rounded-full text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                          isActive
                            ? "bg-[#f48120] text-white shadow-md ring-2 ring-[#f48120]/30"
                            : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface border border-surface-container hover:bg-surface-container-low"
                        }`}
                      >
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                            isActive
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
                            className={`w-full text-left p-3.5 rounded-2xl transition-all duration-300 flex items-start gap-4 cursor-pointer group ${
                              isActive
                                ? "bg-surface-container-lowest shadow-sm ring-1 ring-[#f48120]/25 pl-4"
                                : "hover:bg-surface-container-lowest/70 pl-3 opacity-80 hover:opacity-100"
                            }`}
                          >
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-all duration-300 ${
                                isActive
                                  ? "bg-[#f48120] text-white shadow-sm ring-4 ring-[#f48120]/15 scale-105"
                                  : "bg-surface-container text-on-surface-variant group-hover:bg-primary-fixed/40 group-hover:text-primary"
                              }`}
                            >
                              {deepDive.step}
                            </div>

                            <div className="flex flex-col gap-0.5 min-w-0">
                              <h4
                                className={`text-sm font-bold truncate leading-snug transition-colors ${
                                  isActive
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

                      {/* If Strapi has an image for this QuestionCard, render it */}
                      {deepDiveItems[activeDeepDiveIndex]?.image && (
                        <div className="mt-4 rounded-xl overflow-hidden border border-surface-container">
                          <img
                            src={deepDiveItems[activeDeepDiveIndex].image}
                            alt={deepDiveItems[activeDeepDiveIndex].title}
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      )}
                    </div>

                    {/* Bottom Footer Ribbon with Step Switcher */}
                    <div className="mt-8 pt-5 border-t border-surface-container flex flex-wrap items-center justify-between gap-4 relative z-10">
                      <span className="text-xs font-medium text-on-surface-variant">
                        Showing workflow {activeDeepDiveIndex + 1} of {deepDiveItems.length}
                      </span>

                      <button
                        onClick={() =>
                          setActiveDeepDiveIndex((prev) => (prev + 1) % deepDiveItems.length)
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container text-on-surface hover:bg-[#f48120] hover:text-white transition-all text-xs font-bold cursor-pointer ml-auto"
                      >
                        <span>Next Workflow</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Section 6: Frequently Asked Questions (Consistent with /dashboard and Profile) */}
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
                        className={`rounded-2xl transition-all duration-300 overflow-hidden border ${
                          isOpen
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

          {/* Section 7: CTA Banner (Consistent with /dashboard and Profile) */}
          <section className="w-full py-margin-lg bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-margin">
              <div className="relative rounded-2xl bg-gray-900 text-white p-space-lg lg:p-margin-md overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-3xl flex flex-col gap-space-md">
                  <h2 className="font-headline-lg text-headline-lg font-extrabold tracking-tight leading-tight text-white">
                    {ctaTitle}
                  </h2>
                  <div className="font-body-lg text-body-lg text-gray-300 leading-relaxed">
                    {ctaDescBlocks.length > 0 ? (
                      renderRichText(
                        ctaDescBlocks,
                        "text-gray-300 leading-relaxed mb-2 last:mb-0",
                        "text-white"
                      )
                    ) : (
                      <p>
                        Keep important school dates visible through one organized digital calendar. With SchoolsOS Events & Holidays, users can view monthly calendars, check upcoming events and holidays, navigate across months, and access school schedule information through both web and mobile.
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

      {/* Lightbox Zoom Modal (Click-to-zoom for step or detail images) */}
      {zoomImage && (
        <div
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[90vh] bg-surface-container-lowest rounded-2xl p-4 shadow-2xl flex flex-col gap-3 cursor-default"
          >
            <div className="flex items-center justify-between border-b border-surface-container pb-2">
              <span className="font-title-sm text-sm font-bold text-on-surface truncate pr-4">
                {zoomImage.title}
              </span>
              <button
                onClick={() => setZoomImage(null)}
                className="p-1 rounded-lg hover:bg-surface-container text-on-surface-variant transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto max-h-[75vh] flex items-center justify-center">
              <img
                src={zoomImage.src}
                alt={zoomImage.title}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
