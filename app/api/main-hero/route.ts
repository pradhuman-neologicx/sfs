import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiHeaders, getStrapiUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const url = getStrapiUrl('/api/hero-section?populate=*')
        const headers = getStrapiHeaders()

        const response = await fetch(url, {
            method: 'GET',
            headers,
            next: { revalidate: 300 } // Cache for 5 minutes
        })

        // If endpoint doesn't exist (404), return empty data instead of error
        if (response.status === 404) {
            console.warn('Hero section endpoint not found in Strapi, returning empty data')
            return NextResponse.json({ data: null }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
                },
            })
        }

        if (!response.ok) {
            console.error(`Strapi API error: ${response.status} ${response.statusText}`)
            // Return empty data for other errors too
            return NextResponse.json({ data: null }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=60',
                },
            })
        }

        const json = await response.json()

        return NextResponse.json(json, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        })
    } catch (error) {
        console.error('Error fetching main hero content:', error)
        // Return empty data instead of error
        return NextResponse.json({ data: null }, {
            headers: {
                'Cache-Control': 'public, s-maxage=60',
            },
        })
    }
}


