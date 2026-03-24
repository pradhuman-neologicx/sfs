"use client"

import Footer from "@/components/new-home/footer"
import { ShieldCheck, Mail, Clock } from "lucide-react"

export default function DeletionPolicyPage() {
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
                            <span className="text-gray-500 text-xs md:text-sm font-medium">Account Deletion Request</span>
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
                                        Account Deletion Request
                                    </h1>
                                    <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl">
                                        If you would like to delete your account and associated data from the School For Schools
                                        app, please follow the steps below:
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Card Content Section */}
                        <div className="p-6 sm:p-8 md:p-10 space-y-10 md:space-y-12">

                            {/* Steps Section */}
                            <section>
                                <div className="flex items-center gap-3 mb-5">
                                    <ShieldCheck className="w-6 h-6 text-[#F48120]" />
                                    <h2 className="text-[#0F172A] text-xl font-bold">Steps to Request Account Deletion</h2>
                                </div>

                                <div className="border border-gray-100 rounded-2xl p-6 sm:p-8 bg-[#FAFAFA]">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
                                        <span className="text-gray-500 font-medium text-sm md:text-base">Quick action:</span>
                                        <a href="mailto:sfs.app@schoolforschools.ai?subject=Account Deletion Request" className="inline-flex items-center gap-2 text-[#F48120] font-semibold hover:text-[#D96D12] transition-colors">
                                            <Mail className="w-5 h-5" />
                                            <span>Email us</span>
                                        </a>
                                    </div>

                                    <div className="space-y-5 text-gray-700 text-sm md:text-base leading-relaxed">
                                        <p>
                                            <strong className="text-gray-900 font-semibold">1.</strong> Send an email to <a href="mailto:sfs.app@schoolforschools.ai?subject=Account Deletion Request" className="font-semibold text-[#0F172A] underline decoration-gray-200 underline-offset-4 hover:text-[#F48120] hover:decoration-[#F48120] transition-all">sfs.app@schoolforschools.ai</a> with the subject "Account Deletion Request".
                                        </p>
                                        <p>
                                            <strong className="text-gray-900 font-semibold">2.</strong> Include the following details: Registered username, School code, Registered email address or phone number.
                                        </p>
                                        <p>
                                            <strong className="text-gray-900 font-semibold">3.</strong> Once your request is verified, your account and associated personal data will be permanently deleted within 7 days, except information that must be retained for legal or academic record purposes.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            <hr className="border-gray-100" />

                            {/* What Happens Next Section */}
                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <Clock className="w-5 h-5 text-[#F48120]" />
                                    <h2 className="text-[#0F172A] text-xl font-bold">What happens next</h2>
                                </div>
                                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                                    Once your request is verified, your account and associated personal data will be permanently deleted within 7 days.
                                </p>
                            </section>

                            {/* Data Retention Section */}
                            <section>
                                <h2 className="text-[#0F172A] text-xl font-bold mb-4">Data Retention</h2>
                                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                                    Certain data may be retained for legal, security, or academic record purposes. Any retained data will be deleted within a reasonable timeframe as per applicable laws.
                                </p>
                            </section>

                            {/* Contact Section */}
                            <section>
                                <h2 className="text-[#0F172A] text-xl font-bold mb-4">Contact</h2>
                                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                                    If you have any questions, contact us at: <a href="mailto:sfs.app@schoolforschools.ai" className="font-semibold text-[#0F172A] underline decoration-gray-200 underline-offset-4 hover:text-[#F48120] hover:decoration-[#F48120] transition-all">sfs.app@schoolforschools.ai</a>
                                </p>
                            </section>

                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
