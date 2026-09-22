import { NextResponse } from 'next/server'
import { getStrapiHeaders, getStrapiUrl, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const url = getStrapiUrl('/api/fav-icons?populate=*')
        const headers = getStrapiHeaders()

        const res = await fetch(url, {
            headers: {
                ...headers,
                Accept: "application/json",
            },
            next: { revalidate: 300 } // Cache for 5 minutes
        })

        if (!res.ok) {
            console.error(`Strapi fav-icons error: ${res.status} ${res.statusText}`)
            return NextResponse.json({ data: null, faviconUrl: null }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=60',
                },
            })
        }

        const json = await res.json()
        const item = json?.data?.[0]
        const iconObj = Array.isArray(item?.FavIcon) ? item.FavIcon[0] : item?.FavIcon
        const faviconUrl = iconObj?.url ? getStrapiMediaUrl(iconObj.url) : null
        const mimeType = iconObj?.mime || undefined

        return NextResponse.json({
            data: json.data,
            faviconUrl,
            mimeType,
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching fav-icons:', error)
        return NextResponse.json({ data: null, faviconUrl: null }, {
            headers: {
                'Cache-Control': 'public, s-maxage=60',
            },
        })
    }
}
