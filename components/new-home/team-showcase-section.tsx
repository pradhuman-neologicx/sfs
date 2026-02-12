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
                        Here <span className="text-[#F48120]">For</span> You
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tincidunt, turpis ac sodales blandit, arcu ex semper libero.
                    </p>
                </div>

                {/* Background Boxes + Card Overlay Container */}
                <div className="relative w-full max-w-[1280px] mx-auto mb-32">
                    {/* Rectangular Box 1 - Orange */}
                    <div className="h-[176px] bg-[#F48120] rounded-none"></div>

                    {/* Rectangular Box 2 - Gradient */}
                    <div className="h-[176px] bg-gradient-to-b from-[#D9CBBA] to-[#FFFFFF] rounded-none"></div>

                    {/* Testimonial Profile Cards - 3 Different Cards */}
                    <div className="absolute top-[59.5%] left-0 -translate-y-1/2 z-10 flex gap-8">
                        {/* Card 1 - John Smith */}
                        <div className="w-[410.67px] h-[557px] bg-transparent relative flex flex-col items-center">
                            {/* Image - Top Center with Offsets */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 mt-[-21.5px] ml-[-21.5px] z-10">
                                <div className="relative w-[287.5px] h-[268px]">
                                    <Image
                                        src="/images/P1.svg"
                                        alt="John Smith"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="mt-[265px] text-center px-8">
                                <h3 className="text-[24px] font-bold text-gray-900 mb-1 tracking-tight">John Smith</h3>
                                <p className="text-[#F48120] font-medium uppercase text-[18px] mb-3">Creative Director</p>
                                <p className="text-gray-600 text-[14px] leading-relaxed tracking-tight">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tincidunt, turpis ac sodales blandit, arcu ex semper libero, sit amet.
                                </p>

                                {/* Social Icons */}
                                <div className="flex justify-center items-center gap-4 mt-6">
                                    <a href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                        <Image src="/images/f.svg" alt="Facebook" width={20} height={20} className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                        <Image src="/images/i.svg" alt="Instagram" width={20} height={20} className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                        <Image src="/images/l.svg" alt="LinkedIn" width={20} height={20} className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 - Sofia Ivanova */}
                        <div className="w-[410.67px] h-[557px] bg-transparent relative flex flex-col items-center">
                            {/* Image - Top Center with Offsets */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 mt-[-21.5px] ml-[-21.5px] z-10">
                                <div className="relative w-[287.5px] h-[268px]">
                                    <Image
                                        src="/images/P2.svg"
                                        alt="Sofia Ivanova"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="mt-[265px] text-center px-8">
                                <h3 className="text-[24px] font-bold text-gray-900 mb-1 tracking-tight">Sofia Ivanova</h3>
                                <p className="text-[#F48120] font-medium uppercase text-[18px] mb-3">Marketing Strategist</p>
                                <p className="text-gray-600 text-[14px] leading-relaxed tracking-tight">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tincidunt, turpis ac sodales blandit, arcu ex semper libero, sit amet.
                                </p>

                                {/* Social Icons */}
                                <div className="flex justify-center items-center gap-4 mt-6">
                                    <a href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                        <Image src="/images/f.svg" alt="Facebook" width={20} height={20} className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                        <Image src="/images/i.svg" alt="Instagram" width={20} height={20} className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                        <Image src="/images/l.svg" alt="LinkedIn" width={20} height={20} className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 - Leo Fernandes */}
                        <div className="w-[410.67px] h-[557px] bg-transparent relative flex flex-col items-center">
                            {/* Image - Top Center with Offsets */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 mt-[-21.5px] ml-[-21.5px] z-10">
                                <div className="relative w-[287.5px] h-[268px]">
                                    <Image
                                        src="/images/P3.svg"
                                        alt="Leo Fernandes"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="mt-[265px] text-center px-8">
                                <h3 className="text-[24px] font-bold text-gray-900 mb-1 tracking-tight">Leo Fernandes</h3>
                                <p className="text-[#F48120] font-medium uppercase text-[18px] mb-3">Innovation Architect</p>
                                <p className="text-gray-600 text-[14px] leading-relaxed tracking-tight">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tincidunt, turpis ac sodales blandit, arcu ex semper libero, sit amet.
                                </p>

                                {/* Social Icons */}
                                <div className="flex justify-center items-center gap-4 mt-6">
                                    <a href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                        <Image src="/images/f.svg" alt="Facebook" width={20} height={20} className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                        <Image src="/images/i.svg" alt="Instagram" width={20} height={20} className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black hover:scale-110 transition-transform duration-300">
                                        <Image src="/images/l.svg" alt="LinkedIn" width={20} height={20} className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
