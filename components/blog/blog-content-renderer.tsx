import React from "react";
import { getStrapiMediaUrl } from "@/lib/strapi";
import { extractPlainText } from "@/lib/strapi-rich-text";

export interface StrapiRichTextNode {
  type?: string;
  text?: string;
  url?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  code?: boolean;
  level?: number;
  format?: "ordered" | "unordered" | string;
  plainText?: string;
  image?: {
    url?: string;
    alternativeText?: string | null;
    caption?: string | null;
    width?: number;
    height?: number;
  };
  children?: StrapiRichTextNode[];
}

export type StrapiBlogContent =
  | string
  | StrapiRichTextNode[]
  | null
  | undefined;

function isSafeHref(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:")
  );
}

function isDuplicateTitle(
  text: string,
  title: string | undefined,
  idx: number,
): boolean {
  if (!title) return false;
  const normalizedPara = text.toLowerCase().trim();
  const normalizedTitle = title.toLowerCase().trim();
  return (
    normalizedPara === normalizedTitle ||
    text
      .replace(/^#+\s*/, "")
      .toLowerCase()
      .trim() === normalizedTitle ||
    (idx === 0 &&
      text.length < 120 &&
      normalizedPara.includes(normalizedTitle.slice(0, 30)))
  );
}

function isPullQuoteText(text: string): boolean {
  return (
    text.includes(
      "Instead of treating technology as another layer of complexity",
    ) ||
    text.includes(
      "Technology should solve problems before it creates new possibilities",
    )
  );
}

function renderInlineFormatting(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
  return parts.map((part, pIdx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={pIdx} className="text-neutral-900 font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={pIdx} className="text-neutral-900 font-medium italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

function renderTextWithBreaks(
  text: string,
  keyPrefix: string,
): React.ReactNode {
  if (!text.includes("\n")) return text;
  const lines = text.split("\n");
  return lines.map((line, i) => (
    <React.Fragment key={`${keyPrefix}-line-${i}`}>
      {i > 0 && <br />}
      {line}
    </React.Fragment>
  ));
}

function renderBlockInlineNodes(
  children: StrapiRichTextNode[] | undefined,
  keyPrefix: string,
): React.ReactNode {
  if (!Array.isArray(children)) return null;

  return children.map((node, idx) => {
    const key = `${keyPrefix}-${idx}`;

    if (node.type === "link" && typeof node.url === "string") {
      const linkContent = renderBlockInlineNodes(node.children, key);
      if (!isSafeHref(node.url)) {
        return <React.Fragment key={key}>{linkContent}</React.Fragment>;
      }
      const isExternal =
        node.url.startsWith("http://") || node.url.startsWith("https://");
      return (
        <a
          key={key}
          href={node.url}
          className="text-[#f48120] font-medium underline underline-offset-2 hover:text-[#d96d10] transition-colors"
          {...(isExternal
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {linkContent}
        </a>
      );
    }

    if (typeof node.text === "string") {
      let element: React.ReactNode = renderTextWithBreaks(node.text, key);
      if (node.code) {
        element = (
          <code className="px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-900 font-mono text-[0.9em]">
            {element}
          </code>
        );
      }
      if (node.strikethrough) {
        element = <s className="line-through text-neutral-500">{element}</s>;
      }
      if (node.underline) {
        element = <u className="underline underline-offset-2">{element}</u>;
      }
      if (node.italic) {
        element = (
          <em className="text-neutral-900 font-medium italic">{element}</em>
        );
      }
      if (node.bold) {
        element = (
          <strong className="text-neutral-900 font-bold">{element}</strong>
        );
      }
      return <React.Fragment key={key}>{element}</React.Fragment>;
    }

    if (Array.isArray(node.children)) {
      return (
        <React.Fragment key={key}>
          {renderBlockInlineNodes(node.children, key)}
        </React.Fragment>
      );
    }

    return null;
  });
}

function renderListBlock(
  block: StrapiRichTextNode,
  key: string,
): React.ReactNode {
  const isOrdered = block.format === "ordered";
  const ListTag = isOrdered ? "ol" : "ul";
  const listClassName = isOrdered
    ? "list-decimal pl-6 space-y-2 text-sm sm:text-base text-neutral-700 leading-relaxed"
    : "list-disc pl-6 space-y-2 text-sm sm:text-base text-neutral-700 leading-relaxed";

  return (
    <ListTag key={key} className={listClassName}>
      {(block.children || []).map((child, cIdx) => {
        const childKey = `${key}-item-${cIdx}`;
        if (child.type === "list") {
          return (
            <li key={childKey} className="list-none -ml-2 mt-1">
              {renderListBlock(child, childKey)}
            </li>
          );
        }
        return (
          <li key={childKey} className="pl-1">
            {renderBlockInlineNodes(child.children, childKey)}
          </li>
        );
      })}
    </ListTag>
  );
}

function renderStrapiBlocks(blocks: StrapiRichTextNode[], title?: string) {
  return blocks.map((block, idx) => {
    const key = `block-${idx}`;
    const plainText = extractPlainText(block).trim();

    if (block.type === "paragraph") {
      if (!plainText) return null;
      if (isDuplicateTitle(plainText, title, idx)) return null;

      if (isPullQuoteText(plainText)) {
        return (
          <div
            key={key}
            className="relative my-6 p-5 sm:p-6 rounded-2xl bg-orange-50/60 border-l-4 border-[#f48120] border-y border-r border-orange-200/60"
          >
            <blockquote className="text-base sm:text-lg font-serif italic text-neutral-900 leading-relaxed">
              &ldquo;{plainText.replace(/^["“”]|["“”]$/g, "")}&rdquo;
            </blockquote>
            <div className="mt-2 text-xs uppercase font-mono tracking-wider text-[#f48120] font-bold">
              Core Guiding Principle &bull; SchoolsOS Architecture
            </div>
          </div>
        );
      }

      return (
        <p
          key={key}
          className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal"
        >
          {renderBlockInlineNodes(block.children, key)}
        </p>
      );
    }

    if (block.type === "heading") {
      if (!plainText) return null;
      if (isDuplicateTitle(plainText, title, idx)) return null;

      const content = renderBlockInlineNodes(block.children, key);
      switch (block.level) {
        case 1:
        case 2:
          return (
            <h2
              key={key}
              className="text-xl sm:text-2xl font-bold text-neutral-900 mt-8 mb-3 tracking-tight"
            >
              {content}
            </h2>
          );
        case 3:
          return (
            <h3
              key={key}
              className="text-lg sm:text-xl font-bold text-neutral-900 mt-6 mb-2 tracking-tight"
            >
              {content}
            </h3>
          );
        case 4:
          return (
            <h4
              key={key}
              className="text-base sm:text-lg font-bold text-neutral-900 mt-5 mb-2 tracking-tight"
            >
              {content}
            </h4>
          );
        case 5:
          return (
            <h5
              key={key}
              className="text-sm sm:text-base font-bold text-neutral-900 mt-4 mb-1.5 tracking-tight"
            >
              {content}
            </h5>
          );
        default:
          return (
            <h6
              key={key}
              className="text-sm font-bold uppercase tracking-wide text-neutral-700 mt-4 mb-1.5"
            >
              {content}
            </h6>
          );
      }
    }

    if (block.type === "list") {
      return renderListBlock(block, key);
    }

    if (block.type === "quote") {
      return (
        <div
          key={key}
          className="relative my-6 p-5 sm:p-6 rounded-2xl bg-orange-50/60 border-l-4 border-[#f48120] border-y border-r border-orange-200/60"
        >
          <blockquote className="text-base sm:text-lg font-serif italic text-neutral-900 leading-relaxed">
            {renderBlockInlineNodes(block.children, key)}
          </blockquote>
        </div>
      );
    }

    if (block.type === "code") {
      const codeText =
        typeof block.plainText === "string"
          ? block.plainText
          : extractPlainText(block);
      return (
        <pre
          key={key}
          className="my-5 p-4 rounded-xl bg-neutral-900 text-neutral-100 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed"
        >
          <code>{codeText}</code>
        </pre>
      );
    }

    if (block.type === "image" && block.image?.url) {
      const src = getStrapiMediaUrl(block.image.url);
      if (!src) return null;
      return (
        <figure
          key={key}
          className="my-6 sm:my-8 flex flex-col items-center gap-2.5"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={block.image.alternativeText || title || "Blog content image"}
            width={block.image.width}
            height={block.image.height}
            loading="lazy"
            className="block w-auto max-w-full h-auto max-h-[300px] sm:max-h-[380px] lg:max-h-[440px] rounded-2xl border border-neutral-200/80 shadow-xs bg-[#F6F4EE]/50 object-contain"
          />
          {block.image.caption && (
            <figcaption className="text-xs sm:text-sm text-neutral-500 text-center italic max-w-xl">
              {block.image.caption}
            </figcaption>
          )}
        </figure>
      );
    }

    if (!plainText) return null;
    return (
      <p
        key={key}
        className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal"
      >
        {renderBlockInlineNodes(block.children, key) || plainText}
      </p>
    );
  });
}

export function renderStrapiContent(
  content: StrapiBlogContent,
  title?: string,
) {
  if (!content) return null;

  if (Array.isArray(content)) {
    if (content.length === 0) return null;
    return renderStrapiBlocks(content, title);
  }

  if (typeof content !== "string") {
    return null;
  }

  const paragraphs = content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return paragraphs.map((para, idx) => {
    // Avoid repeating article headline if it appears as the first line of content
    if (isDuplicateTitle(para, title, idx)) {
      return null;
    }

    // Markdown H3
    if (para.startsWith("### ")) {
      const headingText = para.replace(/^###\s*/, "");
      return (
        <h3
          key={idx}
          className="text-lg sm:text-xl font-bold text-neutral-900 mt-6 mb-2 tracking-tight"
        >
          {headingText}
        </h3>
      );
    }

    // Markdown H2 or question line or section title
    const isHeading =
      para.startsWith("## ") ||
      para.startsWith("# ") ||
      ((para.length < 75 || para.trim().endsWith("?")) &&
        !para.endsWith(".") &&
        !para.endsWith(",") &&
        !para.endsWith(";") &&
        !para.includes("\n") &&
        (para.trim().endsWith("?") ||
          para.includes(":") ||
          /^(What|Why|How|Who|Is|SchoolsOS|School For Schools)/i.test(para)));

    if (isHeading) {
      const headingText = para.replace(/^#+\s*/, "");
      return (
        <h2
          key={idx}
          className="text-xl sm:text-2xl font-bold text-neutral-900 mt-8 mb-3 tracking-tight"
        >
          {headingText}
        </h2>
      );
    }

    // Pull quote block
    if (isPullQuoteText(para)) {
      return (
        <div
          key={idx}
          className="relative my-6 p-5 sm:p-6 rounded-2xl bg-orange-50/60 border-l-4 border-[#f48120] border-y border-r border-orange-200/60"
        >
          <blockquote className="text-base sm:text-lg font-serif italic text-neutral-900 leading-relaxed">
            &ldquo;{para.replace(/^["“”]|["“”]$/g, "")}&rdquo;
          </blockquote>
          <div className="mt-2 text-xs uppercase font-mono tracking-wider text-[#f48120] font-bold">
            Core Guiding Principle &bull; SchoolsOS Architecture
          </div>
        </div>
      );
    }

    // Standard paragraph with bold/italic inline parsing
    return (
      <p
        key={idx}
        className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal"
      >
        {renderInlineFormatting(para)}
      </p>
    );
  });
}
