"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface QuickLink {
    label: string
    href: string
}

interface ContactItem {
    svg: string
    text: string
    link: string | null
}

interface SocialIcon {
    name: string
    svg: string
    link?: string | null
}

const FOOTER_DATA = {
    quickLinks: {
        data: [{
            heading: "Quick Links",
            list1: "Home", list1_link: "/",
            list2: "About Us", list2_link: "#",
            list3: "ERP", list3_link: "#",
            list4: "Tech Lab Setup", list4_link: "#",
        }]
    },
    resources: {
        data: [{
            heading: "Resources",
            resource1: "Services", resource1_link: "#",
            resource2: "Blog & Articles", resource2_link: "#",
            resource3: "Case Studies", resource3_link: "#",
            resource4: "Careers", resource4_link: "#",
        }]
    },
    contact: {
        data: [{
            heading: "Contact",
            email: "info@schoolforschools.com",
            email_svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail w-4 h-4 text-[#F48120] mt-0.5 shrink-0"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
            email_link: "mailto:info@schoolforschools.com",
            phone: "(123) 567-890",
            phone_svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone w-4 h-4 text-[#F48120] mt-0.5 shrink-0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
            phone_link: "tel:123567890",
            address: "123 Education Street, Tech City, TC 1234",
            address_svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin w-4 h-4 text-[#F48120] mt-0.5 shrink-0"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
            address_link: null
        }]
    },
    logoTag: {
        data: {
            tag_line: "Transforming education through innovative technology solutions"
        }
    },
    privacy: {
        data: {
            privacy_policy: "Privacy Policy Terms of Use Refund Policy"
        }
    },
    socialIcons: {
        data: [
            {
                company_name: "Facebook",
                company_svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.20001 21.5701H5.81C2.6 21.5701 0 18.96 0 15.76V5.81006C0 2.60006 2.61 0 5.81 0H15.76C18.97 0 21.57 2.61006 21.57 5.81006V15.76C21.57 18.97 18.96 21.5701 15.76 21.5701H12.33L10.67 21.1599L9.20001 21.5701ZM12.45 20.8599H15.75C18.56 20.8599 20.85 18.57 20.85 15.76V5.81006C20.85 3.00006 18.56 0.709961 15.75 0.709961H5.79999C2.98999 0.709961 0.700012 3.00006 0.700012 5.81006V15.76C0.700012 18.57 2.98999 20.8599 5.79999 20.8599H9.09003L10.64 20.4199L12.44 20.8599H12.45ZM14.84 14.1399L15.3 11.1199H12.41V9.15991C12.41 8.33991 12.81 7.53003 14.11 7.53003H15.43V4.95996C15.43 4.95996 14.24 4.76001 13.1 4.76001C10.72 4.76001 9.15997 6.20007 9.15997 8.82007V11.1199H6.51001V14.1399H9.15997V21.21H12.42V14.1399H14.85H14.84Z" fill="white"/></svg>`,
                company_link: "#"
            },
            {
                company_name: "X",
                company_svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.76 21.5701H5.81C2.6 21.5701 0 18.96 0 15.76V5.81006C0 2.60006 2.61 0 5.81 0H15.76C18.97 0 21.57 2.61006 21.57 5.81006V15.76C21.57 18.97 18.96 21.5701 15.76 21.5701ZM5.81 0.699951C3 0.699951 0.710022 2.99005 0.710022 5.80005V15.75C0.710022 18.56 3 20.8501 5.81 20.8501H15.76C18.57 20.8501 20.86 18.56 20.86 15.75V5.80005C20.86 2.99005 18.57 0.699951 15.76 0.699951H5.81Z" fill="white"/><path d="M13.9201 15.77H15.0601L7.72009 5.71997H6.50006L13.9201 15.77ZM14.6401 4.52002H16.6901L12.2101 9.82007L17.4801 17.04H13.3501L10.1201 12.6599L6.4201 17.04H4.37006L9.1601 11.3699L4.1001 4.52002H8.33008L11.2501 8.52002L14.6301 4.52002H14.6401Z" fill="white"/></svg>`,
                company_link: "#"
            },
            {
                company_name: "LinkedIn",
                company_svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.7599 21.5701H5.81C2.6 21.5701 0 18.96 0 15.76V5.81006C0 2.60006 2.61 0 5.81 0H15.7599C18.9699 0 21.5699 2.61006 21.5699 5.81006V15.76C21.5699 18.97 18.9599 21.5701 15.7599 21.5701ZM5.81995 0.699951C3.00995 0.699951 0.719971 2.99005 0.719971 5.80005V15.75C0.719971 18.56 3.00995 20.8501 5.81995 20.8501H15.77C18.58 20.8501 20.87 18.56 20.87 15.75V5.80005C20.87 2.99005 18.58 0.699951 15.77 0.699951H5.81995ZM6.07996 9.1499H8.09998V15.6399H6.07996V9.1499ZM7.08997 5.91992C7.73997 5.91992 8.25995 6.44009 8.25995 7.09009C8.25995 7.74009 7.73997 8.26001 7.08997 8.26001C6.43997 8.26001 5.91998 7.74009 5.91998 7.09009C5.91998 6.44009 6.43997 5.91992 7.08997 5.91992ZM9.37 15.6399H11.39V12.4299C11.39 11.5799 11.55 10.76 12.6 10.76C13.65 10.76 13.65 11.73 13.65 12.48V15.6399H15.67V12.0801C15.67 10.3301 15.29 8.98999 13.25 8.98999C12.27 8.98999 11.61 9.53004 11.34 10.04H11.31V9.1499H9.38V15.6399H9.37Z" fill="white"/></svg>`,
                company_link: "#"
            },
            {
                company_name: "Instagram",
                company_svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.12 7.53003C15.12 7.93003 14.8 8.25 14.4 8.25C14 8.25 13.68 7.93003 13.68 7.53003C13.68 7.13003 14 6.81006 14.4 6.81006C14.8 6.81006 15.12 7.13003 15.12 7.53003ZM14.23 10.75C14.23 12.41 12.88 13.76 11.22 13.76C9.55997 13.76 8.20996 12.41 8.20996 10.75C8.20996 9.09 9.55997 7.73999 11.22 7.73999C12.88 7.73999 14.23 9.09 14.23 10.75ZM13.14 10.75C13.14 9.69 12.27 8.82007 11.21 8.82007C10.15 8.82007 9.27997 9.69 9.27997 10.75C9.27997 11.81 10.15 12.6799 11.21 12.6799C12.27 12.6799 13.14 11.81 13.14 10.75ZM17.28 13.1899V8.31006C17.28 6.28006 15.63 4.63989 13.61 4.63989H8.72998C6.69998 4.63989 5.06 6.29006 5.06 8.31006V13.1899C5.06 15.2199 6.70998 16.8601 8.72998 16.8601H13.61C15.64 16.8601 17.28 15.2099 17.28 13.1899ZM13.61 5.78003C15 5.78003 16.13 6.91005 16.13 8.30005V13.1799C16.13 14.5699 15 15.7 13.61 15.7H8.72998C7.33998 15.7 6.20996 14.5699 6.20996 13.1799V8.30005C6.20996 6.91005 7.33998 5.78003 8.72998 5.78003H13.61ZM21.57 15.76V5.81006C21.57 2.60006 18.96 0 15.76 0H5.81C2.6 0 0 2.61006 0 5.81006V15.76C0 18.97 2.61 21.5701 5.81 21.5701H15.76C18.97 21.5701 21.57 18.96 21.57 15.76ZM15.75 0.709961C18.56 0.709961 20.85 3.00006 20.85 5.81006V15.76C20.85 18.57 18.56 20.8601 15.75 20.8601H5.79999C2.98999 20.8601 0.700012 18.57 0.700012 15.76V5.81006C0.700012 3.00006 2.98999 0.709961 5.79999 0.709961H15.75Z" fill="white"/></svg>`,
                company_link: "#"
            },
            {
                company_name: "Whatsapp",
                company_svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.10999 16.53L5.97998 13.29C5.48998 12.4 5.22998 11.4099 5.22998 10.3999C5.22998 7.0999 7.91997 4.40991 11.22 4.40991C14.52 4.40991 17.21 7.0999 17.21 10.3999C17.21 13.6999 14.52 16.3899 11.22 16.3899C10.23 16.3899 9.25 16.1399 8.37 15.6599L5.10999 16.53ZM8.53998 14.4399L8.75 14.5601C9.5 15.0101 10.36 15.25 11.23 15.25C13.91 15.25 16.09 13.0699 16.09 10.3899C16.09 7.70989 13.91 5.53003 11.23 5.53003C8.54998 5.53003 6.37 7.70989 6.37 10.3899C6.37 11.2699 6.62002 12.1499 7.08002 12.9099L7.20996 13.1199L6.71997 14.9299L8.53998 14.4399ZM13.45 11.22C13.2 11.07 12.88 10.91 12.59 11.03C12.37 11.12 12.22 11.4699 12.08 11.6499C12.01 11.7399 11.92 11.76 11.8 11.71C10.96 11.38 10.32 10.82 9.85999 10.05C9.77999 9.93005 9.80001 9.83998 9.89001 9.72998C10.03 9.56998 10.2 9.37991 10.24 9.15991C10.28 8.93991 10.17 8.67998 10.08 8.47998C9.96002 8.22998 9.83002 7.86998 9.58002 7.72998C9.35002 7.59998 9.03997 7.67009 8.83997 7.84009C8.47997 8.13009 8.31001 8.59004 8.32001 9.04004C8.32001 9.17004 8.34 9.29992 8.37 9.41992C8.43999 9.71992 8.57998 10 8.72998 10.26C8.84998 10.46 8.96999 10.6501 9.10999 10.8401C9.55999 11.4501 10.11 11.9799 10.76 12.3699C11.08 12.5699 11.43 12.7401 11.79 12.8601C12.19 12.9901 12.55 13.13 12.99 13.05C13.45 12.96 13.89 12.68 14.08 12.24C14.13 12.11 14.16 11.9701 14.13 11.8301C14.07 11.5501 13.68 11.38 13.45 11.24V11.22ZM15.76 21.5701H5.81C2.6 21.5701 0 18.96 0 15.76V5.81006C0 2.60006 2.61 0 5.81 0H15.76C18.97 0 21.57 2.61006 21.57 5.81006V15.76C21.57 18.97 18.96 21.5701 15.76 21.5701ZM5.82001 0.699951C3.01001 0.699951 0.719971 2.99005 0.719971 5.80005V15.75C0.719971 18.56 3.01001 20.8501 5.82001 20.8501H15.77C18.58 20.8501 20.87 18.56 20.87 15.75V5.80005C20.87 2.99005 18.58 0.699951 15.77 0.699951H5.82001Z" fill="white"/></svg>`,
                company_link: "#"
            },
            {
                company_name: "Youtube",
                company_svg: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.82 9.20996C16.82 7.82996 15.7 6.70996 14.32 6.70996H7.91998C6.53998 6.70996 5.41998 7.82996 5.41998 9.20996V12.1899C5.41998 13.5699 6.53998 14.6899 7.91998 14.6899H14.32C15.7 14.6899 16.82 13.5699 16.82 12.1899V9.20996ZM13.06 10.9199L10.19 12.3401C10.08 12.4001 9.69 12.3199 9.69 12.1899V9.27002C9.69 9.14002 10.08 9.05987 10.19 9.11987L12.94 10.6199C13.06 10.6899 13.18 10.8499 13.06 10.9199ZM15.76 21.5701H5.81C2.6 21.5701 0 18.96 0 15.76V5.81006C0 2.60006 2.61 0 5.81 0H15.76C18.97 0 21.57 2.61006 21.57 5.81006V15.76C21.57 18.97 18.96 21.5701 15.76 21.5701ZM5.82001 0.699951C3.01001 0.699951 0.720032 2.99005 0.720032 5.80005V15.75C0.720032 18.56 3.01001 20.8501 5.82001 20.8501H15.77C18.58 20.8501 20.87 18.56 20.87 15.75V5.80005C20.87 2.99005 18.58 0.699951 15.77 0.699951H5.82001Z" fill="white"/></svg>`,
                company_link: "#"
            }
        ]
    },
    logo: {
        data: {
            logo: {
                url: "/images/footer-logo.svg"
            }
        }
    }
}

export default function Footer() {
    const [logoUrl, setLogoUrl] = useState("")
    const [quickLinks, setQuickLinks] = useState<QuickLink[]>([])
    const [quickLinksHeading, setQuickLinksHeading] = useState("Quick Links")
    const [resourcesLinks, setResourcesLinks] = useState<QuickLink[]>([])
    const [resourcesHeading, setResourcesHeading] = useState("Resources")
    const [contactHeading, setContactHeading] = useState("Contact")
    const [contactItems, setContactItems] = useState<ContactItem[]>([])
    const [tagline, setTagline] = useState("Transforming education through innovative technology solutions.")
    const [copyright, setCopyright] = useState("© 2025 School For Schools. All rights reserved.")
    const [privacyPolicy, setPrivacyPolicy] = useState("")
    const [socialIcons, setSocialIcons] = useState<SocialIcon[]>([])

    useEffect(() => {
        const loadFooterData = async () => {
            try {
                // Use Next.js API route instead of direct Strapi calls
                // const res = await fetch("/api/footer", {
                //     headers: { Accept: "application/json" },
                // })
                // if (!res.ok) {
                //     throw new Error(`Footer API status ${res.status}`)
                // }
                // const data = await res.json()
                const data = FOOTER_DATA as any

                // Load Quick Links
                if (data.quickLinks) {
                    const json = data.quickLinks
                    const items = Array.isArray(json?.data) ? json.data : []
                    if (items.length > 0) {
                        const item = items[0]
                        const attrs = item?.attributes || item || {}
                        if (attrs.heading) setQuickLinksHeading(attrs.heading)
                        const links: QuickLink[] = []
                        let index = 1
                        while (true) {
                            const labelKey = `list${index}` as keyof typeof attrs
                            const linkKey = `list${index}_link` as keyof typeof attrs
                            const label = attrs[labelKey]
                            const href = attrs[linkKey]
                            if (!label || !href) break
                            links.push({ label: String(label), href: String(href) })
                            index++
                        }
                        if (links.length > 0) setQuickLinks(links)
                    }
                }

                // Load Resources Links
                if (data.resources) {
                    const json = data.resources
                    const items = Array.isArray(json?.data) ? json.data : []
                    if (items.length > 0) {
                        const item = items[0]
                        const attrs = item?.attributes || item || {}
                        if (attrs.heading) setResourcesHeading(attrs.heading)
                        const links: QuickLink[] = []
                        let index = 1
                        while (true) {
                            const labelKey = `resource${index}` as keyof typeof attrs
                            const linkKey = `resource${index}_link` as keyof typeof attrs
                            const label = attrs[labelKey]
                            const href = attrs[linkKey]
                            if (!label || !href) break
                            links.push({ label: String(label), href: String(href) })
                            index++
                        }
                        if (links.length > 0) setResourcesLinks(links)
                    }
                }

                // Load Contact Links
                if (data.contact) {
                    const json = data.contact
                    const items = Array.isArray(json?.data) ? json.data : []
                    if (items.length > 0) {
                        const item = items[0]
                        const attrs = item?.attributes || item || {}
                        if (attrs.heading) setContactHeading(attrs.heading)
                        const contacts: ContactItem[] = []
                        if (attrs.phone && attrs.phone_svg) {
                            contacts.push({
                                svg: attrs.phone_svg,
                                text: attrs.phone,
                                link: attrs.phone_link || `tel:${attrs.phone.replace(/\D/g, '')}`,
                            })
                        }
                        if (attrs.email && attrs.email_svg) {
                            contacts.push({
                                svg: attrs.email_svg,
                                text: attrs.email,
                                link: attrs.email_link || `mailto:${attrs.email}`,
                            })
                        }
                        if (attrs.address && attrs.address_svg) {
                            contacts.push({
                                svg: attrs.address_svg,
                                text: attrs.address,
                                link: attrs.address_link || null,
                            })
                        }
                        if (contacts.length > 0) setContactItems(contacts)
                    }
                }

                // Load Tagline
                if (data.logoTag) {
                    const json = data.logoTag
                    const item = json?.data
                    if (item) {
                        const attrs = item?.attributes || item || {}
                        const taglineText = attrs?.tag_line || attrs?.tagline || ""
                        if (taglineText) setTagline(taglineText)
                    }
                }

                // Load Privacy Policy
                if (data.privacy) {
                    const json = data.privacy
                    const item = json?.data
                    if (item) {
                        const attrs = item?.attributes || item || {}
                        const privacyText = attrs?.privacy_policy || ""
                        if (privacyText) setPrivacyPolicy(privacyText)
                    }
                }

                // Load Social Icons
                if (data.socialIcons) {
                    const json = data.socialIcons
                    const items = Array.isArray(json?.data) ? json.data : []
                    const icons: SocialIcon[] = items.map((item: any) => {
                        const attrs = item?.attributes || item || {}
                        return {
                            name: attrs?.company_name || "",
                            svg: attrs?.company_svg || "",
                            link: attrs?.company_link || null,
                        }
                    }).filter((icon: SocialIcon) => icon.name && icon.svg)
                    if (icons.length > 0) setSocialIcons(icons)
                }

                // Load Logo
                if (data.logo) {
                    const json = data.logo
                    const logoData = json?.data?.logo || json?.data?.attributes?.logo?.data || json?.data?.attributes?.logo
                    if (logoData) {
                        const logo = Array.isArray(logoData) ? logoData[0] : logoData
                        const logoObj = logo?.attributes || logo
                        const url =
                            logoObj?.url ||
                            logoObj?.formats?.small?.url ||
                            logoObj?.formats?.thumbnail?.url ||
                            logoObj?.formats?.medium?.url ||
                            logoObj?.formats?.large?.url ||
                            ""
                        if (url) {
                            if (url.startsWith("/images/")) {
                                setLogoUrl(url)
                            } else {
                                // Ensure HTTPS to prevent Mixed Content errors
                                const absolute = ensureHttpsImageUrl(url)
                                setLogoUrl(absolute)
                            }
                        }
                    }
                }
            } catch (err) {
                console.error("Failed to load footer data:", err)
            }
        }
        loadFooterData()
    }, [])

    return (
        <footer className="w-full bg-[#231F20] text-white py-10 lg:py-14 px-6 md:px-8">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-10">

                {/* Column 1: Logo & Description */}
                <div className="flex flex-col items-start gap-4">
                    {logoUrl && (
                        <div className="relative w-auto" style={{ minHeight: "32px" }}>
                            <Image
                                src={logoUrl}
                                alt="School For Schools"
                                width={200}
                                height={48}
                                className="h-10 lg:h-12 object-contain"
                                style={{ width: "auto", maxWidth: "200px" }}
                            />
                        </div>
                    )}
                    <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
                        {tagline}
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                {quickLinks.length > 0 && (
                    <div className="flex flex-col gap-4">
                        <h3 className="text-sm font-semibold text-[#DDC28B] uppercase tracking-wider">
                            {quickLinksHeading}
                        </h3>
                        <ul className="flex flex-col gap-2">
                            {quickLinks.map((link, index) => (
                                <li key={`${link.label}-${index}`}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 text-sm hover:text-[#F48120] transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Column 3: Resources */}
                {resourcesLinks.length > 0 && (
                    <div className="flex flex-col gap-4">
                        <h3 className="text-sm font-semibold text-[#DDC28B] uppercase tracking-wider">
                            {resourcesHeading}
                        </h3>
                        <ul className="flex flex-col gap-2">
                            {resourcesLinks.map((link, index) => (
                                <li key={`${link.label}-${index}`}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 text-sm hover:text-[#F48120] transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Column 4: Contact */}
                {contactItems.length > 0 && (
                    <div className="flex flex-col gap-4">
                        <h3 className="text-sm font-semibold text-[#DDC28B] uppercase tracking-wider">
                            {contactHeading}
                        </h3>
                        <ul className="flex flex-col gap-3">
                            {contactItems.map((contact, index) => (
                                <li key={`contact-${index}`} className="flex items-start gap-3">
                                    {contact.link ? (
                                        <a
                                            href={contact.link}
                                            className="text-gray-300 text-sm hover:text-[#F48120] transition-colors duration-200"
                                        >
                                            {contact.text}
                                        </a>
                                    ) : (
                                        <span className="text-gray-300 text-sm max-w-[200px]">
                                            {contact.text}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            {/* Footer Bottom Line */}
            <div className="max-w-[1400px] mx-auto mt-10 lg:mt-12 pt-8 border-t border-gray-600/50">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4">
                    {/* Left: Copyright */}
                    <div className="flex-1 text-center lg:text-left order-3 lg:order-1">
                        <p className="text-gray-400 text-xs">
                            {copyright}
                        </p>
                    </div>

                    {/* Center: Social Media Icons */}
                    {socialIcons.length > 0 && (
                        <div className="flex items-center justify-center lg:justify-end gap-6 lg:gap-4 flex-1 order-1 lg:order-2">
                            {socialIcons.map((icon, index) => (
                                <a
                                    key={`social-${index}`}
                                    href={icon.link || "#"}
                                    className="flex items-center justify-center hover:opacity-80 transition-opacity duration-200"
                                    aria-label={icon.name}
                                >
                                    <span
                                        dangerouslySetInnerHTML={{ __html: icon.svg }}
                                        className="w-6 h-6 grayscale hover:grayscale-0 transition-all duration-300"
                                    />
                                </a>
                            ))}
                        </div>
                    )}


                </div>
            </div>
        </footer>
    )
}
