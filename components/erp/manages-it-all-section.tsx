"use client"

import ManageCard from "./manage-card"
import { List, Users } from "lucide-react"

export default function ManagesItAllSection() {
    return (
        <section
            className="w-full bg-white flex flex-col items-center justify-start pt-20 mt-[380px] pb-20"
            style={{ minHeight: '941px', fontFamily: "'Inter', sans-serif" }}
        >
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Part 1: Title and Description */}
                <div className="text-left mb-16">
                    <h2 className="text-[#353535] font-semibold text-4xl md:text-5xl lg:text-[52px] leading-tight mb-6">
                        Manages It All
                    </h2>
                    <p className="text-[#353535] text-base md:text-lg lg:text-xl leading-relaxed max-w-4xl">
                        No more bulky registers, complicated spreadsheets or long messaging threads. Routine actions and queries are handled through the SOFISTO voice assistant.
                    </p>
                </div>

                {/* Part 2: Image and Cards Section */}
                <div className="w-full flex flex-col lg:flex-row gap-8 items-start">
                    {/* Left Side Image */}
                    <div className="w-full lg:w-auto flex-shrink-0">
                        <img
                            src="/images/Manage it All.svg"
                            alt="Manage it All"
                            className="w-full h-auto"
                            style={{ maxWidth: '628px', maxHeight: '541px' }}
                        />
                    </div>

                    {/* Right Side - Cards */}
                    <div className="flex-1 flex flex-col gap-6">
                        {/* Top Row - Two Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <ManageCard
                                icon={<List className="w-6 h-6 text-[#F48120]" />}
                                title="Daily Operations"
                                items={["Admissions", "Attendance", "Timetables", "Exams"]}
                                highlightedItem="Admissions"
                            />

                            <ManageCard
                                icon={<Users className="w-6 h-6 text-[#F48120]" />}
                                title="Coordination"
                                items={["Communication", "Taranport", "Fees"]}
                                backgroundColor="#F5F0E8"
                            />
                        </div>

                        {/* Bottom Row - Wide Card */}
                        <div
                            className="bg-[#E8F0FF] p-6 flex items-center gap-6"
                            style={{ width: '628px', height: '156px', borderRadius: '24px' }}
                        >
                            {/* Icon Container */}
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                                <List className="w-6 h-6 text-[#F48120]" />
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                                <h3 className="text-[#353535] font-semibold text-xl mb-3">
                                    Teaching Workflow
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 rounded text-sm bg-white text-[#353535]">
                                        Assignments
                                    </span>
                                    <span className="px-3 py-1.5 rounded text-sm bg-white text-[#353535]">
                                        Academic planning
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
