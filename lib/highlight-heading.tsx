import type { ReactNode } from "react";

/** Highlights a case-insensitive heading keyword using the site's accent color. */
export function renderHeadingWithOrange(
  text: string,
  highlightWord?: string
): ReactNode {
  if (!text) return null;
  if (!highlightWord || !text.toLowerCase().includes(highlightWord.toLowerCase())) {
    return text;
  }

  const regex = new RegExp(`(${highlightWord})`, "i");
  return text.split(regex).map((part, index) =>
    part.toLowerCase() === highlightWord.toLowerCase() ? (
      <span key={index} className="text-[#f48120]">
        {part}
      </span>
    ) : (
      part
    )
  );
}
