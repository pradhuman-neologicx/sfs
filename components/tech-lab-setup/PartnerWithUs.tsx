"use client"

import React from 'react';
import Image from 'next/image';

const PartnerWithUs = () => {
    const [data, setData] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch('/api/robotics-ai-stem-partner-with-us');
                const result = await response.json();
                if (result.data) {
                    setData(result.data);
                }
            } catch (error) {
                console.error("Error loading partner with us data:", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const defaultData = {
        heading: "Partner With Us",
        paragraphs: [
            "A \"full one-stop solution\" is a promise that many offer, but few truly take ownership of. Our goal is not to hand you a program and walk away. We don't want to give you a solution and make you responsible for sustaining it alone.",
            "We want to grow with you.",
            "Our approach is built on continuous collaboration, improving, adapting, and upgrading the program alongside your school as technology, your students' skills, as well as your needs evolve.",
            "We are not looking for a client. We are looking for a partnership where teachers feel supported, students feel inspired, and the school feels confident that we are here for the long term."
        ],
        imageUrl: "/images/Robot Image.svg"
    };

    const displayData = data || defaultData;

    if (loading && !data) {
        return (
            <div className="w-full py-24 flex justify-center items-center bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F48120]"></div>
            </div>
        );
    }

    return (
        <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-20 py-8 md:py-16 lg:py-20 mb-8 md:mb-20">
            <div className="flex flex-col lg:grid lg:grid-cols-[60%_40%] gap-8 md:gap-16 lg:gap-12 items-center">
                {/* Left side: Image */}
                <div className="w-full flex justify-center lg:justify-start overflow-hidden order-1">
                    <div className="relative w-full max-w-[500px] lg:max-w-[720px] aspect-[634/628] rounded-2xl overflow-hidden shadow-lg">
                        <Image
                            src={displayData.imageUrl}
                            alt="Partner With Us"
                            fill
                            sizes="(max-width: 1024px) 100vw, 60vw"
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Right side: Content */}
                <div className="w-full flex flex-col justify-center text-center lg:text-left order-2">
                    <h2 className="text-[28px] xs:text-[32px] md:text-[42px] lg:text-[42px] xl:text-[52px] font-semibold text-black mb-4 md:mb-8 leading-tight tracking-tight">
                        {displayData.heading}
                    </h2>

                    <div className="space-y-4 md:space-y-6 text-[#353535] text-sm xs:text-base md:text-[18px] lg:text-[17px] xl:text-[18px] font-normal leading-relaxed md:leading-[30px]">
                        {displayData.paragraphs.map((para: string, idx: number) => (
                            <p key={idx}>{para}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PartnerWithUs;
