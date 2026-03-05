"use client"

import React from 'react';
import Image from 'next/image';

const PartnerWithUs = () => {
    return (
        <section className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-20 py-16 mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Left side: Image */}
                <div className="w-full flex justify-center lg:justify-start">
                    <div className="relative w-[634px] h-[628px] overflow-hidden">
                        <img
                            src="/images/Robot Image.svg"
                            alt="Child looking at AI Robot"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Right side: Content */}
                <div className="w-full flex flex-col justify-center">
                    <h2 className="text-[40px] md:text-[48px] font-bold text-black mb-8 leading-tight tracking-tight">
                        Partner With Us
                    </h2>

                    <div className="space-y-6 text-[#353535] text-[18px] leading-[30px]">
                        <p>
                            A "full one-stop solution" is a promise that many offer, but few truly take ownership of.
                            <br />
                            Our goal is not to hand you a program and walk away. We don't want to give you a solution and make you responsible for sustaining it alone.
                        </p>

                        <p>
                            We want to grow with you.
                        </p>

                        <p>
                            Our approach is built on continuous collaboration, improving, adapting, and upgrading the program alongside your school as technology, your students' skills, as well as your needs evolve.
                        </p>

                        <p>
                            We are not looking for a client. We are looking for a partnership where teachers feel supported, students feel inspired, and the school feels confident that we are here for the long term.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PartnerWithUs;
