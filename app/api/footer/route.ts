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
                        const label = (lnk.label || "").trim()
                        let rawUrl = (lnk.url || "").trim()

                        // If url is empty or just whitespace, treat as #
                        let href = rawUrl === "" ? "#" : rawUrl

                        // Clean up absolute URLs to relative if they point to the same domain
                        if (href.startsWith("https://schoolforschools.ai")) {
                            href = href.replace("https://schoolforschools.ai", "")
                            if (href === "") href = "/"
                        }

                        const labelLower = label.toLowerCase()
                        if (labelLower === "about us") {
                            href = "/about-us"
                        }

                        // SchoolsOS replaced the legacy AI Enabled ERP route.
                        // Always use the current route even if Strapi still returns the old URL.
                        if (labelLower === "ai enabled erp" || labelLower === "schoolsos") {
                            href = "/SchoolsOS"
                        }

                        if (href === "#") {
                            if (labelLower === "home") href = "/"
                            else if (labelLower === "about us") href = "/about-us"
                            else if (labelLower === "erp") href = "/erp"
                            else if (labelLower === "robotics-ai-stem" || labelLower.includes("robotics")) href = "/robotics-ai-stem"
                            else if (labelLower === "tech lab setup") href = "/tech-lab-setup"
                            else if (labelLower === "services") href = "/resources"
                            else if (labelLower === "blog & articles" || labelLower === "blog") href = "/blog"
                            else if (labelLower === "case studies") href = "/resources"
                            else if (labelLower === "careers") href = "/resources"
                            else if (labelLower === "privacy policy") href = "/privacy-policy"
                            else if (labelLower === "terms & conditions") href = "/terms-and-conditions"
                            else if (labelLower === "deletion policy" || labelLower.includes("deletion")) href = "/delete-account"
                            else if (labelLower.includes("@")) href = `mailto:${label}`
                            else if (label.replace(/[+\s()-]/g, "").match(/^\d+$/) && label.length >= 10) {
                                href = `tel:${label.replace(/\D/g, "")}`
                            }
                        }

                        return {
                            label: label,
                            href: href
                        }
                    })
                }
            })
        }

        const socialIconsList = Array.isArray(itemData.social_icons)
            ? itemData.social_icons
            : []

        return NextResponse.json({
            data: {
                description: itemData.description || "",
                copyrightText: itemData.copyright_text || "",
                logoUrl: getStrapiMediaUrl(itemData.logo?.data?.attributes?.url || itemData.logo?.url) || "",
                columns: mapColumns(itemData.footer),
                socialIcons: socialIconsList
                    .map((item: any) => ({
                        link: item.link || "#",
                        icon: getStrapiMediaUrl(item.icon?.url || item.icon?.data?.attributes?.url) || ""
                    }))
                    .filter((social: any) => social.icon !== "")
            }
        })
    } catch (error) {
        console.error('Error fetching Footer data:', error)
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 })
    }
}
