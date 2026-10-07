import { NextResponse } from "next/server"
import { getWhyGoForUsData } from "@/lib/homepage-data"

export async function GET() {
    try {
        const data = await getWhyGoForUsData()
        if (!data) {
            return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 })
        }

        return NextResponse.json({ data }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            }
        })
    } catch (error) {
        console.error("Error fetching WhyGoForUs data from Strapi:", error)
        return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 })
    }
}
