"use client"

import Footer from "@/components/new-home/footer"
import { motion } from "framer-motion"

export default function TermsAndConditions() {
    const sections = [
        {
            id: "01",
            title: "Scope of Services",
            content: "The Provider shall host and provide access to its ERP platform (“Software”) solely for the Client's internal business operations. This includes modules relating to finance, HR, inventory, compliance, and reporting, along with periodic updates, enhancements, and bug fixes deemed necessary for service continuity."
        },
        {
            id: "02",
            title: "License and Access Rights",
            content: "The Provider grants the Client a time-bound, non-exclusive, non-transferable, and revocable right to use the Software through web access credentials. The Client shall not decompile, distribute, or modify the Software except with prior written consent."
        },
        {
            id: "03",
            title: "Fee, Payment, and Renewal Terms",
            content: (
                <div className="space-y-4">
                    <ul className="space-y-3 list-none p-0">
                        <li className="flex gap-3">
                            <span className="text-[#F48120] font-bold">•</span>
                            <span>Fees shall be invoiced as per the subscription plan and payable within 15 days of invoice issuance.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-[#F48120] font-bold">•</span>
                            <span>Delay beyond 15 days may lead to suspension of access after written notice.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-[#F48120] font-bold">•</span>
                            <span>Renewals are annual by default, subject to updated pricing communicated 30 days in advance.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-[#F48120] font-bold">•</span>
                            <span>Refunds are not permitted unless the Service is terminated due to Provider's default.</span>
                        </li>
                    </ul>
                    <div className="bg-[#231F20] text-white p-6 rounded-xl border-l-4 border-[#F48120] mt-6">
                        <p className="text-sm font-bold uppercase tracking-wider mb-2 text-[#F48120]">Refund Policy</p>
                        <p className="text-sm leading-relaxed opacity-90">
                            All fees paid towards ERP software, implementation, customization, and support are non-refundable once services are initiated or access is granted. No refund shall be entertained under any circumstances.
                        </p>
                    </div>
                </div>
            )
        },
        {
            id: "04",
            title: "Service Levels and Performance",
            content: (
                <div className="space-y-4">
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-4 list-none p-0">
                        <li className="flex gap-3">
                            <span className="text-[#F48120] font-bold">•</span>
                            <span>Minimum monthly uptime commitment: 99.5% excluding maintenance.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-[#F48120] font-bold">•</span>
                            <span>Routine maintenance windows will be announced 24 hours in advance.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-[#F48120] font-bold">•</span>
                            <span>Material downtime beyond SLA entitles Client to proportionate credit adjustment.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="text-[#F48120] font-bold">•</span>
                            <span>Disaster recovery RTO: 6 hours; RPO: 15 minutes.</span>
                        </li>
                    </ul>
                </div>
            )
        },
        {
            id: "05",
            title: "Data Ownership and Usage",
            content: "Client data remains the property of the Client. The Provider acts only as a Data Processor under the Digital Personal Data Protection Act, 2023, processing Client data solely for service delivery."
        },
        {
            id: "06",
            title: "Data Security and Incident Response",
            content: "The Provider shall apply ISO 27001 and SOC 2 controls with encryption at rest and transit. Any data breach incident will be reported within 72 hours to the Client and Data Protection Board of India, as applicable."
        },
        {
            id: "07",
            title: "Confidentiality and Non-Disclosure",
            content: "Both Parties agree to maintain confidentiality for three years post-termination. Disclosures are permissible only under law or with prior written authorization."
        },
        {
            id: "08",
            title: "Intellectual Property",
            content: "All source code, documentation, and derivative improvements belong exclusively to the Provider. The Client owns all data and output generated from its usage."
        },
        {
            id: "09",
            title: "Compliance Obligations",
            content: "Both parties warrant legal compliance under the Information Technology Act, 2000, DPDP Act, 2023, and applicable sectoral guidelines. The Provider will store personal data within India unless explicit written consent is obtained for offshore storage."
        },
        {
            id: "10",
            title: "Indemnification and Limitation",
            content: "Each party indemnifies the other against losses arising from negligence or breach. Provider's aggregate liability shall not exceed total subscription fees paid in the preceding 12 months."
        },
        {
            id: "11",
            title: "Termination and Data Retrieval",
            content: "Either party may terminate with 30 days' written notice for cause. Client data will remain accessible for 30 days post-termination in CSV format before secure deletion."
        },
        {
            id: "12",
            title: "Force Majeure",
            content: "Neither party shall be liable for failure to perform obligations due to events beyond reasonable control, including cyberattacks, natural disasters, or government restrictions."
        },
        {
            id: "13",
            title: "Arbitration and Governing Law",
            content: (
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                    <p>Disputes shall first be amicably resolved; failing which, arbitration under the Arbitration and Conciliation Act, 1996 will apply.</p>
                    <div className="flex flex-col sm:flex-row gap-6 pt-2 border-t border-gray-50">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Seat</p>
                            <p className="font-bold text-[#231F20]">New Delhi, India</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Language</p>
                            <p className="font-bold text-[#231F20]">English</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Governing Law</p>
                            <p className="font-bold text-[#231F20]">Laws of India</p>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: "14",
            title: "Modifications and Notices",
            content: "Provider may amend terms by posting revisions on the ERP dashboard or via email. Continued usage constitutes consent. Legal notices shall be sent to the designated postal or electronic addresses of the parties."
        },
        {
            id: "15",
            title: "Entire Agreement",
            content: "These Terms and the executed Order Form collectively form the complete understanding between the parties."
        }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-[#FAFAF9]">
            <main className="flex-grow pt-[80px] sm:pt-[90px] md:pt-[100px] lg:pt-[120px] pb-16 px-4 sm:px-6 md:px-12 lg:px-16">
                <div className="max-w-4xl lg:max-w-5xl mx-auto">
                    <nav className="flex mb-6 sm:mb-8 md:mb-10 text-sm font-medium">
                        <ul className="flex items-center p-0 m-0 list-none">
                            <li className="flex items-center">
                                <a href="/" className="text-gray-500 hover:text-[#F48120] transition-colors">Home</a>
                                <span className="mx-2 text-gray-400">/</span>
                            </li>
                            <li className="text-[#F48120]">Terms & Conditions</li>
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
                                        SAAS / ERP AGREEMENT
                                    </h1>
                                    <p className="text-gray-500 ml-5 sm:ml-6 md:ml-7 mt-2 italic uppercase tracking-wider text-[8px] sm:text-[10px] md:text-[10px] font-bold">Terms and Conditions</p>
                                </div>
                            </div>
                            <div className="bg-[#DDC28B]/10 p-5 sm:p-6 rounded-2xl border border-[#DDC28B]/20 ml-0 sm:ml-6 md:ml-7 mt-4 sm:mt-0">
                                <p className="text-gray-700 leading-relaxed text-xs sm:text-sm md:text-sm">
                                    These Terms and Conditions (“Terms”) govern the access and use of the Enterprise Resource Planning (ERP) solution (“Service”) provided by School For Schools Pvt Ltd. (“Provider”) to client organizations (“Client,” “You,” or “Your”). By subscribing to or accessing the Service, the Client agrees to comply with these Terms and Conditions.
                                </p>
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

                            <section className="bg-white p-5 sm:p-8 rounded-2xl border border-gray-100 shadow-sm mt-12 sm:mt-16 overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#F48120]/5 rounded-full -mr-16 -mt-16"></div>
                                <h2 className="text-xl sm:text-2xl font-bold text-[#231F20] mb-6 relative z-10">Contact Information</h2>
                                <p className="text-gray-600 mb-8 leading-relaxed relative z-10 text-sm sm:text-base">
                                    If you have any questions about these Terms, please contact us:
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 relative z-10">
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-[#F48120]/10 flex items-center justify-center text-[#F48120] flex-shrink-0">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email</p>
                                            <p className="text-[#231F20] font-medium">info@schoolforschools.ai</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-[#F48120]/10 flex items-center justify-center text-[#F48120] flex-shrink-0">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Phone</p>
                                            <p className="text-[#231F20] font-medium">+91 9821255507</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 md:col-span-2">
                                        <div className="w-10 h-10 rounded-lg bg-[#F48120]/10 flex items-center justify-center text-[#F48120] flex-shrink-0">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Address</p>
                                            <p className="text-sm text-[#231F20] font-medium leading-relaxed">
                                                Business SH/3F/03, PACIFIC OUTLET MALL SARITA VIHAR MATHURA ROAD, <br />
                                                JASOLA APOLLO METRO STATION, CPD-48, <br />
                                                New Delhi, South East Delhi, Delhi-110044
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <div className="bg-[#231F20] text-white p-8 md:p-10 lg:p-16 rounded-3xl mt-16 text-center shadow-2xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-r from-[#F48120]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#DDC28B]/5 rounded-full blur-3xl"></div>
                                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 relative z-10">Acknowledgment</h3>
                                <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed relative z-10 text-xs sm:text-sm lg:text-base">
                                    BY SUBSCRIBING TO OR ACCESSING THE SERVICE, THE CLIENT ACKNOWLEDGES THAT THEY HAVE READ THESE TERMS AND CONDITIONS AND AGREE TO BE BOUND BY THEM. IF YOU DO NOT AGREE TO THESE TERMS, YOU MUST NOT SUBSCRIBE TO OR ACCESS THE SERVICE.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
