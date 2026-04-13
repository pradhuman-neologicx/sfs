import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate=*'
        const endpoint = `/api/robotics-ai-stem-hero-section?${query}`
        const json = await fetchStrapi(endpoint)

        const itemData = Array.isArray(json.data)
            ? (json.data[0]?.attributes || json.data[0])
            : (json.data?.attributes || json.data)

        if (!itemData) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const mediaUrl = itemData.heroimage?.data?.attributes?.url || itemData.heroimage?.url

        const responseData = {
            heroimage: getStrapiMediaUrl(mediaUrl) || "/images/Robotic Hero Page.svg"
        }

        return NextResponse.json({
            data: responseData
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Robotics Hero data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
