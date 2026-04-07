import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[Image][populate]=*&populate[Card][populate]=*'
        const endpoint = `/api/manages-it-all?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data || (Array.isArray(json.data) && json.data.length === 0)) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = Array.isArray(json.data)
            ? (json.data[0]?.attributes || json.data[0])
            : (json.data?.attributes || json.data)

        if (!itemData) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const cards = Array.isArray(itemData.Card)
            ? itemData.Card.map((card: any) => ({
                id: card.id,
                title: card.Heading_Text || "",
                features: card.Features?.map((f: any) => f.text?.trim()) || []
            }))
            : []

        return NextResponse.json({
            data: {
                title: itemData.Title || "",
                description: itemData.Description || "",
                image: getStrapiMediaUrl(itemData.Image?.data?.attributes?.url || itemData.Image?.url) || "",
                cards: cards
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Manages It All Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
