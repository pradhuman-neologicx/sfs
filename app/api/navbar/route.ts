import { NextResponse } from 'next/server'
import { getStrapiHeaders, getStrapiUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const url = getStrapiUrl('/api/navbar?populate=*')
        const headers = getStrapiHeaders()

        const res = await fetch(url, {
            headers: {
                ...headers,
                Accept: "application/json",
            },
            next: { revalidate: 300 } // Cache for 5 minutes — navbar rarely changes
        })

        // If endpoint doesn't exist (404), return empty data instead of error
        if (res.status === 404) {
            console.warn('Navbar endpoint not found in Strapi, returning empty data')
            return NextResponse.json({ data: null }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
                },
            })
        }

        if (!res.ok) {
            console.error(`Strapi navbar API error: ${res.status} ${res.statusText}`)
            // Return empty data for other errors too
            return NextResponse.json({ data: null }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=60',
                },
            })
        }

        const json = await res.json()

        return NextResponse.json(json, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching navbar:', error)
        // Return empty data instead of error
        return NextResponse.json({ data: null }, {
            headers: {
                'Cache-Control': 'public, s-maxage=60',
            },
        })
    }
}
