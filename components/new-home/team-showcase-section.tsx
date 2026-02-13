"use client"

import Image from "next/image"
import { Facebook, Instagram, Linkedin } from "lucide-react"

const teamMembers = [
    {
        id: 1,
        name: "John Smith",
        designation: "Creative Director",
        bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tincidunt...",
        image: "/images/P1.svg",
        social: {
            facebook: "#",
            instagram: "#",
            linkedin: "#"
        }
    },
    {
        id: 2,
        name: "Sofia Ivanova",
        designation: "Marketing Strategist",
        bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tincidunt...",
        image: "/images/P2.svg",
        social: {
            facebook: "#",
            instagram: "#",
            linkedin: "#"
        }
    },
    {
        id: 3,
        name: "Leo Fernandes",
        designation: "Innovation Architect",
        bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tincidunt...",
        image: "/images/P3.svg",
        social: {
            facebook: "#",
            instagram: "#",
            linkedin: "#"
        }
    }
]

export default function TeamShowcaseSection() {
    return (
        <section className="w-full bg-white py-16 lg:py-24">
            <div className="container mx-auto px-4 lg:px-8">
                {/* Heading */}
                <div className="text-center mb-32">
                    <h2 className="text-[52px] font-semibold text-gray-900 mb-4">
                        Here <span className="text-[#F48120]">For</span> You Ganesh
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tincidunt, turpis ac sodales blandit, arcu ex semper libero.
                    </p>
                </div>

                {/* Background Boxes + Card Overlay Container */}
                <div className="relative w-full max-w-[1280px] mx-auto mb-32">
                    {/* Background Boxes - Hidden on small screens if they cause issues, or kept as decorative */}
                    <div className="hidden lg:block absolute top-0 left-0 w-full h-full z-0">
                        <div className="h-[176px] bg-[#F48120] rounded-none"></div>
                        <div className="h-[176px] bg-gradient-to-b from-[#D9CBBA] to-[#FFFFFF] rounded-none"></div>
                    </div>

                    {/* Testimonial Profile Cards - Responsive Container */}
                    <div className="relative z-10 flex flex-nowrap lg:gap-8 gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide no-scrollbar pb-10 lg:pb-0 px-4 lg:px-0 lg:justify-center">
                        {teamMembers.map((member) => (
                            <div
                                key={member.id}
                                className="flex-shrink-0 w-[85vw] sm:w-[350px] lg:w-[410.67px] h-auto min-h-[557px] bg-transparent relative flex flex-col items-center snap-center pt-8"
                            >
                                {/* Image - Top Center with Offsets */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                                    <div className="relative w-[240px] h-[220px] lg:w-[287.5px] lg:h-[268px]">
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="mt-[200px] lg:mt-[220px] text-center px-6 lg:px-8 bg-white/50 lg:bg-transparent rounded-3xl lg:rounded-none pt-12 pb-8 lg:pt-[45px] lg:pb-0">
                                    <h3 className="text-xl lg:text-[24px] font-bold text-gray-900 mb-1 tracking-tight">{member.name}</h3>
                                    <p className="text-[#F48120] font-medium uppercase text-base lg:text-[18px] mb-3">{member.designation}</p>
                                    <p className="text-gray-600 text-sm lg:text-[14px] leading-relaxed tracking-tight">
                                        {member.bio}
                                    </p>

                                    {/* Social Icons */}
                                    <div className="flex justify-center items-center gap-4 mt-6">
                                        <a href={member.social.facebook} className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                            <Image src="/images/f.svg" alt="Facebook" width={20} height={20} className="w-5 h-5" />
                                        </a>
                                        <a href={member.social.instagram} className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                            <Image src="/images/i.svg" alt="Instagram" width={20} height={20} className="w-5 h-5" />
                                        </a>
                                        <a href={member.social.linkedin} className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                            <Image src="/images/l.svg" alt="LinkedIn" width={20} height={20} className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
