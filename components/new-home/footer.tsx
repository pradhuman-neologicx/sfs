"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { MapPin } from "lucide-react"
import { ensureHttpsImageUrl } from "@/lib/utils"
import FooterDetailContainer from "./footer-detail-container"

interface FooterLink {
    label: string
    href: string
}

interface FooterColumn {
    title: string
    links: FooterLink[]
}

interface SocialIcon {
    icon: string
    link: string
}

interface FooterData {
    description: string
    copyrightText: string
    logoUrl: string
    columns: FooterColumn[]
    socialIcons: SocialIcon[]
}

export default function Footer() {
    const pathname = usePathname()
    const isSchoolsOSPage = pathname?.toLowerCase() === "/schoolsos" || pathname?.toLowerCase() === "/schoolsos/"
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
            <footer className="w-full bg-[#231F20] text-white py-10 lg:py-14 px-6 md:px-8">
                <div className="max-w-[1400px] mx-auto animate-pulse flex flex-col gap-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        <div className="h-48 bg-gray-600/30 rounded-lg"></div>
                        <div className="h-48 bg-gray-600/30 rounded-lg"></div>
                        <div className="h-48 bg-gray-600/30 rounded-lg"></div>
                        <div className="h-48 bg-gray-600/30 rounded-lg"></div>
                    </div>
                    <div className="pt-8 border-t border-gray-600/50 flex flex-col gap-6">
                        <div className="h-4 bg-gray-600/30 rounded w-64"></div>
                        {isSchoolsOSPage && (
                            <div className="h-36 bg-gray-600/30 rounded-xl w-full max-w-xl"></div>
                        )}
                    </div>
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
                                sizes="200px"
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
                    <div key={`col-${cIdx}`} className="flex flex-col gap-4 lg:gap-6">
                        <h3 className="text-sm font-semibold text-[#DDC28B] uppercase tracking-wider">
                            {col.title}
                        </h3>
                        <ul className="flex flex-col gap-3 lg:gap-4">
                            {col.links.map((link: FooterLink, lIdx: number) => {
                                const currentHref = link.href;
                                const isExternalOrContact = currentHref.startsWith('mailto:') || currentHref.startsWith('tel:') || currentHref.startsWith('http');

                                return (
                                    <li key={`link-${cIdx}-${lIdx}`} className="flex items-start">
                                        {isExternalOrContact ? (
                                            <a
                                                href={currentHref}
                                                className="text-gray-300 text-sm hover:text-[#F48120] transition-colors duration-200 block text-left break-words w-full"
                                                style={{ wordBreak: 'break-word' }}
                                            >
                                                {link.label}
                                            </a>
                                        ) : currentHref === "#" ? (
                                            <span
                                                className="text-gray-300 text-sm flex items-start gap-2 text-left break-words w-full leading-relaxed"
                                                style={{ wordBreak: 'break-word' }}
                                            >
                                                {(link.label.includes("Unit No") || link.label.toLowerCase().includes("delhi")) && (
                                                    <MapPin className="w-4 h-4 text-[#F48120] shrink-0 mt-0.5" />
                                                )}
                                                <span>{link.label}</span>
                                            </span>
                                        ) : (
                                            <Link
                                                href={currentHref}
                                                className="text-gray-300 text-sm hover:text-[#F48120] transition-colors duration-200 block text-left break-words w-full"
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

            {/* Footer Bottom Line & Content Container Below Copyright */}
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
                            {footerData.socialIcons.map((social: SocialIcon, index: number) => {
                                const { link: href, icon: iconUrl } = social;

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

                {/* Below Copyright line: Container on footer - ONLY shown on /SchoolsOS */}
                {isSchoolsOSPage && (
                    <div className="mt-10 w-full">
                        <FooterDetailContainer className="w-full" />
                    </div>
                )}
            </div>
        </footer>
    )
}
