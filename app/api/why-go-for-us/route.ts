import { NextResponse } from "next/server"
import { fetchStrapi, getStrapiMediaUrl } from "@/lib/strapi"

export async function GET() {
    try {
        const endpoint = "/api/why-go-for-uses?populate=tabs.banner_media"
        const json = await fetchStrapi(endpoint, {
            next: { revalidate: 300 }
        })

        const defaultTitle = "Why Go <span class=\"text-[#E05300]\">For</span> Us?"
        const defaultDesc = "We combine expertise in education with cutting-edge technology to <br class=\"hidden md:block\" />deliver solutions that truly make a difference."

        if (!json?.data || json.data.length === 0) {
            return NextResponse.json({
                data: {
                    sectionTitle: defaultTitle,
                    sectionDescription: defaultDesc,
                    tabs: []
                }
            }, {
                headers: {
                    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
                }
            })
        }

        // Support both API structures (v4 vs v5) where data might have attributes or be flattened
        const firstItem = Array.isArray(json.data)
            ? (json.data[0].attributes || json.data[0])
            : (json.data.attributes || json.data)

        const tabsData = firstItem.tabs || []

        // Map Strapi data to our frontend structure
        const mappedTabs = tabsData.map((tab: any) => {
            // Media URL handling
            const mediaData = tab.banner_media?.data?.attributes || tab.banner_media
            const mediaUrl = mediaData?.url

            return {
                id: tab.id,
                tabTitle: tab.tab_title || "",
                title: tab.banner_title || "",
                description: tab.banner_description || "",
                gifUrl: mediaUrl ? getStrapiMediaUrl(mediaUrl) : ""
            }
        })

        return NextResponse.json({
            data: {
                sectionTitle: firstItem.section_title || defaultTitle,
                sectionDescription: firstItem.section_description || defaultDesc,
                tabs: mappedTabs
            }
        }, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            }
        })
    } catch (error) {
        console.error("Error fetching WhyGoForUs data from Strapi:", error)
        return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 })
    }
}
