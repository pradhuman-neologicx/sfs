import { NextResponse } from 'next/server'
import { fetchStrapi } from '@/lib/strapi'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
    try {
        const json = await fetchStrapi<any>('/api/navbar?populate=*', {
            cache: 'no-store',
        })

        if (!json || !json.data) {
            console.warn('Navbar endpoint returned empty data from Strapi')
            return NextResponse.json({ data: null }, {
                headers: {
                    'Cache-Control': 'no-store, no-cache, must-revalidate',
                },
            })
        }

        return NextResponse.json(json, {
            headers: {
                'Cache-Control': 'no-store, no-cache, must-revalidate',
            },
        })
    } catch (error) {
        console.error('Error fetching navbar:', error)
        return NextResponse.json({ data: null }, {
            headers: {
                'Cache-Control': 'no-store, no-cache, must-revalidate',
            },
        })
    }
}

