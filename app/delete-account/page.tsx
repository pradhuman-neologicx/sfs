"use client"

import Footer from "@/components/new-home/footer"
import { ShieldCheck, Mail, Clock } from "lucide-react"
import { useEffect, useState } from "react"

export default function DeletionPolicyPage() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("https://strapi.schoolforschools.ai/api/account-deletion-policy-section?populate=*");
                const result = await response.json();
                setData(result.data);
            } catch (error) {
                console.error("Failed to fetch deletion policy:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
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

        // Collect all list items from list blocks
        const listItems: string[] = [];
        points.forEach((block: any) => {
            if (block.type === 'list') {
                block.children?.forEach((item: any) => {
                    if (item.type === 'list-item') {
                        const text = item.children?.map((c: any) => c.text).join('') || "";
                        if (text) listItems.push(text);
                    }
                });
            } else if (block.type === 'paragraph') {
                const text = block.children?.map((c: any) => c.text).join('') || "";
                if (text) listItems.push(text);
            }
        });

        return (
            <div className="space-y-5 text-gray-700 text-sm md:text-base leading-relaxed">
                {listItems.map((text, index) => (
                    <p key={index}>
                        <strong className="text-gray-900 font-semibold">{index + 1}.</strong> {text}
                    </p>
                ))}
            </div>
        );
    };

    return (
        <div className="flex flex-col min-h-screen bg-[#FAFAF9] relative">
            {/* Background Grid Pattern - Only on top part */}
            <div className="absolute top-0 left-0 right-0 h-[400px] bg-[#FFF5F0] bg-[linear-gradient(to_right,#F4812010_1px,transparent_1px),linear-gradient(to_bottom,#F4812010_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0"></div>

            <main className="flex-grow pt-[100px] sm:pt-[120px] md:pt-[140px] pb-16 px-4 sm:px-6 md:px-12 lg:px-16 relative z-10 flex justify-center">
                <div className="w-full max-w-4xl">

                    {/* Header Top Section */}
                    <div className="flex items-center gap-4 mb-6 md:mb-8 ml-2">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-[#F48120]/10 rounded-xl flex items-center justify-center border border-[#F48120]/20">
                            <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-[#F48120]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-800 font-bold text-sm md:text-base">School for schools</span>
                            <span className="text-gray-500 text-xs md:text-sm font-medium">{data.Heading}</span>
                        </div>
                    </div>

                    {/* Main Content Card */}
                    <div className="bg-white rounded-t-xl md:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        {/* Card Header Section */}
                        <div className="p-6 sm:p-8 md:p-10 border-b border-gray-100 bg-white">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                                    <Mail className="w-6 h-6 text-gray-600" />
                                </div>
                                <div className="flex flex-col gap-3">
                                    <h1 className="text-[#0F172A] text-2xl lg:text-3xl font-bold tracking-tight">
                                        {data.Heading}
                                    </h1>
                                    <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl">
                                        {data.Discription}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Card Content Section */}
                        <div className="p-6 sm:p-8 md:p-10 space-y-10 md:space-y-12">

                            {/* Steps Section */}
                            {data.StepstoRequest && (
                                <section>
                                    <div className="flex items-center gap-3 mb-5">
                                        <ShieldCheck className="w-6 h-6 text-[#F48120]" />
                                        <h2 className="text-[#0F172A] text-xl font-bold">{data.StepstoRequest.Heading_Text}</h2>
                                    </div>

                                    <div className="border border-gray-100 rounded-2xl p-6 sm:p-8 bg-[#FAFAFA]">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
                                            <span className="text-gray-500 font-medium text-sm md:text-base">{data.StepstoRequest.Header_Text}</span>
                                            <a href={`mailto:sfs.app@schoolforschools.ai?subject=${data.Heading}`} className="inline-flex items-center gap-2 text-[#F48120] font-semibold hover:text-[#D96D12] transition-colors">
                                                <Mail className="w-5 h-5" />
                                                <span>Email us</span>
                                            </a>
                                        </div>

                                        {renderPoints(data.StepstoRequest.points)}
                                    </div>
                                </section>
                            )}

                            {data.Details_section?.map((section: any, idx: number) => {
                                // Find the index of "What happens next" to place the HR before it
                                const isNextSection = section.Heading.toLowerCase().includes("next");

                                return (
                                    <div key={section.id} className="flex flex-col gap-10 md:gap-12">
                                        {isNextSection && <hr className="border-gray-100" />}
                                        <section>
                                            <div className="flex items-center gap-3 mb-4">
                                                {isNextSection ? (
                                                    <Clock className="w-5 h-5 text-[#F48120]" />
                                                ) : null}
                                                <h2 className="text-[#0F172A] text-xl font-bold">{section.Heading}</h2>
                                            </div>
                                            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                                                {section.Description}
                                            </p>
                                        </section>
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
