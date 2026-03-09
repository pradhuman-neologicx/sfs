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
                    setFooterData({
                        ...json.data,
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
            <footer className="w-full bg-[#525252] text-white py-8 md:py-10 lg:py-14 px-4 md:px-8">
                <div className="max-w-[1400px] mx-auto animate-pulse flex flex-col gap-10">
                    <div className="h-48 bg-gray-400/30 rounded-lg w-full"></div>
                </div>
            </footer>
        )
    }

    return (
        <footer className="w-full bg-[#525252] text-white py-8 md:py-10 lg:py-14 px-4 md:px-8 overflow-hidden">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 lg:gap-10">

                {/* Column 1: Logo & Description */}
                <div className="flex flex-col items-start gap-2 md:gap-3 lg:gap-4">
                    {footerData.logoUrl && (
                        <div className="relative w-[180px]" style={{ minHeight: "48px" }}>
                            <Image
                                src={footerData.logoUrl}
                                alt="School For Schools"
                                fill
                                className="object-contain object-left border-0"
                            />
                        </div>
                    )}
                    <p className="text-gray-300 text-xs leading-relaxed max-w-xs mt-2 break-words">
                        {footerData.description}
                    </p>
                </div>

                {/* Map dynamic columns (Quick Links, Resources, Contact, etc.) */}
                {footerData.columns.map((col, cIdx) => (
                    <div key={`col-${cIdx}`} className="flex flex-col gap-2 md:gap-3 lg:gap-4">
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                            {col.title}
                        </h3>
                        <ul className="flex flex-col gap-1 md:gap-1.5 lg:gap-2">
                            {col.links.map((link, lIdx) => {
                                let currentHref = link.href;
                                const label = link.label.toLowerCase().trim();
                                if (label === "ai enabled erp" && (link.href === "/erp" || link.href === "#")) {
                                    currentHref = "/ai-enabled-erp";
                                }
                                if ((label === "robotics-ai-stem" || label.includes("robotics")) && (link.href === "/tech-lab-setup" || link.href === "#")) {
                                    currentHref = "/robotics-ai-stem";
                                }
                                const isExternalOrContact = currentHref.startsWith('mailto:') || currentHref.startsWith('tel:') || currentHref.startsWith('http');

                                return (
                                    <li key={`link-${cIdx}-${lIdx}`}>
                                        {isExternalOrContact ? (
                                            <a
                                                href={currentHref}
                                                className="text-gray-300 text-xs md:text-sm hover:text-[#F48120] transition-colors duration-200 block text-left break-words max-w-full"
                                                style={{ wordBreak: 'break-word' }}
                                            >
                                                {link.label}
                                            </a>
                                        ) : (
                                            <Link
                                                href={currentHref}
                                                className="text-gray-300 text-xs md:text-sm hover:text-[#F48120] transition-colors duration-200 block text-left break-words max-w-full"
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
            <div className="max-w-[1400px] mx-auto mt-8 md:mt-10 lg:mt-12 pt-6 md:pt-6 lg:pt-8 border-t border-gray-400/50">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Left: Copyright */}
                    <div className="flex-1 text-left">
                        <p className="text-gray-400 text-xs">
                            {footerData.copyrightText}
                        </p>
                    </div>

                    {/* Center: Social Media Icons */}
                    {footerData.socialIcons.length > 0 && (
                        <div className="flex items-center justify-center gap-4 flex-1">
                            {footerData.socialIcons.map((iconUrl, index) => {
                                let href = "#";
                                const urlLower = iconUrl.toLowerCase();
                                if (urlLower.includes('ff_')) href = "https://www.facebook.com/profile.php?id=61582996107053";
                                else if (urlLower.includes('fx_')) href = "https://x.com/SFS_official/";
                                else if (urlLower.includes('fl_')) href = "https://www.linkedin.com/company/school-for-schools/";
                                else if (urlLower.includes('fi_')) href = "https://www.instagram.com/school_for_schools/";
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
                                            className="w-5 h-5 md:w-6 md:h-6 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                                        />
                                    </a>
                                );
                            })}
                        </div>
                    )}

                    {/* Right: Empty element to keep structure balanced if there's no privacy policy anymore */}
                    <div className="flex-1 text-right"></div>
                </div>
            </div>
        </footer>
    )
}
