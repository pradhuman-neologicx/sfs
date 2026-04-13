import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate=*'
        const endpoint = `/api/robotics-ai-stem-request-demo?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data.attributes || json.data

        // Parse Blocks format
        const richText = itemData.Glassomorphic_card?.Detail_Text || []
        const categories: string[] = []
        let description = ""

        richText.forEach((block: any) => {
            if (block.type === 'list') {
                block.children.forEach((item: any) => {
                    if (item.children && item.children[0]) {
                        categories.push(item.children[0].text)
                    }
                })
            } else if (block.type === 'paragraph') {
                const text = block.children?.map((c: any) => c.text).join("")
                if (text && text.trim() !== "") {
                    description = text
                }
            }
        })

        // Image is an array in the response
        const imageObj = Array.isArray(itemData.Image) ? itemData.Image[0] : itemData.Image
        const imageUrl = getStrapiMediaUrl(imageObj?.url) || "/images/Robotic Rectangle.svg"

        const responseData = {
            imageUrl,
            categories: categories.length > 0 ? categories : [
                "STEM", "Robotics", "AI", "Machine Learning",
                "IoT", "Programming", "Design & Technology"
            ],
            description: description || "Schools encounter these terms often, but learning remains disconnected. Our program connects them into one structured system, so students understand how these concepts work in tandem.",
            buttonText: itemData.Glassomorphic_card?.button_text || "Request a Demo"
        }

        return NextResponse.json({
            data: responseData
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Request Demo data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
