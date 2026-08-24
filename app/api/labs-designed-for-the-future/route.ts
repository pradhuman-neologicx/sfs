import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[rows][populate]=*&populate[right_image][populate]=*'
        const endpoint = `/api/labs-designed-for-the-futures?${query}`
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

        const mapRows = (rowsList: any[]) => {
            if (!Array.isArray(rowsList)) return []
            return rowsList.map((item: any) => ({
                title: item.title || "",
                desc: item.description || "",
                icon: getStrapiMediaUrl(item.icon?.data?.attributes?.url || item.icon?.url) || ""
            }))
        }

        return NextResponse.json({
            data: {
                sectionTitle: itemData.section_title || "",
                sectionDescription: itemData.section_description || "",
                rightImage: getStrapiMediaUrl(itemData.right_image?.data?.attributes?.url || itemData.right_image?.url) || "",
                stages: mapRows(itemData.rows)
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            }
        })
    } catch (error) {
        console.error('Error fetching Labs Designed For The Future data:', error)
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
    }
}
