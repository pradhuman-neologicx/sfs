import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[button][populate]=Icon'
        const endpoint = `/api/focus-button-section?${query}`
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

        // Map the repeatable 'button' component
        const buttons = Array.isArray(itemData.button)
            ? itemData.button.map((btn: any) => ({
                title: btn.title || "",
                icon: getStrapiMediaUrl(btn.Icon?.data?.attributes?.url || btn.Icon?.url) || ""
            }))
            : []

        return NextResponse.json({
            data: {
                buttons
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Focus Button Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
