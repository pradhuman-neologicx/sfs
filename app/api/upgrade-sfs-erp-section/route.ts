import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        const query = 'populate=*'
        const endpoint = `/api/upgrade-sfs-erp-section?${query}`
        const json = await fetchStrapi(endpoint, { cache: 'no-store' })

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
        const mediaUrl = itemData.section_image?.data?.attributes?.url || itemData.section_image?.url

        return NextResponse.json({
            data: {
                title: itemData.title || "",
                description: itemData.description || "",
                section_image: getStrapiMediaUrl(mediaUrl) || "",
                detail: itemData.Detail ?? itemData.detail ?? ""
            }
        }, {
            headers: {
                'Cache-Control': 'no-store, max-age=0',
            },
        })
    } catch (error) {
        console.error('Error fetching Upgrade SFS ERP Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
