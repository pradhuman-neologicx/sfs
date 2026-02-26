import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[points][populate]=*'
        const endpoint = `/api/who-its-for-section?${query}`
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

        // Map the repeatable 'points' component (Target_group)
        const points = Array.isArray(itemData.points)
            ? itemData.points.map((item: any) => ({
                name: item.name || "",
                icon: getStrapiMediaUrl(item.icon?.data?.attributes?.url || item.icon?.url) || ""
            }))
            : []

        return NextResponse.json({
            data: {
                title: itemData.title || "",
                points: points
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Who Its For Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
