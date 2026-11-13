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

interface CircularMessageFrameworkProps {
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
                    child.bold ? `font-bold ${boldClassName || "text-on-surface"}` : ""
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

// Helper: Parse FeatureCard component from Strapi KeyFeatureCard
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

export default function CircularMessageFramework({
  onTabChange,
  activeTab = "circular-messages",
  initialData,
}: CircularMessageFrameworkProps) {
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
        // Query framework sections containing Circular
        const endpoint =
          "/api/schools-o-sin-actionframeworksections?filters[Heading][$containsi]=Circular&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
        const res = await fetchStrapi<any>(endpoint);
        if (isMounted && res?.data && res.data.length > 0) {
          const items = res.data;
          // Prioritize the entry that has images uploaded (ID 71)
          const itemWithImages =
            items.find(
              (item: any) =>
                item.CardOverview?.some(
                  (c: any) =>
                    c.OverviewImage?.url ||
                    (Array.isArray(c.OverviewImage) && c.OverviewImage.length > 0)
                ) ||
                item.StepsToResult?.some((s: any) =>
                  s.StepsCard?.some((sc: any) =>
                    Array.isArray(sc.Image)
                      ? sc.Image.length > 0
                      : Boolean(sc.Image?.url || sc.StepsImage)
                  )
                )
            ) ||
            items.find((item: any) => item.id === 71) ||
            items.sort(
              (a: any, b: any) =>
                new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
            )[0];

          const otherItem = items.find((i: any) => i.id !== itemWithImages.id);

          const merged = {
            ...otherItem,
            ...itemWithImages,
            CardOverview:
              itemWithImages.CardOverview?.length > 0
                ? itemWithImages.CardOverview
                : otherItem?.CardOverview,
            StepsToResult:
              itemWithImages.StepsToResult?.length > 0
                ? itemWithImages.StepsToResult
                : otherItem?.StepsToResult,
            KeyFeatureCard:
              itemWithImages.KeyFeatureCard?.length > 0
                ? itemWithImages.KeyFeatureCard
                : otherItem?.KeyFeatureCard,
            KeyFeaturesTabel:
              itemWithImages.KeyFeaturesTabel?.length > 0
                ? itemWithImages.KeyFeaturesTabel
                : otherItem?.KeyFeaturesTabel,
            QuestionCard:
              Array.isArray(itemWithImages.QuestionCard) &&
              itemWithImages.QuestionCard.length > 0
                ? itemWithImages.QuestionCard
                : otherItem?.QuestionCard || [],
            FrequentlyAskedQuestion:
              Array.isArray(itemWithImages.FrequentlyAskedQuestion) &&
              itemWithImages.FrequentlyAskedQuestion.length > 0
                ? itemWithImages.FrequentlyAskedQuestion
                : otherItem?.FrequentlyAskedQuestion || [],
            CTASection: itemWithImages.CTASection || otherItem?.CTASection,
          };

          setData(merged);
          return;
        }

        // Secondary fallback search directly by ID 71
        const fallbackEndpoint =
          "/api/schools-o-sin-actionframeworksections?filters[id][$eq]=71&populate[CardOverview][populate]=*&populate[KeyFeaturesTabel][populate]=*&populate[KeyFeatureCard][populate][FeatureCards][populate]=*&populate[StepsToResult][populate][StepsCard][populate]=*&populate[QuestionCard][populate]=*&populate[FrequentlyAskedQuestion][populate]=*&populate[CTASection][populate]=*";
        const fallbackRes = await fetchStrapi<any>(fallbackEndpoint);
        if (isMounted && fallbackRes?.data && fallbackRes.data.length > 0) {
          setData(fallbackRes.data[0]);
          return;
        }
      } catch (err) {
        console.error("Failed to load circular messages from Strapi:", err);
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
  // DATA EXTRACTION (100% STRAPI FIRST WITH COMPLETE BACKUP FALLBACKS)
  // =========================================================================

  // 1. Top Level & Hero (from Strapi)
  const pageHeading =
    data?.Heading?.trim() ||
    data?.CardOverview?.[0]?.Heading?.trim() ||
    "School Circular & Messaging System for Better Communication";
  const pageDescription =
    data?.Discription?.trim() ||
    "Manage school circulars and messages with SchoolsOS. View circulars, attachments, inbox and sent messages, reply to users, and create messages easily.";

  // Hero Card Overview
  const heroCard = data?.CardOverview?.[0];
  const heroExplaination =
    heroCard?.Explaination || [
      {
        type: "paragraph",
        children: [
          {
            type: "text",
            text: "Clear communication is essential for keeping teachers, students, staff, and school teams informed.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            type: "text",
            text: "SchoolsOS Circular & Messages ",
            bold: true,
          },
          {
            type: "text",
            text: "brings important school communication into one organized module where authorized users can view published circulars, open circular details and attachments, receive messages, reply to messages, create new messages, and review sent communication.",
          },
        ],
      },
      {
        type: "paragraph",
        children: [
          {
            type: "text",
            text: "The SchoolsOS Communications module includes dedicated areas for ",
          },
          {
            type: "text",
            text: "Circulars, Messages, and Polls",
            bold: true,
          },
          {
            type: "text",
            text: ", helping users access different types of school communication from one place.",
          },
        ],
      },
    ];
  const heroOverviewHeading =
    heroCard?.OverviewHading?.trim() ||
    heroCard?.Heading?.trim() ||
    pageHeading;

  // Extract Hero Overview Media safely
  const heroOverviewMediaList = extractStrapiMediaList(heroCard?.OverviewImage);
  const heroOverviewUrl =
    heroOverviewMediaList.length > 0
      ? getStrapiMediaUrl(heroOverviewMediaList[0].url)
      : heroCard?.OverviewImage?.url
      ? getStrapiMediaUrl(heroCard.OverviewImage.url)
      : null;

  // Breadcrumb Title (derived from Strapi Heading)
  const breadcrumbTitle =
    data?.Heading
      ?.replace(/^School\s+/i, "")
      ?.replace(/\s+System(\s+for.*)?$/i, "")
      ?.trim() || "Circular & Messages";

  // Section 2: Module Overview (All Additional CardOverviews from Strapi)
  const additionalOverviews =
    Array.isArray(data?.CardOverview) && data.CardOverview.length > 1
      ? data.CardOverview.slice(1)
      : [
          {
            Heading: "What is the SchoolsOS Circular & Messages System?",
            Explaination: [
              {
                type: "paragraph",
                children: [
                  {
                    type: "text",
                    text: "SchoolsOS Circular & Messages is a school communication feature designed to help users access official circulars and exchange messages through the school platform.",
                  },
                ],
              },
              {
                type: "paragraph",
                children: [
                  {
                    type: "text",
                    text: "Circulars can be viewed from a published list, while the Messages section provides separate Inbox and Sent areas for managing received and outgoing communication.",
                  },
                ],
              },
              {
                type: "paragraph",
                children: [
                  {
                    type: "text",
                    text: "Teachers can also create messages for staff or students and control whether recipients are allowed to reply.",
                  },
                ],
              },
              {
                type: "paragraph",
                children: [
                  {
                    type: "text",
                    text: "This creates a structured communication workflow inside SchoolsOS rather than relying on separate channels for everyday school communication.",
                  },
                ],
              },
            ],
          },
        ];

  // Section 3: Key Features (Table format - Strapi KeyFeaturesTabel OR KeyFeatureCard parsed)
  const strapiTable = data?.KeyFeaturesTabel?.[0];
  const keyFeatureSections = data?.KeyFeatureCard || [];
  const kfc = keyFeatureSections[0];

  const tableHeading =
    strapiTable?.KeyFeaturesHeading?.trim() ||
    kfc?.Heading?.trim() ||
    "Key Features of Circular & Messages";

  let tableColumns: string[] = [];
  let tableRows: { title: string; descBlocks: any[]; rawText: string }[] = [];

  if (strapiTable?.ColumnName && strapiTable.ColumnName.length > 0) {
    tableColumns = strapiTable.ColumnName.map((col: any) => col.Heading || "Feature");
    const colLists = strapiTable.ColumnName.map((col: any) => extractTextList(col.points));
    const maxRows = Math.max(...colLists.map((l: string[]) => l.length), 0);
    for (let r = 0; r < maxRows; r++) {
      const firstCol = colLists[0]?.[r] || `Feature ${r + 1}`;
      const otherColsText = colLists
        .slice(1)
        .map((l: string[]) => l[r] || "")
        .join(" — ");
      tableRows.push({
        title: firstCol,
        descBlocks: [],
        rawText: otherColsText || firstCol,
      });
    }
  } else if (kfc?.FeatureCards && kfc.FeatureCards.length > 0) {
    tableColumns = ["Feature / Capability", "Description & Functionality"];
    tableRows = kfc.FeatureCards.map((card: any, cIdx: number) => {
      const { title, descBlocks } = parseFeatureCard(card, cIdx);
      return {
        title,
        descBlocks,
        rawText: extractPlainText(descBlocks).trim(),
      };
    });
  } else {
    tableColumns = ["Feature / Capability", "Description & Functionality"];
    tableRows = [
      {
        title: "Published Circular List",
        descBlocks: [],
        rawText:
          "SchoolsOS displays published circulars in an organized list with circular name, type, number, date, and recipient type before opening the circular for more details.",
      },
      {
        title: "View Circular Details",
        descBlocks: [],
        rawText:
          "Users can open a circular to review its complete details along with any associated attachments.",
      },
      {
        title: "Message Inbox",
        descBlocks: [],
        rawText:
          "Received messages are organized inside the Inbox for teachers to review and manage incoming communications.",
      },
      {
        title: "Reply to Messages",
        descBlocks: [],
        rawText:
          "SchoolsOS allows teachers to reply to student messages with optional attachments directly from the message view.",
      },
      {
        title: "Create New Messages",
        descBlocks: [],
        rawText:
          "Class teachers can create new messages and send them to either staff or students, with an option to enable or disable replies.",
      },
      {
        title: "Sent Messages",
        descBlocks: [],
        rawText:
          "The Sent tab provides direct access to messages already sent by the teacher with complete delivery audit trail.",
      },
    ];
  }

  // Section 4: Practical Walkthrough & Workflow Sections (StepsToResult from Strapi)
  const strapiStepsGroups =
    Array.isArray(data?.StepsToResult) && data.StepsToResult.length > 0
      ? data.StepsToResult
      : [
          {
            Heading: "How to Use Circulars in SchoolsOS",
            StepsCard: [
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 1: Open the Circulars Section", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Open Communications from the SchoolsOS navigation menu and select Circulars. The Circulars screen displays a list of published circulars and their dates, with a View option for opening individual circulars." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 2: Find the Required Circular", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Users can review the list of circulars and identify the circular they want to read. The interface displays details such as circular type, title, and date to help identify relevant communication before opening." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 3: Open the Circular", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Use the available View action to open the selected circular. The Circular Details screen provides the full content associated with that circular." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 4: View Circular Attachments", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "If an attachment has been included with the circular, it appears inside the circular details screen. Users can access the associated file directly from the circular view." }] },
                ],
              },
            ],
          },
          {
            Heading: "How to Use Messages in SchoolsOS",
            StepsCard: [
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 1: Open Messages", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Go to Communications and select Message. The Messages area contains separate sections for Inbox and Sent communication." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 2: View Received Messages in the Inbox", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "The Inbox displays messages received by the teacher. Users can review available messages and open a specific message using the View action." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 3: Open and Read a Message", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Select the required message to open its detailed view. The message screen displays the original communication along with sender details and timestamps." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 4: Reply to a Message", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "When replies are available, teachers can enter a response in the Reply to Message section. Attachments can also be added to the reply before sending." }] },
                ],
              },
            ],
          },
          {
            Heading: "How to Create a New Message",
            StepsCard: [
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 1: Click Create Message", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "From the Messages section, select Create Message. The Create Message screen provides the fields needed to prepare new communication." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 2: Choose the Recipient Type", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Select who should receive the message. The interface allows teachers to choose between Staff and Student." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 3: Select the Message Tag", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Choose the relevant tag for the message to categorize communication cleanly." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 4: Add the Subject and Message", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Enter a clear subject for communication, then add the message in the Message Body area using the formatting controls." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 5: Add Attachments", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "Attachments can be added to the message when supporting documents or reference files need to be shared." }] },
                ],
              },
              {
                StepsDetail: [
                  { type: "paragraph", children: [{ type: "text", text: "Step 6: Choose Whether Replies Are Allowed", bold: true }] },
                  { type: "paragraph", children: [{ type: "text", text: "The Create Message screen includes a Disable reply option, giving senders full control over whether recipients can reply." }] },
                ],
              },
            ],
          },
        ];

  // Section 5: QuestionCard / Architectural Insights (100% Strapi-Driven)
  const strapiQuestions =
    Array.isArray(data?.QuestionCard) && data.QuestionCard.length > 0
      ? data.QuestionCard
      : [
          {
            Question: "View Sent Messages",
            Answer:
              "Messages that have already been sent can be accessed through the Sent tab. This allows teachers to review their outgoing communication without mixing it with received messages. Sent records maintain a full delivery history.",
          },
          {
            Question: "View Sent Message Details",
            Answer:
              "Teachers can open an individual sent message to review its details. The interface displays the original message together with recipient information, giving users a clear record of communication that has already been shared.",
          },
          {
            Question: "Manage School Circulars in One Place",
            Answer:
              "School circulars often contain important notices that need to remain easy to find. SchoolsOS keeps published circulars in a dedicated Circulars section where users can review available records and open attachments together in one screen.",
          },
          {
            Question: "Organize Received and Sent Messages",
            Answer:
              "SchoolsOS separates received and outgoing communication into Inbox and Sent tabs. The Inbox provides direct access to incoming messages, while the Sent tab organizes previously sent communication.",
          },
          {
            Question: "Communicate with Staff and Students",
            Answer:
              "The Create Message feature allows class teachers to send messages to staff members or students with subject, message body, attachments, tags, and reply controls.",
          },
          {
            Question: "View Circulars and Messages on Mobile",
            Answer:
              "SchoolsOS provides access to communication functions through its mobile workflow. Users can access circulars from Recent Updates, review received messages in Inbox, check Sent messages, and create new communication directly on mobile.",
          },
          {
            Question: "Benefits of SchoolsOS Circular & Messages",
            Answer:
              "SchoolsOS Circular & Messages brings official circulars and direct messaging into one structured module. Teachers can review circulars, open attachments, check incoming messages, reply when permitted, send new communication, and review sent messages seamlessly.",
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
      title: qc.Question?.trim() || `Focus Area ${(qIdx + 1).toString().padStart(2, "0")}`,
      description: qc.Answer,
      mediaList,
      image: imgUrl,
    };
  });

  // Section 6: Frequently Asked Questions (from Strapi)
  const strapiFaqs =
    Array.isArray(data?.FrequentlyAskedQuestion) && data.FrequentlyAskedQuestion.length > 0
      ? data.FrequentlyAskedQuestion
      : [
          {
            Question: "1. What is the SchoolsOS Circular & Messages feature?",
            Answer:
              "SchoolsOS Circular & Messages is part of the Communications module. It allows users to view published circulars and manage received, sent, and newly created messages.",
          },
          {
            Question: "2. Can teachers view all published circulars?",
            Answer:
              "Yes. The Circulars section displays published circulars and provides an option to open individual circular details.",
          },
          {
            Question: "3. Can circular attachments be viewed in SchoolsOS?",
            Answer:
              "Yes. The circular details screen allows users to view the details and attachments associated with a circular.",
          },
          {
            Question: "4. Can teachers receive messages in SchoolsOS?",
            Answer:
              "Yes. Messages received by teachers are displayed in the Inbox section of the Messages module.",
          },
          {
            Question: "5. Can teachers reply to student messages?",
            Answer:
              "Yes. SchoolsOS allows teachers to reply to student messages from the message view when replies are available.",
          },
          {
            Question: "6. Can teachers create new messages?",
            Answer:
              "Yes. Class teachers can create new messages within the SchoolsOS Communications module.",
          },
          {
            Question: "7. Who can teachers send messages to?",
            Answer:
              "The SchoolsOS training material shows that class teachers can create messages for either staff or students.",
          },
          {
            Question: "8. Can replies be disabled for a message?",
            Answer:
              "Yes. While creating a message, the teacher can enable or disable the reply option.",
          },
          {
            Question: "9. Can teachers view previously sent messages?",
            Answer:
              "Yes. Messages sent by a teacher are available in the Sent tab, where they can be reviewed.",
          },
          {
            Question: "10. Are Circulars and Messages available on mobile?",
            Answer:
              "Yes. SchoolsOS mobile workflows support viewing circulars and accessing messages. Users can view received messages, switch between Inbox and Sent, review sent messages, and create new messages.",
          },
        ];

  const faqTitle = data?.FAQTITLE?.trim() || "Frequently Asked Questions";
  const faqItems = strapiFaqs.map((faq: any) => ({
    question: faq.Question?.replace(/^\d+\.\s*/, "") || "",
    answer: faq.Answer,
  }));

  // Section 7: CTA Section (from Strapi)
  const strapiCTA = data?.CTASection;
  const ctaInfoBlocks = Array.isArray(strapiCTA?.CTAInformation)
    ? strapiCTA.CTAInformation
    : [];
  const ctaTitle =
    ctaInfoBlocks.length > 0
      ? extractPlainText(ctaInfoBlocks[0]).trim()
      : "Keep School Communication Organized with SchoolsOS";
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
                name: pageHeading,
                operatingSystem: "Web-based, Android, iOS",
                applicationCategory: "EducationalApplication",
                description: pageDescription,
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://schoolforschools.ai/",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "SchoolsOS",
                    item: "https://schoolforschools.ai/SchoolsOS",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: breadcrumbTitle,
                    item: "https://schoolforschools.ai/SchoolsOS/circular-messages",
                  },
                ],
              },
              ...(faqItems.length > 0
                ? [
                    {
                      "@type": "FAQPage",
                      mainEntity: faqItems.map((item: any) => ({
                        "@type": "Question",
                        name: item.question,
                        acceptedAnswer: {
                          "@type": "Answer",
                          text: extractPlainText(item.answer),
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
          {/* Section 1: Top Level & Hero (from Strapi) */}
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
                  {renderHeadingWithOrange(pageHeading, "Better Communication")}
                </h1>
                {pageDescription && (
                  <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    {pageDescription}
                  </p>
                )}
                {heroExplaination && (
                  <div className="flex flex-col gap-space-sm font-body-lg text-body-lg text-on-surface-variant leading-relaxed pt-space-xs">
                    {renderRichText(heroExplaination)}
                  </div>
                )}
              </div>

              {/* Center Overview Image with Zoom or Clean Placeholder */}
              <div className="w-full mt-space-md flex justify-center">
                <div className="w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4">
                  {heroOverviewUrl ? (
                    <div
                      onClick={() =>
                        setZoomImage({
                          src: heroOverviewUrl,
                          title: heroOverviewHeading,
                        })
                      }
                      className="group relative cursor-pointer w-full flex items-center justify-center"
                      title="Click to view full image"
                    >
                      <img
                        src={heroOverviewUrl}
                        alt={heroOverviewHeading}
                        className="w-full h-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.005]"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl pointer-events-none">
                        <span className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md">
                          <ZoomIn className="w-3.5 h-3.5 text-primary" /> Full View
                        </span>
                      </div>
                    </div>
                  ) : (
                    <ImagePlaceholder
                      title={heroOverviewHeading || "Overview Screenshot"}
                      subtitle="Upload in Strapi to display the overview screenshot here"
                      aspectRatio="aspect-[16/8]"
                    />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Module Overview (from Strapi CardOverview[1..n]) */}
          {additionalOverviews.map((card: any, idx: number) => {
            const heading =
              card.Heading?.trim() ||
              card.OverviewHading?.trim() ||
              "What is the SchoolsOS Circular & Messages System?";
            const explaination = card.Explaination;
            const overviewMediaList = extractStrapiMediaList(card.OverviewImage);
            const overviewImgUrl =
              overviewMediaList.length > 0
                ? getStrapiMediaUrl(overviewMediaList[0].url)
                : card.OverviewImage?.url
                ? getStrapiMediaUrl(card.OverviewImage.url)
                : null;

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

                  {overviewImgUrl && (
                    <div className="w-full mt-space-md flex justify-center">
                      <div
                        onClick={() =>
                          setZoomImage({
                            src: overviewImgUrl,
                            title: heading || "Module Overview",
                          })
                        }
                        className="group relative cursor-pointer w-full rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container shadow-sm p-2 sm:p-4"
                        title="Click to view full image"
                      >
                        <img
                          src={overviewImgUrl}
                          alt={heading || "Module Overview"}
                          className="w-full h-auto object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.005]"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl pointer-events-none">
                          <span className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md">
                            <ZoomIn className="w-3.5 h-3.5 text-primary" /> Full View
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            );
          })}

          {/* Section 3: Key Features (Table format - Strapi KeyFeaturesTabel OR KeyFeatureCard) */}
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
                  {renderHeadingWithOrange(tableHeading, "Key Features")}
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  Explore the foundational capabilities of the SchoolsOS Circular & Messages system designed for transparent school-wide communication.
                </p>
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
                    {tableRows.map((row: any, rIdx: number) => (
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

          {/* Section 4: Practical Walkthrough & Workflow Sections (StepsToResult from Strapi) */}
          {strapiStepsGroups.map((stepsSection: any, sIdx: number) => {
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
                      const stepMediaList = extractStrapiMediaList(card.Image || card.StepsImage);
                      const hasMultipleMedia = stepMediaList.length > 1;

                      return (
                        <div
                          key={card.id || idx}
                          className="p-space-xl rounded-xl bg-surface-container-lowest shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center border border-surface-container"
                        >
                          <div
                            className={`${
                              hasMultipleMedia ? "lg:col-span-7" : "lg:col-span-7"
                            } flex flex-col gap-space-md ${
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

                          {/* Step Media: Strapi Image Media (Single or Multiple with click-to-zoom) or Clean Placeholder */}
                          <div
                            className={`${
                              hasMultipleMedia ? "lg:col-span-5" : "lg:col-span-5"
                            } bg-surface-container-low p-space-md rounded-xl flex items-center justify-center ${
                              isEven ? "order-2" : "order-2 lg:order-1"
                            }`}
                          >
                            {stepMediaList.length === 1 ? (
                              <div
                                onClick={() =>
                                  setZoomImage({
                                    src: getStrapiMediaUrl(stepMediaList[0].url),
                                    title: stepMediaList[0].alt || stepTitle,
                                  })
                                }
                                className="group relative cursor-pointer w-full flex items-center justify-center"
                                title="Click to view full image"
                              >
                                <img
                                  src={getStrapiMediaUrl(stepMediaList[0].url)}
                                  alt={stepMediaList[0].alt || stepTitle}
                                  className="w-full max-h-96 object-contain rounded-lg shadow-sm border border-surface-container transition-transform duration-300 group-hover:scale-[1.01]"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg pointer-events-none">
                                  <span className="px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md">
                                    <ZoomIn className="w-3.5 h-3.5 text-primary" /> Full View
                                  </span>
                                </div>
                              </div>
                            ) : stepMediaList.length > 1 ? (
                              <div className="grid grid-cols-2 gap-2.5 w-full">
                                {stepMediaList.map((imgItem, imgIdx) => {
                                  const imgUrl = getStrapiMediaUrl(imgItem.url);
                                  return (
                                    <div
                                      key={imgItem.id ?? imgIdx}
                                      onClick={() =>
                                        setZoomImage({
                                          src: imgUrl,
                                          title: `${stepTitle} (Image ${imgIdx + 1} of ${stepMediaList.length})`,
                                        })
                                      }
                                      className="group relative cursor-pointer overflow-hidden rounded-lg bg-surface-container-lowest border border-surface-container p-1 flex items-center justify-center shadow-xs hover:border-primary/50 transition-all"
                                      title="Click to view full image"
                                    >
                                      <img
                                        src={imgUrl}
                                        alt={imgItem.alt || `${stepTitle} - ${imgIdx + 1}`}
                                        className="w-full h-auto max-h-48 sm:max-h-60 object-contain rounded transition-transform duration-300 group-hover:scale-[1.02]"
                                      />
                                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded pointer-events-none">
                                        <span className="px-2 py-0.5 rounded-full bg-black/75 text-white text-[11px] font-semibold flex items-center gap-1">
                                          <ZoomIn className="w-3 h-3 text-primary" /> Zoom
                                        </span>
                                      </div>
                                      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/65 text-white text-[10px] font-mono pointer-events-none">
                                        {imgIdx + 1}/{stepMediaList.length}
                                      </span>
                                    </div>
                                  );
                                })}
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

          {/* Section 5: Architectural Insights (Interactive studio layout - clean Strapi text) */}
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

                      {/* If Strapi has image(s) for this QuestionCard, render with click-to-zoom */}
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
                  {faqItems.map((faq: any, index: number) => {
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
                      renderRichText(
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
