type RichTextRecord = Record<string, unknown>

export function isStrapiRecord(value: unknown): value is RichTextRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

const isRecord = isStrapiRecord;

export function getStrapiRecords(value: unknown): RichTextRecord[] {
  return Array.isArray(value) ? value.filter(isRecord) : []
}

export function getStrapiString(value: unknown): string {
  return typeof value === "string" ? value : ""
}

export function extractPlainText(content: unknown): string {
  if (typeof content === "string") return content
  if (Array.isArray(content)) {
    return content.map(extractPlainText).filter(Boolean).join(" ")
  }
  if (!isRecord(content)) return ""

  if (typeof content.text === "string") return content.text
  if (Array.isArray(content.children)) {
    return content.children.map(extractPlainText).join("")
  }
  return ""
}

function splitTextLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
}

/** Extracts displayable rows from Strapi text or rich-text list data. */
export function extractTextList(content: unknown): string[] {
  if (typeof content === "string") return splitTextLines(content)
  if (!Array.isArray(content)) return []

  const items: string[] = []

  for (const value of content) {
    if (!isRecord(value)) continue

    if (value.type === "list" && Array.isArray(value.children)) {
      for (const listItem of value.children) {
        const text = extractPlainText(listItem).trim()
        if (text) items.push(text)
      }
      continue
    }

    const text = extractPlainText(value).trim()
    if (text) items.push(...splitTextLines(text))
  }

  return items
}
