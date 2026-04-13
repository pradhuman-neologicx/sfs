import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[CorePrinciple_Card][populate]=*'
        const endpoint = `/api/core-principles-section?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data.attributes || json.data

        const principles = (itemData.CorePrinciple_Card || []).map((card: any) => ({
            id: card.id,
            title: card.Title,
            description: card.Discription, // Strapi has 'Discription' with a typo
            icon: getStrapiMediaUrl(card.Icon?.url) || "/images/Core Principles.svg"
        }))

        return NextResponse.json({
            data: principles
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Core Principles data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
