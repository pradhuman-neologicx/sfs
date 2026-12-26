import { Fragment, type ReactNode } from "react";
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

// Temporarily disabled so headings matching the article title still render in content.
// function isDuplicateTitle(text: string, idx: number, title?: string): boolean {
//   if (!title) return false;
//   const normalizedText = text
//     .replace(/^#+\s*/, "")
//     .toLowerCase()
//     .trim();
//   const normalizedTitle = title.toLowerCase().trim();
//   return (
//     text.toLowerCase().trim() === normalizedTitle ||
//     normalizedText === normalizedTitle ||
//     (idx === 0 &&
//       text.length < 120 &&
//       text.toLowerCase().includes(normalizedTitle.slice(0, 30)))
//   );
// }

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

function isTableRowLine(text: string): boolean {
  const trimmed = text.trim();
  return trimmed.startsWith("|") && trimmed.endsWith("|") && trimmed.length >= 3;
}

function splitTableRowCells(line: string): string[] {
  const trimmed = line.trim();
  const inner = trimmed.slice(1, -1);
  return inner.split(/(?<!\\)\|/).map((cell) => cell.replace(/\\\|/g, "|").trim());
}

type TableAlignment = "left" | "center" | "right";

function parseTableSeparatorRow(line: string): TableAlignment[] | null {
  if (!isTableRowLine(line)) return null;
  const cells = splitTableRowCells(line);
  if (cells.length === 0) return null;
  const alignments: TableAlignment[] = [];
  for (const cell of cells) {
    if (!/^:?-+:?$/.test(cell)) return null;
    if (cell.startsWith(":") && cell.endsWith(":")) {
      alignments.push("center");
    } else if (cell.endsWith(":")) {
      alignments.push("right");
    } else if (cell.startsWith(":")) {
      alignments.push("left");
    } else {
      alignments.push("center");
    }
  }
  return alignments;
}

function splitBlockChildrenIntoTableCells(children: unknown[]): unknown[][] {
  const cells: unknown[][] = [[]];

  for (const rawChild of children) {
    if (!isStrapiRecord(rawChild)) continue;
    if (rawChild.type === "link" || typeof rawChild.text !== "string") {
      cells[cells.length - 1].push(rawChild);
      continue;
    }

    const parts = rawChild.text.split(/(?<!\\)\|/);
    parts.forEach((part, partIdx) => {
      if (partIdx > 0) {
        cells.push([]);
      }
      const cleaned = part.replace(/\\\|/g, "|");
      if (cleaned) {
        cells[cells.length - 1].push({ ...rawChild, text: cleaned });
      }
    });
  }

  // Drop outer empty cells created by leading and trailing '|'
  if (cells.length > 0 && extractPlainText(cells[0]).trim() === "") {
    cells.shift();
  }
  if (
    cells.length > 0 &&
    extractPlainText(cells[cells.length - 1]).trim() === ""
  ) {
    cells.pop();
  }

  return cells;
}

function getAlignmentClass(alignment: TableAlignment | undefined): string {
  if (alignment === "left") return "text-left";
  if (alignment === "right") return "text-right";
  return "text-center";
}

function renderMarkdownTable(
  headerCells: ReactNode[],
  bodyRows: ReactNode[][],
  alignments: TableAlignment[],
  key: number
) {
  const colCount = headerCells.length;
  return (
    <div
      key={key}
      className="my-6 overflow-x-auto rounded-2xl border border-neutral-200/90 bg-white shadow-2xs"
    >
      <table className="w-full min-w-[480px] border-collapse text-sm sm:text-base">
        <thead className="bg-neutral-50 border-b border-neutral-200">
          <tr>
            {headerCells.map((cell, cIdx) => (
              <th
                key={cIdx}
                className={`px-4 py-3 font-bold text-neutral-900 border-r border-neutral-200/80 last:border-r-0 align-middle ${getAlignmentClass(
                  alignments[cIdx]
                )}`}
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bodyRows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className="border-b border-neutral-200/80 last:border-b-0 even:bg-neutral-50/40"
            >
              {Array.from({ length: colCount }).map((_, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-4 py-3 text-neutral-700 border-r border-neutral-200/80 last:border-r-0 align-middle leading-relaxed ${getAlignmentClass(
                    alignments[cIdx]
                  )}`}
                >
                  {row[cIdx] ?? null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function parseMarkdownTableFromLines(text: string, key: number): ReactNode | null {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) return null;
  if (!isTableRowLine(lines[0])) return null;

  const alignments = parseTableSeparatorRow(lines[1]);
  if (!alignments) return null;

  const rawHeaders = splitTableRowCells(lines[0]);
  if (rawHeaders.length !== alignments.length) return null;

  const bodyLines = lines.slice(2);
  if (bodyLines.some((line) => !isTableRowLine(line))) return null;

  const headerCells = rawHeaders.map((cell) => renderInlineFormatting(cell));
  const bodyRows = bodyLines.map((line) =>
    splitTableRowCells(line).map((cell) => renderInlineFormatting(cell))
  );

  return renderMarkdownTable(headerCells, bodyRows, alignments, key);
}

function renderBlockChildren(
  children: unknown[],
  parseMarkdown = false
): ReactNode[] {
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
          {renderBlockChildren(linkChildren, parseMarkdown)}
        </a>
      );
    }

    const text = typeof rawChild.text === "string" ? rawChild.text : "";
    if (!text) return null;

    let node: ReactNode = parseMarkdown ? renderInlineFormatting(text) : text;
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

    return <Fragment key={idx}>{node}</Fragment>;
  });
}

function renderStrapiBlocks(blocks: unknown[], title?: string): ReactNode[] {
  const rendered: ReactNode[] = [];

  for (let idx = 0; idx < blocks.length; idx++) {
    const rawBlock = blocks[idx];
    if (!isStrapiRecord(rawBlock)) continue;

    const children = Array.isArray(rawBlock.children) ? rawBlock.children : [];
    const plainText = extractPlainText(children).trim();

    if (rawBlock.type === "heading") {
      if (!plainText) continue;
      // if (isDuplicateTitle(plainText, idx, title)) continue;
      const level = typeof rawBlock.level === "number" ? rawBlock.level : 2;
      if (level <= 2) {
        rendered.push(
          <h2
            key={idx}
            className="text-xl sm:text-2xl font-bold text-neutral-900 mt-8 mb-3 tracking-tight"
          >
            {renderBlockChildren(children)}
          </h2>
        );
        continue;
      }
      if (level === 3) {
        rendered.push(
          <h3
            key={idx}
            className="text-lg sm:text-xl font-bold text-neutral-900 mt-6 mb-2 tracking-tight"
          >
            {renderBlockChildren(children)}
          </h3>
        );
        continue;
      }
      rendered.push(
        <h4
          key={idx}
          className="text-base sm:text-lg font-bold text-neutral-900 mt-5 mb-2 tracking-tight"
        >
          {renderBlockChildren(children)}
        </h4>
      );
      continue;
    }

    if (rawBlock.type === "paragraph") {
      if (!plainText) continue;
      // if (isDuplicateTitle(plainText, idx, title)) continue;

      // Single paragraph block containing a multi-line Markdown table
      const multiLineTable = parseMarkdownTableFromLines(plainText, idx);
      if (multiLineTable) {
        rendered.push(multiLineTable);
        continue;
      }

      // Consecutive paragraph blocks representing a Markdown table (Strapi splits rows on Enter)
      if (isTableRowLine(plainText) && idx + 1 < blocks.length) {
        const nextBlock = blocks[idx + 1];
        if (isStrapiRecord(nextBlock) && nextBlock.type === "paragraph") {
          const nextChildren = Array.isArray(nextBlock.children)
            ? nextBlock.children
            : [];
          const nextText = extractPlainText(nextChildren).trim();
          const alignments = parseTableSeparatorRow(nextText);
          const rawHeaderCells = splitBlockChildrenIntoTableCells(children);

          if (alignments && rawHeaderCells.length === alignments.length) {
            const headerCells = rawHeaderCells.map((cell) =>
              renderBlockChildren(cell, true)
            );
            const bodyRows: ReactNode[][] = [];
            let rowIdx = idx + 2;

            while (rowIdx < blocks.length) {
              const rowBlock = blocks[rowIdx];
              if (!isStrapiRecord(rowBlock) || rowBlock.type !== "paragraph") {
                break;
              }
              const rowChildren = Array.isArray(rowBlock.children)
                ? rowBlock.children
                : [];
              const rowText = extractPlainText(rowChildren).trim();
              if (!isTableRowLine(rowText)) break;
              const rowCells = splitBlockChildrenIntoTableCells(
                rowChildren
              ).map((cell) => renderBlockChildren(cell, true));
              bodyRows.push(rowCells);
              rowIdx++;
            }

            rendered.push(
              renderMarkdownTable(headerCells, bodyRows, alignments, idx)
            );
            idx = rowIdx - 1;
            continue;
          }
        }
      }

      if (isPullQuoteText(plainText)) {
        rendered.push(renderPullQuote(plainText, idx));
        continue;
      }
      rendered.push(
        <p
          key={idx}
          className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal"
        >
          {renderBlockChildren(children)}
        </p>
      );
      continue;
    }

    if (rawBlock.type === "image" && isStrapiRecord(rawBlock.image)) {
      const rawUrl =
        typeof rawBlock.image.url === "string" ? rawBlock.image.url : "";
      if (!rawUrl) continue;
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

      rendered.push(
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
      continue;
    }

    if (rawBlock.type === "list") {
      const isOrdered = rawBlock.format === "ordered";
      const ListTag = isOrdered ? "ol" : "ul";
      rendered.push(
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
      continue;
    }

    if (rawBlock.type === "quote") {
      if (!plainText) continue;
      rendered.push(renderPullQuote(plainText, idx));
      continue;
    }

    if (rawBlock.type === "code") {
      if (!plainText) continue;
      const tableFromCode = parseMarkdownTableFromLines(plainText, idx);
      if (tableFromCode) {
        rendered.push(tableFromCode);
        continue;
      }
      rendered.push(
        <pre
          key={idx}
          className="my-4 p-4 rounded-xl bg-neutral-900 text-neutral-100 text-xs sm:text-sm overflow-x-auto"
        >
          <code>{plainText}</code>
        </pre>
      );
      continue;
    }
  }

  return rendered;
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
    // if (isDuplicateTitle(para, idx, title)) {
    //   return null;
    // }

    // Markdown table
    const table = parseMarkdownTableFromLines(para, idx);
    if (table) {
      return table;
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
