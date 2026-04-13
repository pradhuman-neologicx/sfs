import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate=*'
        const endpoint = `/api/robotics-ai-stem-curriculum-different?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data.attributes || json.data

        // Extract list items from KeyFeatures markdown
        const keyFeaturesText = itemData.KeyFeatures || ""
        const features = keyFeaturesText
            .split('\n')
            .filter((line: string) => line.trim().startsWith('- '))
            .map((line: string) => line.trim().substring(2))

        const responseData = {
            heading: itemData.Heading,
            description: itemData.Description,
            features: features,
            featureTitle: keyFeaturesText.split('\n')[0].trim(), // Assuming the first line is the title "Key differentiators"
            imageUrl: getStrapiMediaUrl(itemData.Image?.url) || "/images/Curriculum Different.svg"
        }

        return NextResponse.json({
            data: responseData
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Curriculum Different data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
