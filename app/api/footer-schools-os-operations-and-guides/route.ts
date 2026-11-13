import { NextResponse } from "next/server"
import { fetchStrapi } from "@/lib/strapi"
import { FOOTER_DETAIL_SECTIONS, FooterDetailSection } from "@/components/new-home/footer-detail-data"

const STRAPI_ENDPOINT = "https://strapi.schoolforschools.ai/api/footer-schools-os-operations-and-guides?populate[FooterCard][populate]=*"

const ICON_KEYWORD_MAP: Record<string, string> = {
  platform: "Layers",
  overview: "Layers",
  governance: "ShieldCheck",
  access: "ShieldCheck",
  rbac: "ShieldCheck",
  security: "ShieldCheck",
  staff: "UserCheck",
  teacher: "UserCheck",
  student: "GraduationCap",
  records: "GraduationCap",
  academic: "BookOpen",
  curriculum: "BookOpen",
  communication: "MessageSquare",
  message: "MessageSquare",
  transport: "Bus",
  bus: "Bus",
  bot: "Bot",
  ai: "Bot",
  voice: "Bot",
  automation: "Bot",
  attendance: "CheckCircle2",
  timetable: "BookOpen",
  leave: "FileText",
  payroll: "Layers",
  calendar: "Layers",
  events: "Layers",
  reports: "FileText",
  forms: "FileText",
  faq: "HelpCircle",
  help: "HelpCircle",
}

function resolveIconName(category: string, title: string, fallback = "FileText"): string {
  const combined = `${category || ""} ${title || ""}`.toLowerCase()
  for (const [kw, icon] of Object.entries(ICON_KEYWORD_MAP)) {
    if (combined.includes(kw)) {
      return icon
    }
  }
  return fallback
}

function findStaticMatch(category: string, title: string): FooterDetailSection | undefined {
  const norm = (s: string) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "")
  const cNorm = norm(category)
  const tNorm = norm(title)

  if (tNorm) {
    const byTitle = FOOTER_DETAIL_SECTIONS.find((s) => norm(s.title) === tNorm)
    if (byTitle) return byTitle
  }
  if (cNorm) {
    const byCat = FOOTER_DETAIL_SECTIONS.find((s) => norm(s.category) === cNorm)
    if (byCat) return byCat
  }
  if (tNorm && tNorm.length > 8) {
    const byPartial = FOOTER_DETAIL_SECTIONS.find((s) => {
      const st = norm(s.title)
      return st.includes(tNorm) || tNorm.includes(st)
    })
    if (byPartial) return byPartial
  }
  return undefined
}

function extractFullText(blocks: any[]): string {
  if (!Array.isArray(blocks)) return ""
  const parts: string[] = []
  for (const b of blocks) {
    if (b.children && Array.isArray(b.children)) {
      for (const ch of b.children) {
        if (ch.text) parts.push(ch.text)
        if (ch.children && Array.isArray(ch.children)) {
          for (const nested of ch.children) {
            if (nested.text) parts.push(nested.text)
          }
        }
      }
    }
  }
  return parts.join(" ")
}

function transformStrapiCard(card: any, idx: number): FooterDetailSection {
  const rawHeading = (card.Heading || "").trim()
  const rawTitle = (card.Title && card.Title !== "null" ? card.Title.trim() : "")
  const matchedStatic = findStaticMatch(rawTitle, rawHeading)

  const category = rawTitle || matchedStatic?.category || "Documentation"
  const title = rawHeading || matchedStatic?.title || "SchoolsOS Guide"
  const id = `strapi-card-${card.id || idx}`

  const detailCards = Array.isArray(card.DetailCard) ? card.DetailCard : []
  const blocks = detailCards[0]?.Details || []
  const fullText = `${category} ${title} ${extractFullText(blocks)}`

  // Derive badge
  let badge = matchedStatic?.badge
  if (!badge) {
    const hasSecurity = (category + title).toLowerCase().includes("security") || (category + title).toLowerCase().includes("access")
    const hasDaily = (category + title).toLowerCase().includes("attendance") || (category + title).toLowerCase().includes("timetable")
    const hasAcademic = (category + title).toLowerCase().includes("curriculum") || (category + title).toLowerCase().includes("assignment")

    if (hasSecurity) badge = "Security"
    else if (hasDaily) badge = "Daily Routines"
    else if (hasAcademic) badge = "Academics"
    else if (blocks.some((b: any) => b.type === "list")) {
      const totalListItems = blocks.reduce((acc: number, b: any) => {
        return b.type === "list" ? acc + (b.children?.length || 0) : acc
      }, 0)
      if (totalListItems > 0) badge = `${totalListItems} Functions`
    }
  }

  return {
    id,
    title,
    category,
    badge,
    iconName: matchedStatic?.iconName || resolveIconName(category, title),
    blocks,
    fullText,
  }
}

export async function GET() {
  try {
    let json: any = null

    try {
      json = await fetchStrapi("/api/footer-schools-os-operations-and-guides?populate[FooterCard][populate]=*")
    } catch {
      // Fallback to direct fetch
      const res = await fetch(STRAPI_ENDPOINT, { cache: "no-store" })
      if (res.ok) {
        json = await res.json()
      }
    }

    const uniqueCards: FooterDetailSection[] = []

    if (json?.data && Array.isArray(json.data)) {
      for (const item of json.data) {
        if (Array.isArray(item.FooterCard)) {
          item.FooterCard.forEach((card: any, idx: number) => {
            if (card && (card.Heading || card.Title)) {
              uniqueCards.push(transformStrapiCard(card, idx))
            }
          })
        }
      }
    }

    return NextResponse.json({
      success: true,
      data: uniqueCards,
      count: uniqueCards.length,
    })
  } catch (error: any) {
    console.error("Error fetching footer SchoolsOS guides from Strapi:", error)
    return NextResponse.json(
      {
        success: false,
        data: [],
        error: error?.message || "Failed to fetch",
      },
      { status: 200 }
    )
  }
}
