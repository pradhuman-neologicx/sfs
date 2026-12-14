import { fetchStrapi, getStrapiMediaUrl } from "@/lib/strapi"
import { ensureHttpsImageUrl } from "@/lib/utils"

const HOMEPAGE_REVALIDATE_SECONDS = 3600
const HOMEPAGE_DATA_TIMEOUT_MS = 8000

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null
}

export interface WhyGoForUsTab {
  id: number
  tabTitle: string
  title: string
  description: string
  gifUrl: string
}

export interface WhyGoForUsSectionData {
  sectionTitle: string
  sectionDescription: string
  tabs: WhyGoForUsTab[]
}

function getOptimizedWhyMediaUrl(mediaUrl: string): string {
  const normalizedUrl = mediaUrl.toLowerCase()

  if (normalizedUrl.includes("ladder_to_core")) return "/images/ladder-core.webp"
  if (normalizedUrl.includes("ladder_to_dna")) return "/images/ladder-dna.webp"
  if (normalizedUrl.includes("ladder_to_bridge")) return "/images/ladder-bridge.webp"
  if (normalizedUrl.includes("ladder_to_infinite")) return "/images/ladder-infinite.webp"

  return getStrapiMediaUrl(mediaUrl)
}

/**
 * Fetch Main Hero video URL server-side with 1-hour caching.
 */
export async function getMainHeroVideoUrl(): Promise<string | null> {
  try {
    const json = await fetchStrapi("/api/hero-section?populate=*", {
      next: { revalidate: HOMEPAGE_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(HOMEPAGE_DATA_TIMEOUT_MS),
    })

    const data = json?.data
    if (!data) return null

    const attributes = data?.attributes || data
    const videoField = attributes?.hero_video || attributes?.HeroVideo || attributes?.["hero-section"]

    let fetchedVideoUrl = null
    if (videoField) {
      if (videoField.url) {
        fetchedVideoUrl = videoField.url
      } else if (videoField.data?.attributes?.url) {
        fetchedVideoUrl = videoField.data.attributes.url
      }
    }

    if (fetchedVideoUrl) {
      return ensureHttpsImageUrl(fetchedVideoUrl)
    }
  } catch (error) {
    console.error("Error fetching main hero video on server:", error)
  }
  return null
}

/**
 * Fetch Why Go For Us section data server-side with 1-hour caching.
 */
export async function getWhyGoForUsData(): Promise<WhyGoForUsSectionData | null> {
  const defaultTitle = 'Why Go <span class="text-[#E05300]">For</span> Us?'
  const defaultDesc =
    'We combine expertise in education with cutting-edge technology to <br class="hidden md:block" />deliver solutions that truly make a difference.'

  try {
    const endpoint = "/api/why-go-for-uses?populate=tabs.banner_media"
    const json = await fetchStrapi(endpoint, {
      next: { revalidate: HOMEPAGE_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(HOMEPAGE_DATA_TIMEOUT_MS),
    })

    if (!json?.data || (Array.isArray(json.data) && json.data.length === 0)) {
      return {
        sectionTitle: defaultTitle,
        sectionDescription: defaultDesc,
        tabs: [],
      }
    }

    const firstItem = Array.isArray(json.data)
      ? json.data[0]?.attributes || json.data[0]
      : json.data?.attributes || json.data

    if (!firstItem) {
      return {
        sectionTitle: defaultTitle,
        sectionDescription: defaultDesc,
        tabs: [],
      }
    }

    const tabsData: unknown[] = Array.isArray(firstItem.tabs) ? firstItem.tabs : []

    const mappedTabs = tabsData.flatMap((rawTab, index): WhyGoForUsTab[] => {
      const tab = asRecord(rawTab)
      if (!tab) return []

      const mediaField = asRecord(tab.banner_media)
      const mediaData = asRecord(mediaField?.data) ?? mediaField
      const mediaAttributes = asRecord(mediaData?.attributes)
      const mediaUrl =
        typeof mediaAttributes?.url === "string"
          ? mediaAttributes.url
          : typeof mediaData?.url === "string"
            ? mediaData.url
            : ""

      return [{
        id: typeof tab.id === "number" ? tab.id : index,
        tabTitle: typeof tab.tab_title === "string" ? tab.tab_title : "",
        title: typeof tab.banner_title === "string" ? tab.banner_title : "",
        description:
          typeof tab.banner_description === "string" ? tab.banner_description : "",
        gifUrl: mediaUrl ? getOptimizedWhyMediaUrl(mediaUrl) : "",
      }]
    })

    return {
      sectionTitle: firstItem.section_title || defaultTitle,
      sectionDescription: firstItem.section_description || defaultDesc,
      tabs: mappedTabs,
    }
  } catch (error) {
    console.error("Error fetching WhyGoForUs data on server:", error)
    return null
  }
}
