import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[footer][populate]=*&populate[logo][populate]=*&populate[social_icons][populate]=*'
        const endpoint = `/api/footers?${query}`
        const json = await fetchStrapi(endpoint)

        if (!json?.data || (Array.isArray(json.data) && json.data.length === 0)) {
            return NextResponse.json({ data: null })
        }

        const itemData = Array.isArray(json.data)
            ? (json.data[0]?.attributes || json.data[0])
            : (json.data?.attributes || json.data)

        if (!itemData) {
            return NextResponse.json({ data: null })
        }

        const mapColumns = (footerList: any[]) => {
            if (!Array.isArray(footerList)) return []
            return footerList.map((col: any) => {
                const links = Array.isArray(col.Footerlink) ? col.Footerlink : []
                return {
                    title: col.title || "",
                    links: links.map((lnk: any) => {
                        const label = lnk.footerlink || ""
                        let href = "#"

                        const resourceLabels = ["Resources", "Services", "Blog & Articles", "Case Studies", "Careers", "About Us"]
                        if (resourceLabels.some(r => label.toLowerCase() === r.toLowerCase())) {
                            href = "/resources"
                        } else if (label.includes('@')) {
                            href = `mailto:${label}`
                        } else if (label.match(/^[\d\s()+-]+$/)) {
                            href = `tel:${label.replace(/\D/g, '')}`
                        }

                        return {
                            label: label,
                            href: href
                        }
                    })
                }
            })
        }

        const socialIconsList = Array.isArray(itemData.social_icons?.data)
            ? itemData.social_icons.data
            : Array.isArray(itemData.social_icons)
                ? itemData.social_icons
                : []

        return NextResponse.json({
            data: {
                description: itemData.description || "",
                copyrightText: itemData.copyright_text || "",
                logoUrl: getStrapiMediaUrl(itemData.logo?.data?.attributes?.url || itemData.logo?.url) || "",
                columns: mapColumns(itemData.footer),
                socialIcons: socialIconsList
                    .map((icon: any) => getStrapiMediaUrl(icon?.attributes?.url || icon?.url) || "")
                    .filter(Boolean)
            }
        })
    } catch (error) {
        console.error('Error fetching Footer data:', error)
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
    }
}
