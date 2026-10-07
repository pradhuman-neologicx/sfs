"use client"

import Footer from "@/components/new-home/footer"
import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const qs = "?populate[Introduction]=*&populate[DataCollected][populate]=*&populate[Point_section]=*&populate[Security_Controls][populate]=*&populate[Point_Section2]=*&populate[ContactUs_Card][populate]=*";

const renderRichText = (blocks: any[]) => {
    if (!blocks || !Array.isArray(blocks)) return null;
    
    return blocks.map((block, index) => {
        if (block.type === 'paragraph') {
            return (
                <p key={index} className="mb-4">
                    {block.children?.map((child: any, cIdx: number) => (
                        <span key={cIdx} className={`${child.bold ? 'font-bold' : ''} ${child.italic ? 'italic' : ''} ${child.underline ? 'underline' : ''}`}>
                            {child.text}
                        </span>
                    ))}
                </p>
            );
        }
        if (block.type === 'list') {
            const ListTag = block.format === 'ordered' ? 'ol' : 'ul';
            return (
                <ListTag key={index} className={`pl-5 mb-4 space-y-2 ${block.format === 'ordered' ? 'list-decimal' : 'list-disc'}`}>
                    {block.children?.map((item: any, iIdx: number) => (
                        <li key={iIdx}>
                            {item.children?.map((child: any, cIdx: number) => (
                                <span key={cIdx} className={`${child.bold ? 'font-bold' : ''} ${child.italic ? 'italic' : ''} ${child.underline ? 'underline' : ''}`}>
                                    {child.text}
                                </span>
                            ))}
                        </li>
                    ))}
                </ListTag>
            );
        }
        return null;
    });
};
export default function PrivacyPolicy() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPrivacyPolicy = async () => {
            try {
                const response = await fetch(`https://strapi.schoolforschools.ai/api/privacy-screen${qs}`);
                const result = await response.json();
                setData(result.data);
            } catch (error) {
                console.error("Failed to fetch privacy policy:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPrivacyPolicy();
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

    const sections = [];

    if (data.Introduction) {
        sections.push({
            id: data.Introduction.Number,
            title: data.Introduction.Title,
            content: data.Introduction.Description
        });
    }

    if (data.DataCollected) {
        sections.push({
            id: data.DataCollected.Number,
            title: data.DataCollected.Heading,
            content: (
                <div className="space-y-4">
                    <p>{data.DataCollected.Description?.trim()}</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                        {data.DataCollected.Card?.map((card: any, idx: number) => {
                            const isLastAndOdd = idx === data.DataCollected.Card.length - 1 && data.DataCollected.Card.length % 2 !== 0;
                            return (
                                <li key={idx} className={`bg-white p-4 rounded-xl border border-gray-100 shadow-sm ${isLastAndOdd ? 'md:col-span-2' : ''}`}>
                                    <span className="text-[#F48120] font-bold block mb-1">{card.Highlight_Title}</span>
                                    <span className="text-sm">{card.Content?.trim()}</span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )
        });
    }

    if (data.Point_section && Array.isArray(data.Point_section)) {
        data.Point_section.forEach((point: any) => {
            sections.push({
                id: point.Number,
                title: point.Heading,
                content: point.Description
            });
        });
    }

    if (data.Security_Controls) {
        sections.push({
            id: data.Security_Controls.Number,
            title: data.Security_Controls.Heading,
            content: (
                <div className="space-y-4">
                    {data.Security_Controls.SubHeading?.trim() && (
                        <p>{data.Security_Controls.SubHeading.trim()}</p>
                    )}
                    <div className="space-y-3">
                        {data.Security_Controls.points?.map((tag: any, idx: number) => {
                            const textContent = tag.children?.[0]?.text || "";
                            if (!textContent) return null;
                            return (
                                <p key={idx} className="text-xs sm:text-sm md:text-sm leading-relaxed text-gray-600">
                                    {textContent}
                                </p>
                            );
                        })}
                    </div>
                    {data.Security_Controls.SubHeading2?.trim() && (
                        <p className="text-sm italic text-gray-500">{data.Security_Controls.SubHeading2.trim()}</p>
                    )}
                </div>
            )
        });
    }

    if (data.Point_Section2 && Array.isArray(data.Point_Section2)) {
        data.Point_Section2.forEach((point: any) => {
            sections.push({
                id: point.Number,
                title: point.Heading,
                content: (
                    <div className="space-y-4">
                        {(point.Discription || point.Description) && (
                            <p>{point.Discription || point.Description}</p>
                        )}
                        {point.Detailed && (
                            <div className="mt-4">
                                {renderRichText(point.Detailed)}
                            </div>
                        )}
                    </div>
                )
            });
        });
    }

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
                            <li className="text-[#F48120]">{data.Heading}</li>
                        </ul>
                    </nav>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="mb-10 md:mb-12">
                            <h1 className="text-lg sm:text-xl md:text-xl lg:text-4xl xl:text-5xl font-bold text-[#231F20] mb-3 md:mb-4 border-l-4 border-[#DDC28B] pl-4 sm:pl-5 md:pl-6 text-left">
                                {data.Heading}
                            </h1>
                            {data.Small_discription && (
                                <p className="text-gray-500 ml-5 sm:ml-6 md:ml-7 italic uppercase tracking-wider text-[8px] sm:text-[10px] md:text-[10px] font-bold">
                                    {data.Small_discription}
                                </p>
                            )}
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

                            {data.ContactUs_Card && (
                                <section className="bg-white p-5 sm:p-8 rounded-2xl border border-gray-100 shadow-sm mt-12 sm:mt-16">
                                    <h2 className="text-xl sm:text-2xl font-bold text-[#231F20] mb-6">
                                        {data.ContactUs_Card.Title}
                                    </h2>
                                    {data.ContactUs_Card.Description && (
                                        <p className="text-gray-600 mb-8 leading-relaxed text-sm sm:text-base">
                                            {data.ContactUs_Card.Description}
                                        </p>
                                    )}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                                        {data.ContactUs_Card.Detail_data?.map((detail: any, idx: number) => {
                                            const isLastAndOdd = idx === data.ContactUs_Card.Detail_data.length - 1 && data.ContactUs_Card.Detail_data.length % 2 !== 0;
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
                            )}
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
