import { NextResponse } from 'next/server'
import { fetchStrapi, getStrapiMediaUrl } from '@/lib/strapi'

export async function GET() {
    try {
        const query = 'populate[footer][populate]=*&populate[logo][populate]=*&populate[social_icons][populate]=*'
        const endpoint = `/api/footers?${query}`
        const json = await fetchStrapi(endpoint)

        const itemData = Array.isArray(json?.data)
            ? (json.data[0]?.attributes || json.data[0])
            : (json?.data?.attributes || json?.data)

        const logoUrl = getStrapiMediaUrl(itemData?.logo?.data?.attributes?.url || itemData?.logo?.url) || "/images/logo.png"

        const socialIconsList = Array.isArray(itemData?.social_icons)
            ? itemData.social_icons
            : []

        // Formulated footer columns as per specification:
        // 1. Quick Links
        // 2. Legal Links
        // 3. Contact
        const quickLinks = [
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about-us" },
            { label: "SchoolsOS", href: "/SchoolsOS" },
            { label: "Robotics-AI-STEM", href: "/robotics-ai-stem" },
            { label: "Blog", href: "/blog" },
            { label: "Resources", href: "/resources" },
            { label: "Contact", href: "/contact" },
        ]

        const legalLinks = [
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Terms & Conditions", href: "/terms-and-conditions" },
            { label: "Account Deletion Policy", href: "/delete-account" },
        ]

        const contactLinks = [
            { label: "+91 9311898992", href: "tel:+919311898992" },
            { label: "info@schoolforschools.ai", href: "mailto:info@schoolforschools.ai" },
            {
                label: "Unit No.: SH/3F/03, 3rd Floor, Pacific Outlet Mall, Near Jasola Apollo Metro Station, Mathura Road, Delhi – 110025.",
                href: "#"
            },
        ]

        const columns = [
            { title: "Quick Links", links: quickLinks },
            { title: "Legal Links", links: legalLinks },
            { title: "Contact", links: contactLinks },
        ]

        return NextResponse.json({
            data: {
                description: "Transforming education through innovative technology solutions",
                copyrightText: itemData?.copyright_text || "© 2025 School For Schools. All rights reserved.",
                logoUrl: logoUrl,
                columns: columns,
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
        // Fallback default on error
        return NextResponse.json({
            data: {
                description: "Transforming education through innovative technology solutions",
                copyrightText: "© 2025 School For Schools. All rights reserved.",
                logoUrl: "/images/logo.png",
                columns: [
                    {
                        title: "Quick Links",
                        links: [
                            { label: "Home", href: "/" },
                            { label: "About Us", href: "/about-us" },
                            { label: "SchoolsOS", href: "/SchoolsOS" },
                            { label: "Robotics-AI-STEM", href: "/robotics-ai-stem" },
                            { label: "Blog", href: "/blog" },
                            { label: "Resources", href: "/resources" },
                            { label: "Contact", href: "/contact" },
                        ]
                    },
                    {
                        title: "Legal Links",
                        links: [
                            { label: "Privacy Policy", href: "/privacy-policy" },
                            { label: "Terms & Conditions", href: "/terms-and-conditions" },
                            { label: "Account Deletion Policy", href: "/delete-account" },
                        ]
                    },
                    {
                        title: "Contact",
                        links: [
                            { label: "+91 9311898992", href: "tel:+919311898992" },
                            { label: "info@schoolforschools.ai", href: "mailto:info@schoolforschools.ai" },
                            {
                                label: "Unit No.: SH/3F/03, 3rd Floor, Pacific Outlet Mall, Near Jasola Apollo Metro Station, Mathura Road, Delhi – 110025.",
                                href: "#"
                            },
                        ]
                    }
                ],
                socialIcons: []
            }
        })
    }
}
