"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function ContactForm() {
    const [pageData, setPageData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState<Record<string, string>>({});

    useEffect(() => {
        const fetchContactData = async () => {
            try {
                const response = await fetch('https://strapi.schoolforschools.ai/api/contact-us-pages?populate[Form][populate][FormField][populate]=*');
                const result = await response.json();
                if (result.data && result.data.length > 0) {
                    const data = result.data[0];
                    setPageData(data);
                    
                    const initialData: Record<string, string> = {};
                    data.Form?.FormField?.forEach((field: any) => {
                        const nameAttr = field.Label.toLowerCase().replace(/[^a-z0-9]/g, "");
                        initialData[nameAttr] = "";
                    });
                    setFormData(initialData);
                }
            } catch (error) {
                console.error("Failed to fetch contact us data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchContactData();
    }, []);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(formData);
        // Handle form submission logic here
    };

    if (!pageData) return null;

    return (
        <div className="w-full lg:w-[50%] flex items-center justify-center p-6 md:p-10 lg:p-14 xl:p-20">
            <div className="w-full max-w-[600px]">
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#353535] mb-3 leading-tight">
                    {pageData.Heading?.split(' ').map((word: string, i: number) => (
                        <span key={i} className={word === 'Our' ? 'text-[#F48120]' : ''}>
                            {word}{' '}
                        </span>
                    ))}
                </h1>
                
                <div className="mb-8 lg:mb-10 space-y-2">
                    {pageData.Description?.map((block: any, idx: number) => {
                        if (block.type === 'paragraph') {
                            const text = block.children?.map((c: any) => c.text).join('') || "";
                            if (!text) return null;
                            return (
                                <p key={idx} className="text-base sm:text-lg lg:text-[20px] text-[#525252] font-medium">
                                    {text}
                                </p>
                            );
                        }
                        return null;
                    })}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 lg:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-4 sm:gap-y-5 lg:gap-y-6">
                        {pageData.Form?.FormField?.map((field: any) => {
                            const isTextarea = field.Type === 'textarea';
                            const WrapperClass = isTextarea ? "sm:col-span-2" : "";
                            const nameAttr = field.Label.toLowerCase().replace(/[^a-z0-9]/g, "");

                            return (
                                <div key={field.id} className={`space-y-1.5 lg:space-y-2 ${WrapperClass}`}>
                                    <label className="text-xs sm:text-sm font-semibold text-[#4A4A4A]">{field.Label}</label>
                                    
                                    {field.Type === 'select' || field.Type === 'enumeration' ? (
                                        <div className="relative">
                                            <select
                                                name={nameAttr}
                                                value={formData[nameAttr] || ""}
                                                onChange={handleChange}
                                                className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm text-gray-800 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors cursor-pointer"
                                            >
                                                <option value="" disabled className="text-gray-400">
                                                    {field.Placeholder}
                                                </option>
                                                {field.Options?.map((opt: any) => (
                                                    <option key={opt.id} value={opt.Value}>
                                                        {opt.Label}
                                                    </option>
                                                ))}
                                            </select>
                                            <div className="pointer-events-none absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                                <ChevronDown className="h-5 w-5" />
                                            </div>
                                        </div>
                                    ) : isTextarea ? (
                                        <textarea
                                            name={nameAttr}
                                            value={formData[nameAttr] || ""}
                                            onChange={handleChange}
                                            placeholder={field.Placeholder}
                                            rows={3}
                                            className="w-full rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-3 sm:py-4 text-sm text-gray-800 placeholder-gray-400 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors resize-none"
                                        />
                                    ) : (
                                        <input
                                            type={field.Type}
                                            name={nameAttr}
                                            value={formData[nameAttr] || ""}
                                            onChange={handleChange}
                                            placeholder={field.Placeholder}
                                            className="w-full rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors"
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="pt-4 lg:pt-6">
                        <button
                            type="submit"
                            className="rounded-lg bg-[#F49542] hover:bg-[#F48120] px-8 sm:px-12 py-3 sm:py-3.5 text-base font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#F48120] focus:ring-offset-2 w-full sm:w-[220px]"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

