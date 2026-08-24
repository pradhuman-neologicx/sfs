import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        // Manually build populate string since populate-deep plugin is erroring
        const query = "populate[tabs][populate][left_features][populate]=*&populate[tabs][populate][right_features][populate]=*&populate[tabs][populate][left_cards][populate]=*&populate[tabs][populate][right_cards][populate]=*&populate[tabs][populate][center_media][populate]=*"
        const endpoint = `/api/Solutions-for-schoolss?${query}`
        const json = await fetchStrapi(endpoint, {
            next: { revalidate: 300 }
        })

        if (!json?.data || (Array.isArray(json.data) && json.data.length === 0)) {
            return NextResponse.json({ data: null }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
                }
            })
        }

        // Strapi sometimes nests data under an `attributes` wrapper, and sometimes not (v4 vs v5)
        // For single types, it might just be the object itself or inside an array.
        const itemData = Array.isArray(json.data)
            ? (json.data[0]?.attributes || json.data[0])
            : (json.data?.attributes || json.data)

        if (!itemData) {
            return NextResponse.json({ data: null }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
                }
            })
        }

        // Helper to safely map repeatable feature items
        const mapFeatures = (featuresList: any[]) => {
            if (!Array.isArray(featuresList)) return []

            return featuresList.map((item: any) => {
                const strapiIcon = getStrapiMediaUrl(item.icon?.data?.attributes?.url || item.icon?.url)

                return {
                    title: item.title || "",
                    desc: item.description || "",
                    icon: strapiIcon || ""
                }
            })
        }

        // Helper to safely map floating images lists
        const mapCards = (cardsList: any[]) => {
            if (!Array.isArray(cardsList)) return []
            return cardsList.map((item: any) =>
                getStrapiMediaUrl(item.card_image?.data?.attributes?.url || item.card_image?.url)
            ).filter(Boolean) // Remove nulls/undefined urls
        }

        // Parse comma-separated tags string to array
        const parsedTags = itemData.tags
            ? itemData.tags.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag !== '')
            : []

        const mappedTabs = (itemData.tabs || []).map((tab: any, index: number) => ({
            id: tab.id || index.toString(),
            tabId: tab.tab_title?.toLowerCase().replace(/[^a-z0-9]/g, '') || `tab-${index}`, // Generates 'erp' or 'labs'
            tabTitle: tab.tab_title || `Tab ${index + 1}`,
            centerMedia: getStrapiMediaUrl(tab.center_media?.data?.attributes?.url || tab.center_media?.url),
            leftFeatures: mapFeatures(tab.left_features),
            rightFeatures: mapFeatures(tab.right_features),
            leftFloatingImages: mapCards(tab.left_cards),
            rightFloatingImages: mapCards(tab.right_cards)
        }))

        return NextResponse.json({
            data: {
                sectionTitle: itemData.section_title || '',
                sectionDescription: itemData.section_description || '',
                buttonText: itemData.button_text || '',
                tags: parsedTags,
                tabs: mappedTabs
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            }
        })

    } catch (error) {
        console.error('Error fetching Solutions For Schools data:', error)
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
    }
}
