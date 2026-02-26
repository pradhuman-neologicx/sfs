import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[card][populate]=icon'
        const endpoint = `/api/teachers-focus-section?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data?.attributes || json.data

        const title = itemData.title || ""
        const description = itemData.description || ""
        const features = Array.isArray(itemData.card)
            ? itemData.card.map((c: any) => ({
                title: c.card_title || "",
                description: c.card_description || "",
                icon: getStrapiMediaUrl(c.icon?.data?.attributes?.url || c.icon?.url) || ""
            }))
            : []

        return NextResponse.json({
            data: {
                title,
                description,
                features
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Teachers Focus Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
