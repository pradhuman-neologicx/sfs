import { NextResponse } from 'next/server'
import { fetchStrapi } from '@/lib/strapi'
import qs from 'qs'

export async function GET() {
    try {
        // Explicit deep population to ensure nested components and media are fetched
        const query = qs.stringify({
            populate: {
                Image: '*',
                DetailedCard: {
                    populate: {
                        Icon: '*',
                        Grade_Card: '*',
                        Detail_data: '*'
                    }
                }
            }
        }, { encodeValuesOnly: true })

        const endpoint = `/api/robotics-ai-stem-how-we-build-meaningful-learning?${query}`
        const json = await fetchStrapi(endpoint)

        console.log('Strapi Response for Meaningful Learning:', JSON.stringify(json, null, 2))

        if (!json?.data) {
            // Fallback to a simpler query if the complex one fails
            const fallbackJson = await fetchStrapi(`/api/robotics-ai-stem-how-we-build-meaningful-learning?populate=*`)
            if (fallbackJson?.data) {
                const data = Array.isArray(fallbackJson.data) ? fallbackJson.data[0] : fallbackJson.data
                return NextResponse.json({ data: data.attributes || data }, { status: 200 })
            }
            return NextResponse.json({ data: null }, { status: 200 })
        }

        // Handle both collection type (array) and single type (object)
        const data = Array.isArray(json.data) ? json.data[0] : json.data
        const itemData = data.attributes || data

        return NextResponse.json({
            data: itemData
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
