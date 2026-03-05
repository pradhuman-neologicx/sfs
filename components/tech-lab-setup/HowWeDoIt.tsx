"use client"

import React, { useState } from 'react';

const stepsData = [
    {
        title: "Let's Talk",
        icon: "/images/Talk.svg",
        content: {
            stepLabel: "STEP 01",
            heading: "Let's Talk",
            subheading: "Needs Discovery & Consultation",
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
            subheading: "Customized Strategy & Planning",
            description: [
                "Based on the consultation, we craft a detailed proposal tailored to your school's specific needs, ensuring all requirements and goals are met."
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
            subheading: "Equipment & Environment Preparation",
            description: [
                "We deliver all the necessary robotics and STEM equipment and help set up the interactive lab environment at your school."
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
            subheading: "Digital Infrastructure Integration",
            description: [
                "We configure the Learning Management System (LMS) and provide full platform access to teachers and administrators for seamless management."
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
            subheading: "Implementation & Training",
            description: [
                "We assist in integrating the new STEM programs into your existing curriculum and provide comprehensive training for your educators."
            ],
            image: "/images/Step 1.svg"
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
        <section className="w-full py-20 px-6 sm:px-10 lg:px-20">
            <div className="max-w-[1280px] mx-auto">

                {/* Part 1: Header and Navigation Buttons */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-[40px] md:text-[48px] font-bold text-[#353535] leading-tight mb-2">
                            How We Do It
                        </h2>
                        <p className="text-[20px] text-[#646464]">
                            Our Collaborative Journey
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4 pb-2">
                        <button
                            onClick={handlePrev}
                            disabled={activeTab === 0}
                            className={`w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm transition-all duration-300 ${activeTab === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:scale-105 cursor-pointer'}`}
                        >
                            <img src="/images/left.svg" alt="Previous" className="w-6 h-6" />
                        </button>
                        <button
                            onClick={handleNext}
                            disabled={activeTab === stepsData.length - 1}
                            className={`w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm transition-all duration-300 ${activeTab === stepsData.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md hover:scale-105 cursor-pointer'}`}
                        >
                            <img src="/images/Righ.svg" alt="Next" className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Part 2: Navigation Cards */}
                <div className="flex flex-nowrap w-full bg-white shadow-sm rounded-lg overflow-x-auto overflow-y-hidden mb-6 border border-gray-100 hide-scrollbar">
                    {stepsData.map((step, index) => {
                        const isActive = activeTab === index;
                        return (
                            <button
                                key={index}
                                onClick={() => setActiveTab(index)}
                                className={`min-w-[150px] flex-1 py-8 px-4 flex flex-col items-center justify-center border-r last:border-r-0 border-gray-100 transition-all duration-300 ${isActive
                                    ? 'bg-[#F48120] text-white shadow-[0_10px_30px_rgba(244,129,32,0.3)] z-10 scale-[1.02]'
                                    : 'bg-white text-[#353535] hover:bg-gray-50'
                                    }`}
                            >
                                {/* Step Icon */}
                                <div className="mb-4 flex items-center justify-center">
                                    <img
                                        src={step.icon}
                                        alt={step.title}
                                        className={`w-14 h-14 object-contain transition-all duration-300 ${isActive ? 'brightness-0 invert' : ''}`}
                                        style={{ width: '64px', height: '64px' }}
                                    />
                                </div>

                                <span className={`text-[16px] font-medium text-center px-2 ${isActive ? 'text-white' : 'text-[#353535]'}`}>
                                    {step.title}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Part 3: Navigation Results */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full pt-4 min-h-[400px]">

                    {/* Content Left */}
                    <div className="w-full md:w-1/2 flex flex-col animate-fade-in">
                        <div className="mb-6">
                            <span className="text-[#e27620] text-[16px] font-bold tracking-[0.1em] uppercase border-b-2 border-[#e27620] pb-1">
                                {activeData.content.stepLabel}
                            </span>
                        </div>

                        <h3 className="text-[32px] md:text-[40px] font-bold text-[#353535] mb-6 leading-tight">
                            {activeData.content.heading}
                        </h3>

                        {activeData.content.subheading && (
                            <p className="text-[18px] text-[#353535] mb-6 font-medium">
                                {activeData.content.subheading}
                            </p>
                        )}

                        <div className="space-y-6 text-[#646464] text-[16px] leading-[28px]">
                            {activeData.content.description.map((p, i) => (
                                <p key={i}>{p}</p>
                            ))}
                        </div>
                    </div>

                    {/* Graphic Right */}
                    <div className="w-full md:w-1/2 flex justify-center md:justify-end relative min-h-[300px]">
                        {/* Image Container with Transparent Background Effect */}
                        <div className="relative z-10 w-[569px] h-[383px] flex items-center justify-center bg-transparent">
                            <img
                                src={activeData.content.image}
                                alt={activeData.content.heading}
                                className="w-full h-full object-contain mix-blend-multiply"
                                onError={(e) => {
                                    // Fallback if image doesn't exist
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                    target.parentElement!.className = "relative z-10 w-full max-w-[450px] h-[300px] border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center text-gray-400 bg-white/50 backdrop-blur-sm";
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
