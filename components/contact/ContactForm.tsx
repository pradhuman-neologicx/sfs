"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        institutionName: "",
        designation: "",
        interest: "",
        email: "",
        phone: "",
        message: "",
    });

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

    return (
        <div className="w-full lg:w-[50%] flex items-center justify-center p-6 md:p-10 lg:p-14 xl:p-20">
            <div className="w-full max-w-[600px]">
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#353535] mb-3 leading-tight">
                    Reach Out To Us
                </h1>
                <p className="text-base sm:text-lg lg:text-[20px] text-[#525252] mb-8 lg:mb-10 font-medium">
                    Submit an enquiry and our team will get in touch
                </p>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 lg:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-1.5 lg:space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#4A4A4A]">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Name"
                                className="w-full rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors"
                            />
                        </div>
                        <div className="space-y-1.5 lg:space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#4A4A4A]">Institution Name</label>
                            <input
                                type="text"
                                name="institutionName"
                                value={formData.institutionName}
                                onChange={handleChange}
                                placeholder="Institution name"
                                className="w-full rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-1.5 lg:space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#4A4A4A]">Designation</label>
                            <input
                                type="text"
                                name="designation"
                                value={formData.designation}
                                onChange={handleChange}
                                placeholder="Type"
                                className="w-full rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors"
                            />
                        </div>
                        <div className="space-y-1.5 lg:space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#4A4A4A]">I'm interested in</label>
                            <div className="relative">
                                <select
                                    name="interest"
                                    value={formData.interest}
                                    onChange={handleChange}
                                    className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm text-gray-800 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors cursor-pointer"
                                >
                                    <option value="" disabled className="text-gray-400">
                                        Select
                                    </option>
                                    <option value="ERP">AI Enabled ERP</option>
                                    <option value="Lab">Robotics-AI-STEM Lab</option>
                                    <option value="Other">Other</option>
                                </select>
                                <div className="pointer-events-none absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    <ChevronDown className="h-5 w-5" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-1.5 lg:space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#4A4A4A]">Official Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email"
                                className="w-full rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors"
                            />
                        </div>
                        <div className="space-y-1.5 lg:space-y-2">
                            <label className="text-xs sm:text-sm font-semibold text-[#4A4A4A]">Phone No</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91"
                                className="w-full rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2.5 sm:py-3.5 text-sm text-gray-800 placeholder-gray-400 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5 lg:space-y-2">
                        <label className="text-xs sm:text-sm font-semibold text-[#4A4A4A]">Message</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Write your message here..."
                            rows={3}
                            className="w-full rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-3 sm:py-4 text-sm text-gray-800 placeholder-gray-400 focus:border-[#F48120] focus:outline-none focus:ring-1 focus:ring-[#F48120] transition-colors resize-none"
                        />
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
