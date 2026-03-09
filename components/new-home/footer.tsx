"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface FooterLink {
    label: string
    href: string
}

interface FooterColumn {
    title: string
    links: FooterLink[]
}

interface FooterData {
    description: string
    copyrightText: string
    logoUrl: string
    columns: FooterColumn[]
    socialIcons: string[]
}

export default function Footer() {
    const [footerData, setFooterData] = useState<FooterData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const loadFooterData = async () => {
            try {
                const res = await fetch("/api/footer")
                const json = await res.json()
                if (json?.data) {
                    const enhancedColumns = json.data.columns.map((col: any) => {
                        if (col.title && col.title.toLowerCase() === "quick links") {
                            // Update dynamic links based on labels
                            const updatedLinks = col.links.map((link: any) => {
                                const label = link.label.toLowerCase();
                                if (label === "home") {
                                    return { ...link, href: "/" };
                                }
                                if (label === "ai enabled erp") {
                                    return { ...link, href: "/erp" };
                                }
                                if (label === "robotics-ai-stem" || label.includes("robotics")) {
                                    return { ...link, href: "/tech-lab-setup" };
                                }
                                return link;
                            });

                            const techLabIndex = updatedLinks.findIndex((l: any) =>
                                l.label && l.label.toLowerCase().includes("tech lab setup")
                            );

                            if (techLabIndex !== -1) {
                                const newLinks = [...updatedLinks];
                                newLinks.splice(techLabIndex + 1, 0,
                                    { label: "Privacy Policy", href: "/privacy-policy" },
                                    { label: "T n C", href: "/terms-and-conditions" }
                                );
                                return { ...col, links: newLinks };
                            } else {
                                // If "Tech Lab Setup" is not found, just append Privacy/Tnc to the "Quick Links" column
                                return {
                                    ...col,
                                    links: [
                                        ...updatedLinks,
                                        { label: "Privacy Policy", href: "/privacy-policy" },
                                        { label: "Terms & Conditions", href: "/terms-and-conditions" }
                                    ]
                                };
                            }
                        }
                        return col;
                    });

                    setFooterData({
                        ...json.data,
                        columns: enhancedColumns,
                        logoUrl: json.data.logoUrl ? ensureHttpsImageUrl(json.data.logoUrl) : ""
                    })
                }
            } catch (err) {
                console.error("Failed to load footer data:", err)
            } finally {
                setIsLoading(false)
            }
        }
        loadFooterData()
    }, [])

    if (isLoading || !footerData) {
        return (
            <footer className="w-full bg-[#231F20] text-white py-10 lg:py-14 px-6 md:px-8">
                <div className="max-w-[1400px] mx-auto animate-pulse flex flex-col gap-10">
                    <div className="h-48 bg-gray-600/30 rounded-lg w-full"></div>
                </div>
            </footer>
        )
    }

    return (
        <footer className="w-full bg-[#231F20] text-white py-10 lg:py-14 px-6 md:px-8 overflow-hidden">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-10">
                {/* Column 1: Logo & Description */}
                <div className="flex flex-col items-start gap-4">
                    {footerData.logoUrl && (
                        <div className="relative w-[180px] lg:w-[200px]" style={{ minHeight: "48px" }}>
                            <Image
                                src={footerData.logoUrl}
                                alt="School For Schools"
                                fill
                                className="object-contain object-left"
                            />
                        </div>
                    )}
                    <p className="text-gray-300 text-sm leading-relaxed max-w-xs mt-2 break-words">
                        {footerData.description}
                    </p>
                </div>

                {/* Map dynamic columns (Quick Links, Resources, Contact, etc.) */}
                {footerData.columns.map((col, cIdx) => (
                    <div key={`col-${cIdx}`} className="flex flex-col gap-4">
                        <h3 className="text-sm font-semibold text-[#DDC28B] uppercase tracking-wider">
                            {col.title}
                        </h3>
                        <ul className="flex flex-col gap-3">
                            {col.links.map((link, lIdx) => {
                                const isExternalOrContact = link.href.startsWith('mailto:') || link.href.startsWith('tel:') || link.href.startsWith('http');

                                return (
                                    <li key={`link-${cIdx}-${lIdx}`} className="flex items-start gap-3">
                                        {isExternalOrContact ? (
                                            <a
                                                href={link.href}
                                                className="text-gray-300 text-sm hover:text-[#F48120] transition-colors duration-200 block text-left break-words max-w-full"
                                                style={{ wordBreak: 'break-word' }}
                                            >
                                                {link.label}
                                            </a>
                                        ) : (
                                            <Link
                                                href={link.href}
                                                className="text-gray-300 text-sm hover:text-[#F48120] transition-colors duration-200 block text-left break-words max-w-full"
                                            >
                                                {link.label}
                                            </Link>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Footer Bottom Line */}
            <div className="max-w-[1400px] mx-auto mt-10 lg:mt-12 pt-8 border-t border-gray-600/50">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4">
                    {/* Left: Copyright */}
                    <div className="flex-1 text-center lg:text-left order-3 lg:order-1">
                        <p className="text-gray-400 text-xs">
                            {footerData.copyrightText}
                        </p>
                    </div>

                    {/* Center: Social Media Icons */}
                    {footerData.socialIcons.length > 0 && (
                        <div className="flex items-center justify-center lg:justify-end gap-6 lg:gap-4 flex-1 order-1 lg:order-2">
                            {footerData.socialIcons.map((iconUrl, index) => {
                                let href = "#";
                                const urlLower = iconUrl.toLowerCase();
                                if (urlLower.includes('ff_')) href = "https://www.facebook.com/share/p/19qFept5oz/";
                                else if (urlLower.includes('fx_')) href = "https://x.com/SFS_official/status/1985317339328348427";
                                else if (urlLower.includes('fl_')) href = "https://www.linkedin.com/feed/update/urn:li:activity:7391082618240421888";
                                else if (urlLower.includes('fi_')) href = "https://www.instagram.com/p/DQl_x4Uj-DR/?hl=en";
                                else if (urlLower.includes('fw_')) href = "https://whatsapp.com";
                                else if (urlLower.includes('fy_')) href = "https://youtube.com";

                                return (
                                    <a
                                        key={`social-${index}`}
                                        href={href}
                                        target={href !== "#" ? "_blank" : undefined}
                                        rel={href !== "#" ? "noopener noreferrer" : undefined}
                                        className="flex items-center justify-center hover:opacity-80 transition-opacity duration-200"
                                    >
                                        <Image
                                            src={iconUrl}
                                            alt="Social"
                                            width={24}
                                            height={24}
                                            className="w-6 h-6 grayscale hover:grayscale-0 transition-all duration-300 object-contain"
                                        />
                                    </a>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </footer>
    )
}
