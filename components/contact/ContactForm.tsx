"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactForm() {
    const router = useRouter();
    const [pageData, setPageData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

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
        const { name, value } = e.target;
        const isPhoneField = name.includes("phone") || name.includes("contact");

        if (isPhoneField) {
            // Only allow digits, plus (+), spaces, hyphens (-), and parentheses ()
            const cleanValue = value.replace(/[^0-9+\s\-()]/g, "").slice(0, 20);
            setFormData((prev) => ({ ...prev, [name]: cleanValue }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }

        if (status === "error") {
            setStatus("idle");
            setErrorMessage("");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus("idle");
        setErrorMessage("");

        // Client-side Phone Number Validation
        const phoneKey = Object.keys(formData).find(
            (k) => k.includes("phone") || k.includes("contact")
        ) || "phoneno";
        const rawPhone = (formData[phoneKey] || "").trim();
        const phoneDigits = rawPhone.replace(/\D/g, "");

        if (!rawPhone) {
            setStatus("error");
            setErrorMessage("Please enter your contact phone number.");
            setIsSubmitting(false);
            return;
        }

        if (phoneDigits.length < 10 || phoneDigits.length > 15) {
            setStatus("error");
            setErrorMessage("Please enter a valid phone number with 10 to 15 digits.");
            setIsSubmitting(false);
            return;
        }

        if (/^(\d)\1{9,}$/.test(phoneDigits)) {
            setStatus("error");
            setErrorMessage("Please enter a valid active phone number (repeated digits are not accepted).");
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setStatus("success");

                // Reset form fields
                const resetData: Record<string, string> = {};
                pageData?.Form?.FormField?.forEach((field: any) => {
                    const nameAttr = field.Label.toLowerCase().replace(/[^a-z0-9]/g, "");
                    resetData[nameAttr] = "";
                });
                setFormData(resetData);

                // Smooth redirect to Thank You page
                setTimeout(() => {
                    router.push("/thank-you");
                }, 1200);
            } else {
                setStatus("error");
                setErrorMessage(data.error || "Failed to send your inquiry. Please try again.");
            }
        } catch (err: any) {
            console.error("Contact form submission error:", err);
            setStatus("error");
            setErrorMessage("Network error. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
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
                    {/* Bot Honeypot — Hidden from human users */}
                    <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                        <input
                            type="text"
                            name="website_url_hp"
                            tabIndex={-1}
                            autoComplete="off"
                            value={formData["website_url_hp"] || ""}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-4 sm:gap-y-5 lg:gap-y-6">
                        {pageData.Form?.FormField?.map((field: any) => {
                            const isTextarea = field.Type === 'textarea';
                            const WrapperClass = isTextarea ? "sm:col-span-2" : "";
                            const nameAttr = field.Label.toLowerCase().replace(/[^a-z0-9]/g, "");
                            const isEmail = field.Label.toLowerCase().includes("email");
                            const isPhone = field.Type === 'tel' || field.Label.toLowerCase().includes("phone") || field.Label.toLowerCase().includes("contact");
                            const isRequired = isEmail || isPhone || field.Label.toLowerCase().includes("name");
                            const isPhoneError = isPhone && status === "error" && errorMessage.toLowerCase().includes("phone");

                            return (
                                <div key={field.id} className={`space-y-1.5 lg:space-y-2 ${WrapperClass}`}>
                                    <label className="text-xs sm:text-sm font-semibold text-[#4A4A4A]">
                                        {field.Label}
                                        {isRequired && <span className="text-[#F48120] ml-0.5">*</span>}
                                    </label>
                                    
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
                                            type={isEmail ? "email" : isPhone ? "tel" : field.Type}
                                            name={nameAttr}
                                            required={isRequired}
                                            value={formData[nameAttr] || ""}
                                            onChange={handleChange}
                                            placeholder={isPhone ? "+91 98765 43210" : field.Placeholder}
                                            pattern={isPhone ? "^[+]?[0-9\\s\\-()]{10,20}$" : undefined}
                                            title={isPhone ? "Please enter a valid phone number with 10 to 15 digits" : undefined}
                                            maxLength={isPhone ? 20 : undefined}
                                            inputMode={isPhone ? "tel" : undefined}
                                            autoComplete={isPhone ? "tel" : isEmail ? "email" : undefined}
                                            className={`w-full rounded-lg border ${
                                                isPhoneError
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-400"
                                                    : "border-gray-200 focus:border-[#F48120] focus:ring-[#F48120]"
                                            } bg-white px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 transition-colors`}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="pt-4 lg:pt-6 space-y-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-lg bg-[#F49542] hover:bg-[#F48120] disabled:opacity-75 disabled:cursor-not-allowed px-8 sm:px-12 py-3 sm:py-3.5 text-base font-semibold text-white transition-all focus:outline-none focus:ring-2 focus:ring-[#F48120] focus:ring-offset-2 w-full sm:w-[220px] flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    <span>Submitting...</span>
                                </>
                            ) : (
                                <span>Submit</span>
                            )}
                        </button>

                        {status === "success" && (
                            <div className="flex items-center gap-2 p-3.5 text-sm text-green-800 bg-green-50 border border-green-200 rounded-lg">
                                <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                                <span>Thank you! Your inquiry has been sent successfully. Redirecting to thank-you page...</span>
                            </div>
                        )}

                        {status === "error" && (
                            <div className="flex items-center gap-2 p-3.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg">
                                <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                                <span>{errorMessage}</span>
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}

