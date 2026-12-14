import type { ReactNode } from "react";

type RichTextRecord = Record<string, unknown>;

interface RichTextOptions {
  listItemClassName?: string | null;
  listBoldClassName?: string;
  listSpacingClassName?: string;
  statusBadges?: boolean;
}

function isRecord(value: unknown): value is RichTextRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getChildren(value: unknown): unknown[] {
  if (!isRecord(value) || !Array.isArray(value.children)) return [];
  return value.children;
}

function getText(value: unknown): string {
  return isRecord(value) && typeof value.text === "string" ? value.text : "";
}

function renderInlineChildren(
  children: unknown[],
  boldClassName: string,
  includeUnderline: boolean
): ReactNode[] {
  return children.map((value, index) => {
    const child = isRecord(value) ? value : {};
    const classes = [
      child.bold ? `font-bold ${boldClassName}` : "",
      child.italic ? "italic" : "",
      includeUnderline && child.underline ? "underline" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span key={index} className={classes || undefined}>
        {getText(child)}
      </span>
    );
  });
}

function getStatusBadgeClass(text: string): string | null {
  switch (text.trim().toLowerCase()) {
    case "complete":
    case "completed":
      return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300";
    case "in progress":
    case "in-progress":
      return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#f48120]/15 text-[#d97018] border border-[#f48120]/30";
    case "pending":
      return "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-700 border border-gray-300";
    default:
      return null;
  }
}

/** Renders Strapi's rich text blocks without trusting the CMS response shape. */
export function renderStrapiRichText(
  blocks: unknown,
  paragraphClassName?: string,
  boldClassName = "text-on-surface",
  options: RichTextOptions = {}
): ReactNode {
  const paragraphClasses = paragraphClassName || "leading-relaxed mb-3";

  if (typeof blocks === "string") {
    return <p className={paragraphClasses}>{blocks}</p>;
  }
  if (!Array.isArray(blocks)) return null;

  return blocks.map((value, blockIndex) => {
    const block = isRecord(value) ? value : {};
    const children = getChildren(block);

    if (block.type === "paragraph") {
      const hasText = children.some((child) => getText(child).trim().length > 0);
      if (!hasText) return null;

      return (
        <p key={blockIndex} className={paragraphClasses}>
          {renderInlineChildren(children, boldClassName, true)}
        </p>
      );
    }

    if (block.type === "list") {
      const isOrdered = block.format === "ordered";
      const ListTag = isOrdered ? "ol" : "ul";
      const listBoldClassName = options.listBoldClassName || "text-on-surface";

      return (
        <ListTag
          key={blockIndex}
          className={`pl-5 mb-3 ${options.listSpacingClassName || "space-y-1.5"} ${isOrdered ? "list-decimal" : "list-disc"}`}
        >
          {children.map((item, itemIndex) => {
            const itemChildren = getChildren(item);
            const itemText = itemChildren.map(getText).join("").trim();
            const badgeClass = options.statusBadges
              ? getStatusBadgeClass(itemText)
              : null;

            return (
              <li
                key={itemIndex}
                className={
                  options.listItemClassName === null
                    ? undefined
                    : options.listItemClassName ?? "leading-relaxed"
                }
              >
                {badgeClass ? (
                  <span className={badgeClass}>{itemText}</span>
                ) : (
                  renderInlineChildren(itemChildren, listBoldClassName, false)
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
