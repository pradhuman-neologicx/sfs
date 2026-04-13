import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate=*'
        const endpoint = `/api/robotics-ai-stem-what-to-expect-section?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data.attributes || json.data

        // Extract points from Strapi Blocks format
        const points = (itemData.Points || []).flatMap((block: any) => {
            if (block.type === 'list') {
                return block.children.map((item: any) =>
                    item.children.map((child: any) => child.text).join('')
                )
            }
            return [];
        });

        const responseData = {
            heading: itemData.Heading,
            description: itemData.Description,
            points: points,
            imageUrl: getStrapiMediaUrl(itemData.Image?.url) || "/images/wht we expect section.svg"
        }

        return NextResponse.json({
            data: responseData
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching What to Expect data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
