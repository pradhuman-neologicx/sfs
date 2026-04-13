import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[steps][populate]=*'
        const endpoint = `/api/how-we-do-it?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data.attributes || json.data

        const steps = (itemData.steps || []).map((step: any) => ({
            title: step.Title,
            icon: getStrapiMediaUrl(step.Icon?.url),
            image: getStrapiMediaUrl(step.banner_image?.url)
        }))

        const responseData = {
            heading: itemData.Heading_Text || "How We Do It",
            description: itemData.Description || "Our Collaborative Journey",
            steps
        }

        return NextResponse.json({
            data: responseData
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching How We Do It data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
