import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[Images_section][populate]=*'
        const endpoint = `/api/key-features-section?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data.attributes || json.data

        const images = Array.isArray(itemData.Images_section)
            ? itemData.Images_section.flatMap((section: any) => {
                const imgList = section.Images?.data || section.Images
                if (Array.isArray(imgList)) {
                    return imgList.map((img: any) => {
                        const imgAttributes = img.attributes || img
                        return {
                            url: getStrapiMediaUrl(imgAttributes?.url) || ""
                        }
                    })
                }
                return []
            })
            : []

        return NextResponse.json({
            data: {
                heading: itemData.Heading || "Key Features",
                description: itemData.Description || "",
                images: images
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Key Features Section data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
