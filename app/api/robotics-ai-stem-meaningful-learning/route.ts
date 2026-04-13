import { NextResponse } from 'next/server'
import { fetchStrapi } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate=*'
        const endpoint = `/api/robotics-ai-stem-meaningful-learning?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data.attributes || json.data

        // Detail_Text is a markdown string. We can split it by double newlines if needed,
        // but the component seems to expect a specific structure.
        // Let's just return the raw text and parse it in the component if needed.

        const responseData = {
            heading: itemData.Heading_Text || "How We Build Meaningful Learning",
            description: itemData.Description || "The curriculum is designed for students, teachers, and the school together.",
            detailText: itemData.Detail_Text || ""
        }

        return NextResponse.json({
            data: responseData
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Meaningful Learning data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
