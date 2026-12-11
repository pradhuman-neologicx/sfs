"use client"

import Image from "next/image"
import { Fragment, useEffect, useState, type ReactNode } from "react"
import { ensureHttpsImageUrl } from "@/lib/utils"

interface UpgradeSectionData {
    title: string
    description: string
    section_image: string
    detail: string
}

function stripMarkdownFormatting(text: string): string {
    return text
        .replace(/&nbsp;/gi, " ")
        .replace(/^#{1,6}\s+/, "")
        .replace(/^[-*•]\s+/, "")
        .replace(/^\d+\.\s+/, "")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/__([^_]+)__/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1")
        .trim()
}

function splitRowItems(line: string): string[] {
    const cleaned = stripMarkdownFormatting(line)
    if (!cleaned) return []
    if (cleaned.includes("|")) {
        return cleaned.split("|").map((s) => s.trim()).filter(Boolean)
    }
    if (/,\s+/.test(cleaned)) {
        return cleaned.split(/,\s+/).map((s) => s.trim()).filter(Boolean)
    }
    if (/\s{2,}|\t/.test(cleaned)) {
        return cleaned.split(/\s{2,}|\t+/).map((s) => s.trim()).filter(Boolean)
    }
    // Split multiple "<number>+ <label>" tokens if placed on one line with single spaces
    const statMatches = cleaned.match(/\d[\d,]*\+?\s+[A-Za-z][A-Za-z\s]*?(?=\s+\d[\d,]*\+?\s+|$)/g)
    if (statMatches && statMatches.length > 1) {
        return statMatches.map((s) => s.trim())
    }
    return [cleaned]
}

interface ParsedStatsDesign {
    row1: string[]
    row2: string[]
    closingLine: string
}

function parseStatsDesign(markdown: string): ParsedStatsDesign | null {
    const rawLines = markdown
        .replace(/\r\n/g, "\n")
        .replace(/<br\s*\/?>/gi, "\n")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)

    if (rawLines.length === 0) return null

    // Case 1: Grouped into 3 lines (Row 1 with 4 items, Row 2 with 3 items, Row 3 closing)
    const expandedLines = rawLines.map(splitRowItems)
    if (
        expandedLines.length === 3 &&
        expandedLines[0].length >= 3 &&
        expandedLines[1].length >= 2 &&
        expandedLines[2].length === 1
    ) {
        return {
            row1: expandedLines[0],
            row2: expandedLines[1],
            closingLine: expandedLines[2][0],
        }
    }

    // Case 2: Individual items, single-line paste, or alternating number + label lines
    const flatTokens = expandedLines.flat()
    const numberOnlyPattern = /^\d[\d,]*\+?$/
    const statItemPattern = /^\d[\d,]*\+?\s+\S+/
    const statItems: string[] = []
    const nonStatItems: string[] = []

    for (let i = 0; i < flatTokens.length; i += 1) {
        const token = flatTokens[i]
        const nextToken = flatTokens[i + 1]

        if (
            numberOnlyPattern.test(token) &&
            nextToken &&
            !numberOnlyPattern.test(nextToken) &&
            !/^(are|is)\s+/i.test(nextToken)
        ) {
            statItems.push(`${token} ${nextToken}`)
            i += 1
            continue
        }

        if (statItemPattern.test(token)) {
            const trailingSentenceMatch = token.match(/^(.+?)\s+(Are\s+.+)$/i)
            if (trailingSentenceMatch) {
                statItems.push(trailingSentenceMatch[1].trim())
                nonStatItems.push(trailingSentenceMatch[2].trim())
            } else {
                statItems.push(token)
            }
        } else {
            nonStatItems.push(token)
        }
    }

    if (statItems.length >= 2) {
        return {
            row1: statItems.slice(0, 4),
            row2: statItems.slice(4),
            closingLine: nonStatItems.join(" ").trim(),
        }
    }

    return null
}

function renderInlineMarkdown(text: string): ReactNode[] {
    const tokens = text.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*)/g)
    return tokens.map((token, idx) => {
        if (
            (token.startsWith("**") && token.endsWith("**")) ||
            (token.startsWith("__") && token.endsWith("__"))
        ) {
            return (
                <strong key={idx} className="font-bold text-[#353535]">
                    {token.slice(2, -2)}
                </strong>
            )
        }
        if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
            return (
                <em key={idx} className="italic">
                    {token.slice(1, -1)}
                </em>
            )
        }
        return <Fragment key={idx}>{token}</Fragment>
    })
}

function splitStatValueAndLabel(item: string): { value: string; label: string } {
    const match = item.match(/^(\d[\d,]*\+?)\s+(.+)$/)
    if (match) {
        return { value: match[1], label: match[2] }
    }
    return { value: item, label: "" }
}

function renderClosingLine(line: string): ReactNode {
    const match = line.match(/^(.*?)(SchoolsOS\.?)(.*)$/i)
    if (!match) return line
    return (
        <>
            {match[1]}
            <span className="text-[#F48120] font-bold">{match[2]}</span>
            {match[3]}
        </>
    )
}

function renderMarkdownDetail(markdown: string): ReactNode {
    const parsedStats = parseStatsDesign(markdown)
    if (parsedStats) {
        return (
            <div className="w-full max-w-[1100px] mx-auto text-center">
                {/* Row 1: 4 primary metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 pb-8 sm:pb-10 border-b border-gray-200/80">
                    {parsedStats.row1.map((item, idx) => {
                        const { value, label } = splitStatValueAndLabel(item)
                        return (
                            <div key={idx} className="flex flex-col items-center justify-center">
                                <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#F48120] tracking-tight">
                                    {value}
                                </span>
                                {label && (
                                    <span className="mt-1 text-sm sm:text-base md:text-lg font-semibold text-[#353535]">
                                        {label}
                                    </span>
                                )}
                            </div>
                        )
                    })}
                </div>

                {/* Row 2: 3 leadership / school metrics */}
                {parsedStats.row2.length > 0 && (
                    <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 md:gap-20 pt-8 sm:pt-10">
                        {parsedStats.row2.map((item, idx) => {
                            const { value, label } = splitStatValueAndLabel(item)
                            return (
                                <div key={idx} className="flex flex-col items-center justify-center">
                                    <span className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#F48120] tracking-tight">
                                        {value}
                                    </span>
                                    {label && (
                                        <span className="mt-1 text-sm sm:text-base md:text-lg font-semibold text-[#353535]">
                                            {label}
                                        </span>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                )}

                {/* Row 3: Closing line */}
                {parsedStats.closingLine && (
                    <p className="mt-8 sm:mt-10 text-base sm:text-lg md:text-xl font-semibold text-[#353535]">
                        {renderClosingLine(parsedStats.closingLine)}
                    </p>
                )}
            </div>
        )
    }

    const blocks = markdown
        .replace(/\r\n/g, "\n")
        .split(/\n{2,}/)
        .map((b) => b.trim())
        .filter(Boolean)

    return (
        <div className="space-y-4 sm:space-y-5">
            {blocks.map((block, blockIdx) => {
                const lines = block.split("\n").map((l) => l.trim()).filter(Boolean)

                const isBulletList = lines.every((l) => /^[-*•]\s+/.test(l))
                if (isBulletList) {
                    return (
                        <ul
                            key={blockIdx}
                            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base sm:text-lg md:text-[20px] font-normal text-[#222222]"
                        >
                            {lines.map((line, i) => (
                                <li key={i}>{renderInlineMarkdown(line.replace(/^[-*•]\s+/, ""))}</li>
                            ))}
                        </ul>
                    )
                }

                const isOrderedList = lines.every((l) => /^\d+\.\s+/.test(l))
                if (isOrderedList) {
                    return (
                        <ol
                            key={blockIdx}
                            className="space-y-2 text-base sm:text-lg font-normal text-[#222222] max-w-3xl mx-auto"
                        >
                            {lines.map((line, i) => (
                                <li key={i}>{renderInlineMarkdown(line.replace(/^\d+\.\s+/, ""))}</li>
                            ))}
                        </ol>
                    )
                }

                return (
                    <div key={blockIdx} className="space-y-2">
                        {lines.map((line, lineIdx) => {
                            if (line.startsWith("### ")) {
                                return (
                                    <h4
                                        key={lineIdx}
                                        className="text-lg sm:text-xl md:text-2xl font-bold text-[#222222]"
                                    >
                                        {renderInlineMarkdown(line.slice(4))}
                                    </h4>
                                )
                            }
                            if (line.startsWith("## ")) {
                                return (
                                    <h3
                                        key={lineIdx}
                                        className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#222222]"
                                    >
                                        {renderInlineMarkdown(line.slice(3))}
                                    </h3>
                                )
                            }
                            if (line.startsWith("# ")) {
                                return (
                                    <h3
                                        key={lineIdx}
                                        className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#222222]"
                                    >
                                        {renderInlineMarkdown(line.slice(2))}
                                    </h3>
                                )
                            }
                            return (
                                <p
                                    key={lineIdx}
                                    className="text-base sm:text-lg md:text-[20px] font-normal text-[#222222] leading-relaxed"
                                >
                                    {renderInlineMarkdown(line)}
                                </p>
                            )
                        })}
                    </div>
                )
            })}
        </div>
    )
}

export default function UpgradeToSfsSection() {
    const [data, setData] = useState<UpgradeSectionData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("/api/upgrade-sfs-erp-section", {
                    cache: "no-store",
                })
                const json = await response.json()
                if (json?.data) {
                    setData({
                        title: json.data.title || "",
                        description: json.data.description || "",
                        section_image: ensureHttpsImageUrl(json.data.section_image),
                        detail: json.data.detail || "",
                    })
                }
            } catch (error) {
                console.error("Failed to fetch Upgrade SFS ERP data:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchData()
    }, [])

    if (isLoading) {
        return (
            <section className="w-full bg-[#F48120] animate-pulse py-32">
                <div className="w-full max-w-[1400px] mx-auto h-[400px] bg-orange-400/50 rounded-lg"></div>
            </section>
        )
    }

    if (!data) return null

    const hasDetail = Boolean(data.detail?.trim())

    return (
        <section className="w-full bg-white font-montserrat">
            {/* Top block: orange backdrop behind title, description, and upper portion of the image */}
            <div className={`relative w-full pt-10 sm:pt-16 md:pt-24 ${hasDetail ? "" : "pb-8 sm:pb-12"}`}>
                <div className="absolute inset-x-0 top-0 h-[66%] sm:h-[64%] md:h-[62%] bg-[#F48120]" />

                <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-extrabold leading-tight lg:leading-[64px] tracking-normal text-center capitalize font-montserrat mb-4 sm:mb-6 md:mb-8">
                        {data.title}
                    </h2>
                    <p className="text-white text-base sm:text-lg md:text-xl lg:text-[24px] font-medium leading-relaxed lg:leading-[36px] tracking-normal text-center align-middle font-montserrat max-w-5xl mx-auto mb-8 sm:mb-12 md:mb-16">
                        {data.description}
                    </p>

                    {data.section_image ? (
                        <div className="relative w-[90%] sm:w-[85%] md:w-full max-w-[1280px] mx-auto">
                            <Image
                                src={data.section_image}
                                alt={data.title}
                                width={1280}
                                height={720}
                                sizes="(max-width: 1280px) 90vw, 1280px"
                                className="w-full h-auto drop-shadow-2xl"
                            />
                        </div>
                    ) : null}
                </div>
            </div>

            {/* Strapi Detail content directly below the section image */}
            {hasDetail && (
                <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 md:pb-20 text-center">
                    {renderMarkdownDetail(data.detail)}
                </div>
            )}
        </section>
    )
}
