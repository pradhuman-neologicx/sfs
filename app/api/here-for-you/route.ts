import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[Cards][populate]=*'
        const endpoint = `/api/here-for-yous?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data || (Array.isArray(json.data) && json.data.length === 0)) {
            return NextResponse.json({ data: null })
        }

        const itemData = Array.isArray(json.data)
            ? (json.data[0]?.attributes || json.data[0])
            : (json.data?.attributes || json.data)

        if (!itemData) {
            return NextResponse.json({ data: null })
        }

        const mapCards = (cardsList: any[]) => {
            if (!Array.isArray(cardsList)) return []
            return cardsList.map((item: any, idx: number) => {
                const socialIconsList = Array.isArray(item.social_icons?.data)
                    ? item.social_icons.data
                    : Array.isArray(item.social_icons)
                        ? item.social_icons
                        : []

                return {
                    id: item.id || idx + 1,
                    name: item.name || "",
                    designation: item.designation || "",
                    description: item.description || "",
                    profile_image: getStrapiMediaUrl(item.profile_image?.data?.attributes?.url || item.profile_image?.url) || "",
                    social_icons: socialIconsList.map((icon: any) => getStrapiMediaUrl(icon?.attributes?.url || icon?.url) || "").filter((url: string) => url !== "")
                }
            })
        }

        return NextResponse.json({
            data: {
                sectionTitle: itemData.section_title || "",
                sectionDescription: itemData.section_description || "",
                cards: mapCards(itemData.Cards)
            }
        })
    } catch (error) {
        console.error('Error fetching Here For You data:', error)
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
    }
}
