import type { ReactNode } from "react";
import { extractPlainText, isStrapiRecord } from "@/lib/strapi-rich-text";
import { getStrapiMediaUrl } from "@/lib/strapi";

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

function isSafeHref(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("mailto:")
  );
}

function isDuplicateTitle(text: string, idx: number, title?: string): boolean {
  if (!title) return false;
  const normalizedText = text
    .replace(/^#+\s*/, "")
    .toLowerCase()
    .trim();
  const normalizedTitle = title.toLowerCase().trim();
  return (
    text.toLowerCase().trim() === normalizedTitle ||
    normalizedText === normalizedTitle ||
    (idx === 0 &&
      text.length < 120 &&
      text.toLowerCase().includes(normalizedTitle.slice(0, 30)))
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

function renderPullQuote(text: string, key: number) {
  return (
    <div
      key={key}
      className="relative my-6 p-5 sm:p-6 rounded-2xl bg-orange-50/60 border-l-4 border-[#f48120] border-y border-r border-orange-200/60"
    >
      <blockquote className="text-base sm:text-lg font-serif italic text-neutral-900 leading-relaxed">
        &ldquo;{text.replace(/^["“”]|["“”]$/g, "")}&rdquo;
      </blockquote>
      <div className="mt-2 text-xs uppercase font-mono tracking-wider text-[#f48120] font-bold">
        Core Guiding Principle &bull; SchoolsOS Architecture
      </div>
    </div>
  );
}

function renderBlockChildren(children: unknown[]): ReactNode[] {
  return children.map((rawChild, idx) => {
    if (!isStrapiRecord(rawChild)) return null;

    if (
      rawChild.type === "link" &&
      typeof rawChild.url === "string" &&
      isSafeHref(rawChild.url)
    ) {
      const linkChildren = Array.isArray(rawChild.children)
        ? rawChild.children
        : [];
      const target = rawChild.target === "_blank" ? "_blank" : undefined;
      return (
        <a
          key={idx}
          href={rawChild.url}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          className="text-[#f48120] hover:underline font-medium"
        >
          {renderBlockChildren(linkChildren)}
        </a>
      );
    }

    const text = typeof rawChild.text === "string" ? rawChild.text : "";
    if (!text) return null;

    let node: ReactNode = text;
    if (rawChild.code) {
      node = (
        <code className="px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-900 font-mono text-[0.9em]">
          {node}
        </code>
      );
    }
    if (rawChild.bold) {
      node = <strong className="text-neutral-900 font-bold">{node}</strong>;
    }
    if (rawChild.italic) {
      node = <em className="text-neutral-900 font-medium italic">{node}</em>;
    }
    if (rawChild.underline) {
      node = <u className="underline">{node}</u>;
    }
    if (rawChild.strikethrough) {
      node = <s className="line-through">{node}</s>;
    }

    return <span key={idx}>{node}</span>;
  });
}

function renderStrapiBlocks(blocks: unknown[], title?: string): ReactNode[] {
  return blocks.map((rawBlock, idx) => {
    if (!isStrapiRecord(rawBlock)) return null;

    const children = Array.isArray(rawBlock.children) ? rawBlock.children : [];
    const plainText = extractPlainText(children).trim();

    if (rawBlock.type === "heading") {
      if (!plainText || isDuplicateTitle(plainText, idx, title)) return null;
      const level = typeof rawBlock.level === "number" ? rawBlock.level : 2;
      if (level <= 2) {
        return (
          <h2
            key={idx}
            className="text-xl sm:text-2xl font-bold text-neutral-900 mt-8 mb-3 tracking-tight"
          >
            {renderBlockChildren(children)}
          </h2>
        );
      }
      if (level === 3) {
        return (
          <h3
            key={idx}
            className="text-lg sm:text-xl font-bold text-neutral-900 mt-6 mb-2 tracking-tight"
          >
            {renderBlockChildren(children)}
          </h3>
        );
      }
      return (
        <h4
          key={idx}
          className="text-base sm:text-lg font-bold text-neutral-900 mt-5 mb-2 tracking-tight"
        >
          {renderBlockChildren(children)}
        </h4>
      );
    }

    if (rawBlock.type === "paragraph") {
      if (!plainText || isDuplicateTitle(plainText, idx, title)) return null;
      if (isPullQuoteText(plainText)) {
        return renderPullQuote(plainText, idx);
      }
      return (
        <p
          key={idx}
          className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal"
        >
          {renderBlockChildren(children)}
        </p>
      );
    }

    if (rawBlock.type === "image" && isStrapiRecord(rawBlock.image)) {
      const rawUrl =
        typeof rawBlock.image.url === "string" ? rawBlock.image.url : "";
      if (!rawUrl) return null;
      const imageUrl = getStrapiMediaUrl(rawUrl);
      const alt =
        typeof rawBlock.image.alternativeText === "string" &&
        rawBlock.image.alternativeText.trim()
          ? rawBlock.image.alternativeText
          : typeof rawBlock.image.name === "string"
            ? rawBlock.image.name
            : title || "Article image";
      const caption =
        typeof rawBlock.image.caption === "string" &&
        rawBlock.image.caption.trim()
          ? rawBlock.image.caption
          : null;

      return (
        <figure key={idx} className="my-6">
          <img
            src={imageUrl}
            alt={alt}
            loading="lazy"
            className="max-w-full h-auto rounded-2xl border border-neutral-200/80 mx-auto"
          />
          {caption && (
            <figcaption className="mt-2 text-center text-xs text-neutral-500">
              {caption}
            </figcaption>
          )}
        </figure>
      );
    }

    if (rawBlock.type === "list") {
      const isOrdered = rawBlock.format === "ordered";
      const ListTag = isOrdered ? "ol" : "ul";
      return (
        <ListTag
          key={idx}
          className={`pl-5 space-y-2 text-sm sm:text-base text-neutral-700 leading-relaxed ${
            isOrdered ? "list-decimal" : "list-disc"
          }`}
        >
          {children.map((item, itemIdx) => {
            if (!isStrapiRecord(item)) return null;
            const itemChildren = Array.isArray(item.children)
              ? item.children
              : [];
            return <li key={itemIdx}>{renderBlockChildren(itemChildren)}</li>;
          })}
        </ListTag>
      );
    }

    if (rawBlock.type === "quote") {
      if (!plainText) return null;
      return renderPullQuote(plainText, idx);
    }

    if (rawBlock.type === "code") {
      if (!plainText) return null;
      return (
        <pre
          key={idx}
          className="my-4 p-4 rounded-xl bg-neutral-900 text-neutral-100 text-xs sm:text-sm overflow-x-auto"
        >
          <code>{plainText}</code>
        </pre>
      );
    }

    return null;
  });
}

export function renderStrapiContent(content: unknown, title?: string) {
  if (!content) return null;

  if (Array.isArray(content)) {
    return renderStrapiBlocks(content, title);
  }

  if (typeof content !== "string") return null;

  const paragraphs = content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return paragraphs.map((para, idx) => {
    // Avoid repeating article headline if it appears as the first line of content
    if (isDuplicateTitle(para, idx, title)) {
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
      return renderPullQuote(para, idx);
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
