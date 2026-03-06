"use client"

import React, { useState } from 'react';

const stepsData = [
    {
        title: "Let's Talk",
        icon: "/images/Talk.svg",
        content: {
            stepLabel: "STEP 01",
            heading: "Let's Talk",
            subheading: "We begin with you. Needs Discovery & Consultation",
            description: [
                "We start with a direct conversation to understand your school's goals, students, space, teacher capabilities, and current curriculum alignment.",
                "We listen, assess, and learn before we recommend."
            ],
            image: "/images/Step 1.svg"
        }
    },
    {
        title: "Tailored Proposal",
        icon: "/images/Proposal.svg",
        content: {
            stepLabel: "STEP 02",
            heading: "Tailored Proposal",
            subheading: "Every school is different. So is every solution. Custom Implementation Plan",
            description: [
                "We send a comprehensive proposal based on your reality, suggesting the right tools, curriculum entry point, teacher support, and lab design."
            ],
            image: "/images/Step 1.svg"
        }
    },
    {
        title: "Lab Setup & Tool Delivery",
        icon: "/images/Lab SetUp.svg",
        content: {
            stepLabel: "STEP 03",
            heading: "Lab Setup & Tool Delivery",
            subheading: "We help you build the space where innovation lives.",
            description: [
                "Lab Infrastructure & Tools We assist with everything, from furniture and layout to selecting the right robotics kits, 3D printers, and hardware tools."
            ],
            image: "/images/Step 1.svg"
        }
    },
    {
        title: "LMS Setup & Platform Access",
        icon: "/images/LMS.svg",
        content: {
            stepLabel: "STEP 04",
            heading: "LMS Setup & Platform Access",
            subheading: "One platform to manage it all.",
            description: [
                "LMS Deployment Our proprietary LMS gives teachers access to lesson plans and assessments, students access to curriculum and challenges, and school management access to dashboards and progress tracking."
            ],
            image: "/images/Step 1.svg"
        }
    },
    {
        title: "Curriculum Integration",
        icon: "/images/Ciruculam integration.svg",
        content: {
            stepLabel: "STEP 05",
            heading: "Curriculum Integration",
            subheading: "A structured path for every learner.",
            description: [
                "Our 6-year curriculum is divided into 3 progressive stages:",
                "• Discover: Students build confidence through guided exploration across technology domains.",
                "• Design: Students gain hands-on mastery by building, experimenting, and learning how complex systems come together.",
                "• Develop: Students transform ideas into real-world solutions through innovation, entrepreneurship, and applied technology."
            ],
            image: "/images/Step 1.svg"
        }
    },
    {
        title: "Teacher Training & Certification",
        icon: "/images/Teacher Training certificate .svg",
        content: {
            stepLabel: "STEP 06",
            heading: "Teacher Training & Certification",
            subheading: "We don't just train teachers, we empower them.",
            description: [
                "In-depth onboarding. Continuous development. We train at least 3 teachers per school, ensuring they meet our teaching standards, pass assessments, and receive certification. We then continue to support them with bi-yearly upskilling."
            ],
            image: "/images/Teacher Training certificate .svg"
        }
    },
    {
        title: "Launch & Pilot Program",
        icon: "/images/launch pilot and program.svg",
        content: {
            stepLabel: "STEP 07",
            heading: "Launch & Pilot Program",
            subheading: "We walk with you every step.",
            description: [
                "1–2 Year Pilot Implementation Together, we implement the full program, working closely with your team to ensure quality and resolve challenges as they arise."
            ],
            image: "/images/launch pilot and program.svg"
        }
    },
    {
        title: "Reports, Support, & Program Evolution",
        icon: "/images/report support.svg",
        content: {
            stepLabel: "STEP 08",
            heading: "Reports, Support, & Program Evolution",
            subheading: "What gets measured gets improved.",
            description: [
                "Transparent Reporting & Continuous Improvement"
            ],
            image: "/images/report support.svg"
        }
    }
];

const HowWeDoIt = () => {
    const [activeTab, setActiveTab] = useState(0);

    const handleNext = () => {
        if (activeTab < stepsData.length - 1) {
            setActiveTab(activeTab + 1);
        }
    };

    const handlePrev = () => {
        if (activeTab > 0) {
            setActiveTab(activeTab - 1);
        }
    };

    const activeData = stepsData[activeTab];

    return (
        <section className="w-full py-10 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-10 lg:px-20">
            <div className="max-w-[1280px] mx-auto">

                {/* Part 1: Header and Navigation Buttons */}
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 md:mb-12 gap-6 text-center md:text-left">
                    <div>
                        <h2 className="text-[28px] xs:text-[32px] md:text-[40px] lg:text-[48px] font-bold text-[#353535] leading-tight mb-2">
                            How We Do It
                        </h2>
                        <p className="text-[16px] md:text-[20px] text-[#646464]">
                            Our Collaborative Journey
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4 pb-0 md:pb-2">
                        <button
                            onClick={handlePrev}
                            disabled={activeTab === 0}
                            className={`w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 transition-all duration-300 ${activeTab === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:scale-105 cursor-pointer'}`}
                        >
                            <img src="/images/left.svg" alt="Previous" className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={activeTab === stepsData.length - 1}
                            className={`w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 transition-all duration-300 ${activeTab === stepsData.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:scale-105 cursor-pointer'}`}
                        >
                            <img src="/images/Righ.svg" alt="Next" className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                    </div>
                </div>

                {/* Part 2: Navigation Cards */}
                <div className="flex flex-nowrap w-full bg-white shadow-sm rounded-lg overflow-x-auto overflow-y-hidden mb-8 border border-gray-100 hide-scrollbar scroll-smooth">
                    {stepsData.map((step, index) => {
                        const isActive = activeTab === index;
                        return (
                            <button
                                key={index}
                                onClick={() => setActiveTab(index)}
                                className={`min-w-[110px] xs:min-w-[130px] md:min-w-0 flex-1 py-4 md:py-6 lg:py-8 px-2 md:px-3 lg:px-4 flex flex-col items-center justify-center border-r last:border-r-0 border-gray-100 transition-all duration-300 ${isActive
                                    ? 'bg-[#F48120] text-white shadow-[0_10px_30px_rgba(244,129,32,0.3)] z-10 md:scale-[1.02]'
                                    : 'bg-white text-[#353535] hover:bg-gray-50'
                                    }`}
                            >
                                {/* Step Icon */}
                                <div className="mb-2 lg:mb-4 flex items-center justify-center">
                                    <img
                                        src={step.icon}
                                        alt={step.title}
                                        className="w-8 h-8 md:w-10 md:h-10 lg:w-14 lg:h-14 object-contain transition-all duration-300"
                                    />
                                </div>

                                <span className={`text-[11px] xs:text-[12px] md:text-[14px] lg:text-[16px] font-medium text-center px-1 lg:px-2 ${isActive ? 'text-white' : 'text-[#353535]'}`}>
                                    {step.title}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Part 3: Navigation Results */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 w-full pt-4 md:pt-6 lg:pt-10 min-h-[350px] lg:min-h-[400px]">

                    {/* Content Left */}
                    <div className="w-full lg:w-[45%] flex flex-col items-center md:items-start text-center md:text-left animate-fade-in">
                        <div className="mb-4 lg:mb-6">
                            <span className="text-[#e27620] text-[14px] lg:text-[16px] font-bold tracking-[0.1em] uppercase border-b-2 border-[#e27620] pb-1">
                                {activeData.content.stepLabel}
                            </span>
                        </div>

                        <h3 className="text-[24px] xs:text-[28px] md:text-[36px] lg:text-[40px] font-bold text-[#353535] mb-4 lg:mb-6 leading-tight">
                            {activeData.content.heading}
                        </h3>

                        {activeData.content.subheading && (
                            <p className="text-[16px] md:text-[17px] lg:text-[18px] text-[#353535] mb-4 lg:mb-6 font-medium">
                                {activeData.content.subheading}
                            </p>
                        )}

                        <div className="space-y-4 lg:space-y-6 text-[#646464] text-[14px] xs:text-[15px] md:text-[16px] leading-relaxed lg:leading-[28px]">
                            {activeData.content.description.map((p, i) => (
                                <p key={i}>{p}</p>
                            ))}
                        </div>
                    </div>

                    {/* Graphic Right */}
                    <div className="w-full lg:w-[55%] flex justify-center lg:justify-end relative mt-8 lg:mt-0">
                        {/* Image Container with Transparent Background Effect */}
                        <div className="relative z-10 w-full max-w-[569px] aspect-[569/383] flex items-center justify-center bg-transparent">
                            <img
                                src={activeData.content.image}
                                alt={activeData.content.heading}
                                className="w-full h-full object-contain mix-blend-multiply"
                                onError={(e) => {
                                    // Fallback if image doesn't exist
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                    target.parentElement!.className = "relative z-10 w-full max-w-[450px] aspect-[450/300] border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center text-gray-400 bg-white/50 backdrop-blur-sm";
                                    target.parentElement!.innerHTML = "Image Area";
                                }}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HowWeDoIt;
