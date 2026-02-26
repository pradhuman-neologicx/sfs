import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[0]=btn.icon&populate[1]=background_image'
        const endpoint = `/api/what-you-gain-section?${query}`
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

        // Map the repeatable 'btn' component (Gain_item)
        const items = Array.isArray(itemData.btn)
            ? itemData.btn.map((item: any) => ({
                title: item.item_title || "",
                icon: getStrapiMediaUrl(item.icon?.data?.attributes?.url || item.icon?.url) || ""
            }))
            : []

        return NextResponse.json({
            data: {
                title: itemData.title || "",
                backgroundImage: getStrapiMediaUrl(itemData.background_image?.data?.attributes?.url || itemData.background_image?.url) || "",
                items: items
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching What You Gain Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
