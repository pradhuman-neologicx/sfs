import { NextResponse } from 'next/server'
import { fetchStrapi } from '@/lib/strapi'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET() {
  try {
    const endpoint = '/api/blog-screen-intros?populate=*'
    const json = await fetchStrapi<any>(endpoint)

    if (!json || !json.data) {
      return NextResponse.json({ data: [] })
    }

    return NextResponse.json(json)
  } catch (error) {
    console.error('Error in /api/blog-intros route:', error)
    return NextResponse.json({ data: [], error: 'Failed to fetch blog screen intros' }, { status: 500 })
  }
}

