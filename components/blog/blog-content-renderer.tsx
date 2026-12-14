function renderInlineFormatting(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g)
  return parts.map((part, pIdx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={pIdx} className="text-neutral-900 font-bold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={pIdx} className="text-neutral-900 font-medium italic">
          {part.slice(1, -1)}
        </em>
      )
    }
    return part
  })
}

export function renderStrapiContent(content: string, title?: string) {
  if (!content) return null

  const paragraphs = content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

  return paragraphs.map((para, idx) => {
    // Avoid repeating article headline if it appears as the first line of content
    if (
      title &&
      (para.toLowerCase().trim() === title.toLowerCase().trim() ||
        para.replace(/^#+\s*/, "").toLowerCase().trim() === title.toLowerCase().trim() ||
        (idx === 0 && para.length < 120 && para.toLowerCase().includes(title.toLowerCase().slice(0, 30))))
    ) {
      return null
    }

    // Markdown H3
    if (para.startsWith("### ")) {
      const headingText = para.replace(/^###\s*/, "")
      return (
        <h3
          key={idx}
          className="text-lg sm:text-xl font-bold text-neutral-900 mt-6 mb-2 tracking-tight"
        >
          {headingText}
        </h3>
      )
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
          /^(What|Why|How|Who|Is|SchoolsOS|School For Schools)/i.test(para)))

    if (isHeading) {
      const headingText = para.replace(/^#+\s*/, "")
      return (
        <h2
          key={idx}
          className="text-xl sm:text-2xl font-bold text-neutral-900 mt-8 mb-3 tracking-tight"
        >
          {headingText}
        </h2>
      )
    }

    // Pull quote block
    if (
      para.includes("Instead of treating technology as another layer of complexity") ||
      para.includes("Technology should solve problems before it creates new possibilities")
    ) {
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
      )
    }

    // Standard paragraph with bold/italic inline parsing
    return (
      <p
        key={idx}
        className="text-sm sm:text-base text-neutral-700 leading-relaxed font-normal"
      >
        {renderInlineFormatting(para)}
      </p>
    )
  })
}
