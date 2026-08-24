import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[cards][populate]=*';
        const endpoint = `/api/Sfs-erp-works-for-everyones?${query}`
        const json = await fetchStrapi(endpoint, {
            next: { revalidate: 300 }
        })

        if (!json?.data || (Array.isArray(json.data) && json.data.length === 0)) {
            return NextResponse.json({ data: null }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
                }
            })
        }

        const itemData = Array.isArray(json.data)
            ? (json.data[0]?.attributes || json.data[0])
            : (json.data?.attributes || json.data)

        if (!itemData) {
            return NextResponse.json({ data: null }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
                }
            })
        }

        const mapCards = (cardsList: any[]) => {
            if (!Array.isArray(cardsList)) return []
            return cardsList.map((item: any) => ({
                title: item.title || "",
                desc: item.description || "",
                button_text: item.button_text || "",
                illustration: getStrapiMediaUrl(item.image?.data?.attributes?.url || item.image?.url) || ""
            }))
        }

        return NextResponse.json({
            data: {
                sectionTitle: itemData.section_title || "",
                sectionDescription: itemData.section_description || "",
                cards: mapCards(itemData.cards)
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            }
        })
    } catch (error) {
        console.error('Error fetching SFS ERP Works For Everyone data:', error)
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
    }
}
