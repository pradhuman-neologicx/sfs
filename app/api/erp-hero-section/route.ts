import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate=*'
        const endpoint = `/api/Erp-hero-section?${query}`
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

        // Get media URL handling both Strapi v4 response structures
        // Prioritize hero_video, then fallback to heroimage
        const videoUrl = itemData.hero_video?.data?.attributes?.url || itemData.hero_video?.url
        const mediaUrl = videoUrl || itemData.heroimage?.data?.attributes?.url || itemData.heroimage?.url

        return NextResponse.json({
            data: {
                heroimage: getStrapiMediaUrl(mediaUrl) || "",
                heroVideo: getStrapiMediaUrl(videoUrl) || ""
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching ERP Hero Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
