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

        const features = Array.isArray(itemData.Images_section)
            ? itemData.Images_section.map((section: any) => {
                const imgList = section.Images?.data || section.Images
                let imageUrl = ""
                if (Array.isArray(imgList) && imgList.length > 0) {
                    const imgAttributes = imgList[0].attributes || imgList[0]
                    imageUrl = getStrapiMediaUrl(imgAttributes?.url) || ""
                } else if (imgList && !Array.isArray(imgList)) {
                    const imgAttributes = imgList.attributes || imgList
                    imageUrl = getStrapiMediaUrl(imgAttributes?.url) || ""
                }
                return {
                    url: imageUrl,
                    heading: section.Heading || "",
                    points: section.Points || []
                }
            })
            : []

        return NextResponse.json({
            data: {
                heading: itemData.Heading || "Key Features",
                description: itemData.Description || "",
                features: features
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
