import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

function extractRichText(content: any): string {
    if (!content) return ""
    if (typeof content === "string") return content
    if (Array.isArray(content)) {
        return content
            .map((block: any) => {
                if (block?.children && Array.isArray(block.children)) {
                    return block.children
                        .map((child: any) => child?.text || "")
                        .join("")
                }
                return ""
            })
            .filter(Boolean)
            .join("\n")
    }
    return ""
}

export async function GET() {
    try {
        const query = 'populate[0]=Badge&populate[1]=Image&populate[2]=Icons.Icons'
        const endpoint = `/api/meet-sofistos?${query}`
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

        // Parse Image
        let imageUrl = ""
        if (Array.isArray(itemData.Image) && itemData.Image.length > 0) {
            imageUrl = getStrapiMediaUrl(itemData.Image[0]?.url || itemData.Image[0]?.attributes?.url)
        } else if (itemData.Image?.url || itemData.Image?.data?.attributes?.url) {
            imageUrl = getStrapiMediaUrl(itemData.Image?.data?.attributes?.url || itemData.Image?.url)
        }

        // Parse Badges
        const badges = Array.isArray(itemData.Badge)
            ? itemData.Badge.map((b: any) => b.Text || b.text || "").filter(Boolean)
            : []

        // Parse Icons
        const icons = Array.isArray(itemData.Icons)
            ? itemData.Icons.map((ic: any) => {
                const media = ic.Icons?.data?.attributes || ic.Icons
                return {
                    name: media?.name || "",
                    url: getStrapiMediaUrl(media?.url || "")
                }
            })
            : []

        return NextResponse.json({
            data: {
                heading: itemData.Heading || itemData.heading || "",
                description: extractRichText(itemData.Discription || itemData.discription),
                descriptionText: extractRichText(itemData.Discription_Text || itemData.discription_text),
                image: imageUrl,
                badges: badges,
                icons: icons
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            }
        })
    } catch (error) {
        console.error('Error fetching Meet Sofisto data:', error)
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
    }
}
