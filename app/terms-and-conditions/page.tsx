"use client"

import Footer from "@/components/new-home/footer"
import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const qs = "?populate[Ponits_section]=*&populate[Points_3_4][populate][0]=*&populate[Points_3_4][populate][RefundPolicy_Card][populate]=*&populate[Terms_points]=*&populate[ContactUs_Card][populate]=*";

export default function TermsAndConditions() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTerms = async () => {
            try {
                const response = await fetch(`https://strapi.schoolforschools.ai/api/terms-and-conditions-screen${qs}`);
                const result = await response.json();
                setData(result.data);
            } catch (error) {
                console.error("Failed to fetch terms and conditions:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTerms();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col min-h-screen bg-[#FAFAF9]">
                <main className="flex-grow pt-[120px] pb-16 px-4 flex items-center justify-center">
                    <div className="w-8 h-8 border-4 border-[#F48120] border-t-transparent rounded-full animate-spin"></div>
                </main>
                <Footer />
            </div>
        );
    }

    if (!data) return null;

    const renderPoints = (points: any[]) => {
        if (!points || !Array.isArray(points)) return null;
        return (
            <div className="space-y-4">
                {points.map((block: any, idx: number) => {
                    if (block.type === 'list') {
                        return (
                            <ul key={idx} className="space-y-3 list-none p-0">
                                {block.children?.map((item: any, i: number) => {
                                    const text = item.children?.map((c: any) => c.text).join('') || "";
                                    if (!text) return null;
                                    return (
                                        <li key={i} className="flex gap-3">
                                            <span className="text-[#F48120] font-bold">•</span>
                                            <span className="text-xs sm:text-sm md:text-sm">{text}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        );
                    } else if (block.type === 'paragraph') {
                        const text = block.children?.map((c: any) => c.text).join('') || "";
                        if (!text) return null;
                        return (
                            <p key={idx} className="text-xs sm:text-sm md:text-sm leading-relaxed text-gray-600">
                                {text}
                            </p>
                        );
                    }
                    return null;
                })}
            </div>
        );
    };

    const sections: any[] = [];

    const renderContentFallback = (item: any) => {
        if (item.points && Array.isArray(item.points) && item.points.length > 0) {
            return renderPoints(item.points);
        }
        if (item.Description || item.description) {
            return (
                <p className="text-xs sm:text-sm md:text-sm leading-relaxed text-gray-600 whitespace-pre-wrap">
                    {item.Description || item.description}
                </p>
            );
        }
        return null;
    };

    // Map Ponits_section (01, 02)
    data.Ponits_section?.forEach((item: any) => {
        sections.push({
            id: item.Number,
            title: item.Heading,
            content: renderContentFallback(item)
        });
    });

    // Map Points_3_4 (03, 04)
    data.Points_3_4?.forEach((item: any) => {
        sections.push({
            id: item.Number,
            title: item.Heading,
            content: (
                <div className="space-y-4">
                    {renderContentFallback(item)}
                </div>
            )
        });
    });

    // Map Terms_points (05 - 15)
    data.Terms_points?.forEach((item: any) => {
        let content: any = renderContentFallback(item);

        // Special handling for Arbitration (13) if it contains the Seat/Language/Governing Law format
        const extractText = (node: any): string => {
            if (node.text) return node.text;
            if (node.children) {
                return node.children.map((child: any) => extractText(child)).join('');
            }
            return "";
        };
        const allText = item.points ? (item.points.map((block: any) => extractText(block)).join('\n\n')) : (item.Description || item.description || "");

        if (item.Number === "13" && allText.includes("Seat :")) {
            const parts = allText.split("\n\n");
            const mainText = parts[0];
            const meta: any = {};
            parts.forEach((p: string) => {
                if (p.includes("Seat :")) meta.seat = p.split(":")[1].trim();
                if (p.includes("Language :")) meta.lang = p.split(":")[1].trim();
                if (p.includes("Governing Law :")) meta.law = p.split(":")[1].trim();
            });

            content = (
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                    <p className="text-xs sm:text-sm md:text-sm leading-relaxed text-gray-600">{mainText}</p>
                    <div className="flex flex-col sm:flex-row gap-6 pt-2 border-t border-gray-50">
                        {meta.seat && (
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Seat</p>
                                <p className="font-bold text-[#231F20] text-sm">{meta.seat}</p>
                            </div>
                        )}
                        {meta.lang && (
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Language</p>
                                <p className="font-bold text-[#231F20] text-sm">{meta.lang}</p>
                            </div>
                        )}
                        {meta.law && (
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Governing Law</p>
                                <p className="font-bold text-[#231F20] text-sm">{meta.law}</p>
                            </div>
                        )}
                    </div>
                </div>
            );
        }

        sections.push({
            id: item.Number,
            title: item.Heading,
            content: content
        });
    });

    sections.sort((a, b) => parseInt(a.id, 10) - parseInt(b.id, 10));

    const getContactIcon = (title: string = "") => {
        const t = title.toLowerCase();
        if (t.includes("email")) {
            return (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
            );
        }
        if (t.includes("phone")) {
            return (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
            );
        }
        return (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
        );
    };

    return (
        <div className="flex flex-col min-h-screen bg-[#FAFAF9]">
            <main className="flex-grow pt-[80px] sm:pt-[90px] md:pt-[100px] lg:pt-[120px] pb-16 px-4 sm:px-6 md:px-12 lg:px-16">
                <div className="max-w-4xl lg:max-w-5xl mx-auto">
                    <nav className="flex mb-6 sm:mb-8 md:mb-10 text-sm font-medium">
                        <ul className="flex items-center p-0 m-0 list-none">
                            <li className="flex items-center">
                                <Link href="/" className="text-gray-500 hover:text-[#F48120] transition-colors">Home</Link>
                                <span className="mx-2 text-gray-400">/</span>
                            </li>
                            <li className="text-[#F48120]">{data.ShortDiscription}</li>
                        </ul>
                    </nav>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="mb-8 md:mb-12">
                            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
                                <div>
                                    <h1 className="text-lg sm:text-xl md:text-xl lg:text-4xl xl:text-5xl font-bold text-[#231F20] border-l-4 border-[#DDC28B] pl-4 sm:pl-5 md:pl-6 text-left">
                                        {data.Heading}
                                    </h1>
                                    <p className="text-gray-500 ml-5 sm:ml-6 md:ml-7 mt-2 italic uppercase tracking-wider text-[8px] sm:text-[10px] md:text-[10px] font-bold">
                                        {data.ShortDiscription}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-[#DDC28B]/10 p-5 sm:p-6 rounded-2xl border border-[#DDC28B]/20 ml-0 sm:ml-6 md:ml-7 mt-4 sm:mt-0">
                                {Array.isArray(data.Detailed_description) ? (
                                    renderPoints(data.Detailed_description)
                                ) : (
                                    <p className="text-gray-700 leading-relaxed text-xs sm:text-sm md:text-sm">
                                        {data.Detailed_description}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="prose prose-xs sm:prose-sm md:prose-base lg:prose-lg max-w-none text-gray-700 space-y-8 sm:space-y-10 md:space-y-12 ml-0 sm:ml-6 md:ml-7">
                            {sections.map((section) => (
                                <section key={section.id} className="scroll-mt-24">
                                    <h2 className="text-sm sm:text-base md:text-base lg:text-2xl font-bold text-[#231F20] mb-5 flex items-center gap-3 sm:gap-4">
                                        <span className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-[#F48120] text-white flex items-center justify-center text-xs sm:text-sm md:text-base font-bold shadow-lg">
                                            {section.id}
                                        </span>
                                        {section.title}
                                    </h2>
                                    <div className="leading-relaxed text-gray-600 text-xs sm:text-sm md:text-sm">
                                        {section.content}
                                    </div>
                                </section>
                            ))}

                            {data.ContactUs_Card?.[0] && (() => {
                                const contactCard = data.ContactUs_Card[0];
                                const details = contactCard.Detail_data || [];
                                const acknowledgment = details.find((d: any) => d.Title?.toLowerCase().includes('acknowledgment'));
                                const otherDetails = details.filter((d: any) => !d.Title?.toLowerCase().includes('acknowledgment'));

                                return (
                                    <>
                                        <section className="bg-white p-5 sm:p-8 rounded-2xl border border-gray-100 shadow-sm mt-12 sm:mt-16 overflow-hidden relative">
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F48120]/5 rounded-full -mr-16 -mt-16"></div>
                                            <h2 className="text-xl sm:text-2xl font-bold text-[#231F20] mb-6 relative z-10">
                                                {contactCard.Title}
                                            </h2>
                                            <p className="text-gray-600 mb-8 leading-relaxed relative z-10 text-sm sm:text-base">
                                                {contactCard.Description}
                                            </p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 relative z-10">
                                                {otherDetails.map((detail: any, idx: number) => {
                                                    const isLastAndOdd = idx === otherDetails.length - 1 && otherDetails.length % 2 !== 0;
                                                    return (
                                                        <div key={idx} className={`flex gap-4 ${isLastAndOdd ? 'md:col-span-2' : ''}`}>
                                                            <div className="w-10 h-10 rounded-lg bg-[#F48120]/10 flex items-center justify-center text-[#F48120] flex-shrink-0">
                                                                {getContactIcon(detail.Title)}
                                                            </div>
                                                            <div>
                                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{detail.Title}</p>
                                                                <p className="text-[#231F20] font-medium text-sm leading-relaxed">
                                                                    {detail.Information?.trim().split('\n').map((line: string, i: number, arr: string[]) => (
                                                                        <span key={i}>
                                                                            {line}
                                                                            {i < arr.length - 1 && <br />}
                                                                        </span>
                                                                    ))}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </section>

                                        {acknowledgment && (
                                            <section className="mt-8 sm:mt-12 bg-white p-6 sm:p-8 rounded-2xl border-l-4 border-[#F48120] shadow-sm">
                                                <h2 className="text-sm font-bold uppercase tracking-wider mb-3 text-[#F48120]">
                                                    {acknowledgment.Title}
                                                </h2>
                                                <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-wrap font-medium">
                                                    {acknowledgment.Information}
                                                </p>
                                            </section>
                                        )}
                                    </>
                                );
                            })()}

                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
