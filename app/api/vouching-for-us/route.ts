import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[cards][populate]=*'
        const endpoint = `/api/vouching-for-uses?${query}`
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

        const mapCards = (cardsList: any[]) => {
            if (!Array.isArray(cardsList)) return []
            return cardsList.map((item: any, idx: number) => ({
                id: item.id || idx + 1,
                name: item.name || "",
                quote: item.description || "",
                designation: item.Designation || item.designation || "",
                branch: item.Branch || item.branch || "",
                image: getStrapiMediaUrl(item.profile_image?.data?.attributes?.url || item.profile_image?.url) || ""
            }))
        }

        return NextResponse.json({
            data: {
                sectionTitle: itemData.section_title || "",
                sectionDescription: itemData.section_description || "",
                testimonials: mapCards(itemData.cards)
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            }
        })
    } catch (error) {
        console.error('Error fetching Vouching For Us data:', error)
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
    }
}
