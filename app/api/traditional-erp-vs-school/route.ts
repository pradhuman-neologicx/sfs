import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const endpoint = '/api/traditional-erp-vs-schoolss?populate=*'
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

        const imageUrl = itemData.Image?.data?.attributes?.url || itemData.Image?.url

        return NextResponse.json({
            data: {
                image: getStrapiMediaUrl(imageUrl) || ""
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Traditional ERP vs School Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
