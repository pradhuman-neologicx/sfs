"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function CenteredContactForm() {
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
        <section className="w-full bg-gradient-to-b from-[#e3dacd]/40 to-white py-16 md:py-24">
            <div className="max-w-[800px] mx-auto px-4 flex flex-col items-center">
                <h2 className="text-3xl md:text-[40px] font-extrabold text-[#333333] mb-3 text-center">
                    {pageData.Heading?.split(' ').map((word: string, i: number) => (
                        <span key={i} className={word === 'Our' ? 'text-[#F48120]' : ''}>
                            {word}{' '}
                        </span>
                    ))}
                </h2>
                
                <div className="mb-10 text-center">
                    {pageData.Description?.map((block: any, idx: number) => {
                        if (block.type === 'paragraph') {
                            const text = block.children?.map((c: any) => c.text).join('') || "";
                            if (!text) return null;
                            return (
                                <p key={idx} className="text-lg text-[#555555] font-medium">
                                    {text}
                                </p>
                            );
                        }
                        return null;
                    })}
                </div>

                <div className="w-full bg-[#E5DDD2] rounded-3xl p-6 sm:p-10 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
                            {pageData.Form?.FormField?.map((field: any) => {
                                const isTextarea = field.Type === 'textarea';
                                const WrapperClass = isTextarea ? "sm:col-span-2" : "";
                                const nameAttr = field.Label.toLowerCase().replace(/[^a-z0-9]/g, "");

                                return (
                                    <div key={field.id} className={`space-y-2 ${WrapperClass}`}>
                                        <label className="text-sm font-medium text-[#555555]">{field.Label}</label>
                                        
                                        {field.Type === 'select' || field.Type === 'enumeration' ? (
                                            <div className="relative">
                                                <select
                                                    name={nameAttr}
                                                    value={formData[nameAttr] || ""}
                                                    onChange={handleChange}
                                                    className="w-full appearance-none rounded-xl border-none bg-white px-4 py-3.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#F48120] transition-colors cursor-pointer"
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
                                                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                                    <ChevronDown className="h-4 w-4" />
                                                </div>
                                            </div>
                                        ) : isTextarea ? (
                                            <textarea
                                                name={nameAttr}
                                                value={formData[nameAttr] || ""}
                                                onChange={handleChange}
                                                placeholder={field.Placeholder}
                                                rows={4}
                                                className="w-full rounded-xl border-none bg-white px-4 py-4 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F48120] transition-colors resize-none"
                                            />
                                        ) : (
                                            <input
                                                type={field.Type}
                                                name={nameAttr}
                                                value={formData[nameAttr] || ""}
                                                onChange={handleChange}
                                                placeholder={field.Placeholder}
                                                className="w-full rounded-xl border-none bg-white px-4 py-3.5 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F48120] transition-colors"
                                            />
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="pt-6 flex justify-center">
                            <button
                                type="submit"
                                className="rounded-full bg-gradient-to-r from-[#fca366] to-[#F48120] hover:to-[#e07519] px-12 py-3 text-base font-bold text-white transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-[#F48120] focus:ring-offset-2 w-full sm:w-[200px]"
                            >
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
