import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate=*'
        const endpoint = `/api/robotics-ai-stem-partner-with-us?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data) {
            return NextResponse.json({ data: null }, { status: 200 })
        }

        const itemData = json.data.attributes || json.data

        // Parse Blocks format
        const richText = itemData.Detail_Text || []
        const paragraphs: string[] = []

        richText.forEach((block: any) => {
            if (block.type === 'paragraph') {
                const text = block.children?.map((c: any) => c.text).join("")
                if (text && text.trim() !== "") {
                    paragraphs.push(text)
                }
            }
        })

        const responseData = {
            heading: itemData.Heading_Text || "Partner With Us",
            paragraphs: paragraphs.length > 0 ? paragraphs : [
                "A \"full one-stop solution\" is a promise that many offer, but few truly take ownership of.",
                "Our goal is not to hand you a program and walk away. We don't want to give you a solution and make you responsible for sustaining it alone.",
                "We want to grow with you.",
                "Our approach is built on continuous collaboration, improving, adapting, and upgrading the program alongside your school as technology, your students' skills, as well as your needs evolve.",
                "We are not looking for a client. We are looking for a partnership where teachers feel supported, students feel inspired, and the school feels confident that we are here for the long term."
            ],
            imageUrl: getStrapiMediaUrl(itemData.Image?.url) || "/images/Robot Image.svg"
        }

        return NextResponse.json({
            data: responseData
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching Partner With Us data:', error)
        return NextResponse.json({ error: 'Failed to fetch data', data: null }, { status: 500 })
    }
}
