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
  ZoomIn,
} from "lucide-react";
import { fetchStrapi, getStrapiMediaUrl, extractStrapiMediaList } from "@/lib/strapi";

interface DigitalReportCardsFrameworkProps {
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
          className={`pl-5 mb-3 space-y-1.5 ${block.format === "ordered" ? "list-decimal" : "list-disc"
            }`}
        >
          {block.children?.map((item: any, iIdx: number) => (
            <li key={iIdx} className="leading-relaxed">
              {item.children?.map((child: any, cIdx: number) => (
                <span
                  key={cIdx}
                  className={`${child.bold ? "font-bold text-on-surface" : ""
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

export default function DigitalReportCardsFramework({
  onTabChange,
  activeTab = "digital-report-cards",
  initialData,
}: DigitalReportCardsFrameworkProps) {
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
          "/api/schools-o-sin-actionframeworksections?filters[id][$eq]=19&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
        const res = await fetchStrapi<any>(endpoint);
        if (isMounted && res?.data && res.data.length > 0) {
          setData(res.data[0]);
          return;
        }

        // Secondary fallback search if filtered endpoint returns empty
        const fallbackEndpoint =
          "/api/schools-o-sin-actionframeworksections?populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
        const fallbackRes = await fetchStrapi<any>(fallbackEndpoint);
        if (isMounted && fallbackRes?.data && fallbackRes.data.length > 0) {
          const reportItems = fallbackRes.data.filter((item: any) =>
            item.Heading?.toLowerCase().includes("report") ||
            item.Heading?.toLowerCase().includes("report card") ||
            item.CardOverview?.some((c: any) =>
              c.Heading?.toLowerCase().includes("report")
            )
          );
          const withTable = reportItems.find(
            (item: any) =>
              Array.isArray(item.KeyFeaturesTabel) && item.KeyFeaturesTabel.length > 0
          );
          if (withTable || reportItems[0]) {
            setData(withTable || reportItems[0]);
            return;
          }
        }
      } catch (err) {
        console.error("Failed to load digital report cards framework from Strapi:", err);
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
    "Digital Report Cards for Smarter Student Result Management";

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
    "Create and manage digital student report cards with SchoolsOS. Select class, section, term and template, generate report cards and access them online.";

  // Section 2: Additional CardOverview items (Definition & Overview)
  const additionalOverviews =
    Array.isArray(data?.CardOverview) && data.CardOverview.length > 1
      ? data.CardOverview.slice(1)
      : [
        {
          Heading: "What Are SchoolsOS Digital Report Cards?",
          Explaination:
            "SchoolsOS Digital Report Cards is an Examination Management feature that helps schools prepare and manage student report cards in digital form.\n\nAuthorized school users can create report cards according to class, section, examination term, report card template, and relevant dates. The workflow also allows a report card to be created for an individual student when required.\n\nGenerated report cards become accessible as digital report card records within the Student Report Card list, complete with examination term, status, and published details.",
        },
      ];

  // Section 3: Key Features Table
  const strapiTable = data?.KeyFeaturesTabel?.[0];
  const tableHeading =
    strapiTable?.KeyFeaturesHeading?.trim() ||
    "Key Features of SchoolsOS Digital Report Cards";

  let tableColumns: any[] = [];
  let tableRows: string[][] = [];

  if (strapiTable?.ColumnName && strapiTable.ColumnName.length > 0) {
    tableColumns = strapiTable.ColumnName;
    const colLists = tableColumns.map((col: any) => extractTextList(col.points));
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
      ["Digital Report Card List", "Displays existing student report cards"],
      ["Generate Report Card", "Allows users to create a new examination report card"],
      ["Class Selection", "Generates report cards for the required class"],
      ["Section Selection", "Narrows report card generation to a specific section"],
      ["Term Selection", "Associates the report card with the selected examination term"],
      ["Report Card Templates", "Allows the required report card template to be selected"],
      ["Previous Term Selection", "Provides previous-term selection when required"],
      ["Term-Wise Date", "Allows a relevant date to be selected"],
      ["Specific Student Selection", "Allows a report card to be generated for a selected student"],
      ["Report Card Files", "Existing report cards are displayed as digital files in the report card list"],
      ["Report Card Status", "The list interface displays report card status information"],
      ["Published Information", "The interface provides a Published On field for generated report cards"],
    ];
  }

  // Section 4: StepsToResult Walkthroughs (Strapi-driven, consistent with /dashboard)
  const strapiStepsGroups =
    Array.isArray(data?.StepsToResult) && data.StepsToResult.length > 0
      ? data.StepsToResult
      : [
        {
          Heading: "How to Create a Digital Report Card in SchoolsOS",
          Discription: "Follow the standardized 10-step workflow to select examination terms, filter classes and sections, apply templates, and generate student report cards.",
          StepsCard: [
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 1: Open Student Report Card", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "Go to Examination Management and select Student Report Card. The Report Card screen displays the existing student report cards available within the system. SchoolsOS documentation confirms that the list of Student Report Cards is visible from this section. The report card interface can display information such as the student, examination term, digital report card file, status, and published information." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 2: Click Generate", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "To create a new digital report card, click Generate. The Examination Report Card creation screen opens with the fields required to prepare the report card. Generating a new report card is specifically included in the SchoolsOS Examination Report Card workflow." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 3: Select the Class", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "Choose the class for which the report card needs to be generated. Class selection is one of the documented steps when creating a new report card." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 4: Select the Section", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "After selecting the class, choose the required section. SchoolsOS requires the relevant class and section to be selected before completing the rest of the report card information." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 5: Select the Examination Term", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "Choose the examination term for which the report card should be generated. The Report Card workflow includes a dedicated Term field so the report card can be associated with the required assessment period." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 6: Select the Report Card Template", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "Choose the required Report Card Template. SchoolsOS allows the template to be selected according to the report card being generated. The training material specifically identifies Report Card Template selection as part of the report card creation process." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 7: Select the Previous Term", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "Where applicable, select the relevant Previous Term. This information appears within the Term-wise Dates section of the report card creation screen. Previous Term selection is explicitly included in the documented report card workflow." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 8: Select the Date", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "Use the date field to choose the required date for the report card. The SchoolsOS documentation identifies date selection as another step in report card creation." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 9: Generate a Report Card for a Specific Student", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "SchoolsOS also provides the option to create a report card for a particular student. Enable 'Would you like to generate a report card for a specific student?' A Select Student field then becomes available. Choose the required student from the list." }] },
              ],
            },
            {
              StepsDetail: [
                { type: "paragraph", children: [{ type: "text", text: "Step 10: Save the Report Card", bold: true }] },
                { type: "paragraph", children: [{ type: "text", text: "After completing the required information, click Save. The generated report card can then become part of the Student Report Card records available through the Examination Management section." }] },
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
          Question: "View Existing Student Report Cards",
          Answer: "SchoolsOS keeps generated Student Report Cards in an organized digital list. The report card screen allows users to review report cards associated with different students and examination terms. The documentation confirms that existing report cards are visible from the Student Report Card section. The interface shown in SchoolsOS also presents the generated report card as a digital file alongside report card status and publication information.",
        },
        {
          Question: "Access Report Cards by Student and Term",
          Answer: "A student may have different report cards for different examination periods. SchoolsOS organizes the report card list so student and term information can be viewed together. This helps users distinguish between report cards created for different examination terms instead of treating all student reports as a single record.",
        },
        {
          Question: "Generate Class and Section-Wise Report Cards",
          Answer: "Report card creation begins with class and section selection. SchoolsOS allows the appropriate class and section to be selected before the term and report card template are chosen. This creates a structured workflow for preparing report cards for the correct student group.",
        },
        {
          Question: "Use Different Report Card Templates",
          Answer: "Different academic levels or examination periods may require different report card formats. The SchoolsOS workflow provides a Report Card Template field where the required template can be selected before the report card is generated.",
        },
        {
          Question: "Generate Individual Student Report Cards",
          Answer: "SchoolsOS is not limited to creating report cards only at class or section level. The report card creation interface also includes an option to select a specific student. When this option is enabled, the user can choose the desired student from the available list. This allows report card creation to be narrowed to an individual student when required.",
        },
        {
          Question: "Manage Term-Wise Report Card Information",
          Answer: "SchoolsOS supports term-specific report card generation. Users select the examination term and can also work with previous-term and date information as part of the report card setup. This keeps the report card connected with the relevant examination period.",
        },
        {
          Question: "Access Digital Report Card Files",
          Answer: "The Student Report Card list displays generated report cards as digital files. From the interface shown in SchoolsOS, each record can include the student's information, examination term, report card file, status, and publication date. A download control is also displayed alongside report card files, making the generated document available from the report card list.",
        },
        {
          Question: "Benefits of SchoolsOS Digital Report Cards",
          Answer: "SchoolsOS Digital Report Cards brings report card generation and access into the digital school environment. Schools can generate report cards by class, section, or individual student, apply the required template, and keep term-wise records in an organized list where digital files can be downloaded and reviewed.",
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
        { Question: "What are SchoolsOS Digital Report Cards?", Answer: "SchoolsOS Digital Report Cards is an Examination Management feature that allows authorized users to generate new student report cards and access existing report card records digitally." },
        { Question: "Can schools generate new student report cards in SchoolsOS?", Answer: "Yes. SchoolsOS includes an Examination Report Card feature that allows users to generate a new report card." },
        { Question: "Can report cards be created class-wise?", Answer: "Yes. Users select the required class while creating the Examination Report Card." },
        { Question: "Can digital report cards be generated section-wise?", Answer: "Yes. Section selection is part of the SchoolsOS report card generation workflow." },
        { Question: "Can users select an examination term?", Answer: "Yes. SchoolsOS includes a Term field that allows the appropriate examination term to be selected before report card generation." },
        { Question: "Can schools choose a report card template?", Answer: "Yes. Users can select the required Report Card Template while creating the report card." },
        { Question: "Can a previous term be selected for the report card?", Answer: "Yes. The report card creation workflow includes a Previous Term option within the term-wise information section." },
        { Question: "Can a report card be created for one specific student?", Answer: "Yes. SchoolsOS provides an option to select a specific student when generating an examination report card." },
        { Question: "Can existing student report cards be viewed later?", Answer: "Yes. The Student Report Card section displays a list of existing report cards." },
        { Question: "Are report cards available as digital files?", Answer: "The SchoolsOS interface shows generated student report cards as digital report card files within the Student Report Card list, together with term and status information." },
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
      : "Modernize School Report Cards with SchoolsOS";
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
                  Feature: Digital Report Cards
                </span>
              </nav>

              {/* Hero Header & Value Proposition */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                <div className="lg:col-span-12 flex flex-col gap-space-md">
                  <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface font-extrabold leading-tight">
                    {renderHeadingWithOrange(pageHeading, "Student Result Management")}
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
                      title={heroOverviewHeading || "Digital Report Cards Overview Screenshot"}
                      subtitle="Overview Image Placeholder. Upload in Strapi under CardOverview[1].OverviewImage to display here."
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
                    {renderHeadingWithOrange(card.Heading, "Digital Report Cards")}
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
                      {group.Heading || "How to Create a Digital Report Card in SchoolsOS"}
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
                        Generate, publish, and distribute digital student report cards effortlessly with SchoolsOS. Experience template-driven reporting, student-wise flexibility, and centralized examination management.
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
