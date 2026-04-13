import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[Card][populate]=*'
        const endpoint = `/api/robotics-ai-stem-card?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data.attributes || json.data

        const cards = (itemData.Card || []).map((card: any) => {
            let subtitle = ""
            const points: string[] = []

            const cardData = card.Card_Data || []
            cardData.forEach((block: any) => {
                if (block.type === 'paragraph') {
                    const text = block.children?.map((c: any) => c.text).join("")
                    if (text && text.trim() !== "") {
                        subtitle = text
                    }
                } else if (block.type === 'list') {
                    block.children.forEach((item: any) => {
                        if (item.children && item.children[0]) {
                            points.push(item.children[0].text)
                        }
                    })
                }
            })

            return {
                title: card.Heading,
                subtitle,
                points,
                footer: card.footer,
                image: getStrapiMediaUrl(card.Image?.url)
            }
        })

        return NextResponse.json({
            data: cards
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Robotics Cards data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
