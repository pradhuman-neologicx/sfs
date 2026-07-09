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
            image: "/images/Steps-01.svg"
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
            image: "/images/Steps-02-2.png"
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
            image: "/images/Steps-03.svg"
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
            image: "/images/Steps-04.svg"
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
            image: "/images/Steps-05.svg"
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
            image: "/images/Steps-06.svg"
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
            image: "/images/Steps-07.svg"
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
            image: "/images/Steps-08.svg"
        }
    }
];

const HowWeDoIt = () => {
    const [data, setData] = useState<any>(null);
    const [activeTab, setActiveTab] = useState(0);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch('/api/how-we-do-it');
                const result = await response.json();
                if (result.data) {
                    setData(result.data);
                }
            } catch (error) {
                console.error("Error loading how we do it data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const handleNext = () => {
        if (data?.steps && activeTab < data.steps.length - 1) {
            setActiveTab(activeTab + 1);
        }
    };

    const handlePrev = () => {
        if (activeTab > 0) {
            setActiveTab(activeTab - 1);
        }
    };

    if (loading) {
        return (
            <div className="w-full py-24 flex justify-center items-center bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F48120]"></div>
            </div>
        );
    }

    if (!data || !data.steps || data.steps.length === 0) {
        return null; // Or some empty state
    }

    const activeStep = data.steps[activeTab] || data.steps[0];

    return (
        <section className="w-full py-10 md:py-16 lg:py-20 xl:py-24 px-4 xs:px-6 sm:px-10 lg:px-20 2xl:px-32">
            <div className="max-w-[1440px] mx-auto">

                {/* Part 1: Header and Navigation Buttons */}
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 md:mb-12 2xl:mb-16 gap-6 text-center md:text-left">
                    <div>
                        <h2 className="text-[28px] xs:text-[32px] md:text-[40px] lg:text-[48px] 2xl:text-[56px] font-bold text-[#353535] leading-tight mb-2">
                            {data.heading}
                        </h2>
                        <p className="text-[16px] md:text-[20px] 2xl:text-[24px] text-[#646464]">
                            {data.description}
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4 pb-0 md:pb-2">
                        <button
                            onClick={handlePrev}
                            disabled={activeTab === 0}
                            className={`w-12 h-12 md:w-14 md:h-14 2xl:w-16 2xl:h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 transition-all duration-300 ${activeTab === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:scale-105 cursor-pointer'}`}
                        >
                            <img src="/images/left.svg" alt="Previous" className="w-5 h-5 md:w-6 md:h-6 2xl:w-7 2xl:h-7" />
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={activeTab === data.steps.length - 1}
                            className={`w-12 h-12 md:w-14 md:h-14 2xl:w-16 2xl:h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 transition-all duration-300 ${activeTab === data.steps.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:scale-105 cursor-pointer'}`}
                        >
                            <img src="/images/Righ.svg" alt="Next" className="w-5 h-5 md:w-6 md:h-6 2xl:w-7 2xl:h-7" />
                        </button>
                    </div>
                </div>

                {/* Part 2: Navigation Cards */}
                <div className="flex flex-nowrap w-full bg-white shadow-sm rounded-lg overflow-x-auto overflow-y-hidden mb-8 2xl:mb-12 border border-gray-100 hide-scrollbar scroll-smooth">
                    {data.steps.map((step: any, index: number) => {
                        const isActive = activeTab === index;
                        return (
                            <button
                                key={index}
                                onClick={() => setActiveTab(index)}
                                className={`min-w-[110px] xs:min-w-[130px] md:min-w-0 flex-1 py-4 md:py-6 lg:py-8 2xl:py-10 px-2 md:px-3 lg:px-4 flex flex-col items-center justify-center border-r last:border-r-0 border-gray-100 transition-all duration-300 ${isActive
                                    ? 'bg-[#F48120] text-white shadow-[0_10px_30px_rgba(244,129,32,0.3)] z-10 md:scale-[1.02]'
                                    : 'bg-white text-[#353535] hover:bg-gray-50'
                                    }`}
                            >
                                {/* Step Icon */}
                                <div className="mb-2 lg:mb-4 flex items-center justify-center">
                                    <img
                                        src={step.icon}
                                        alt={step.title}
                                        className="w-8 h-8 md:w-10 md:h-10 lg:w-14 lg:h-14 2xl:w-16 2xl:h-16 object-contain transition-all duration-300"
                                    />
                                </div>

                                <span className={`text-[11px] xs:text-[12px] md:text-[14px] lg:text-[16px] 2xl:text-[18px] font-medium text-center px-1 lg:px-2 ${isActive ? 'text-white' : 'text-[#353535]'}`}>
                                    {step.title}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Part 3: Navigation Results */}
                <div className="w-full pt-4 md:pt-8 lg:pt-10 2xl:pt-12">
                    <div className="w-full flex justify-center items-center animate-fade-in">
                        <div className="relative z-10 w-full max-w-[1440px] aspect-[4/3] xs:aspect-video md:aspect-[16/10] lg:aspect-[16/7] xl:aspect-[16/6] 2xl:aspect-[16/5] min-h-[250px] md:min-h-[400px] flex items-center justify-center bg-[#F9FAFB] rounded-xl xs:rounded-2xl md:rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                            <img
                                src={activeStep.image}
                                alt={activeStep.title}
                                className="w-full h-full object-contain p-2 xs:p-4 md:p-10 lg:p-12 2xl:p-16"
                                onError={(e) => {
                                    // Fallback if image doesn't exist
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                    target.parentElement!.className = "w-full aspect-video border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center text-gray-400 bg-gray-50";
                                    target.parentElement!.innerHTML = `Image for: ${activeStep.title}`;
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
