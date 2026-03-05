import React from 'react';

const RobotSection = () => {
    return (
        <section className="w-full py-10 bg-white relative overflow-hidden flex flex-col md:flex-row items-center">
            {/* Left side: Image breaking container bounds */}
            <div className="w-full md:w-5/12 flex justify-start">
                {/* The image size is controlled here. We allow it to extend fully left. */}
                <div className="relative w-full ml-[-2%] md:ml-[-5%] lg:ml-[-10%] min-w-[300px] md:min-w-[600px]">
                    <img
                        src="/images/Robot section.svg"
                        alt="Robot holding a plug"
                        className="w-full h-auto object-contain object-left scale-110 origin-left"
                    />
                </div>
            </div>

            {/* Right side: Content */}
            <div className="w-full md:w-7/12 flex flex-col justify-center px-6 md:px-12 lg:pr-24 lg:pl-4 mt-10 md:mt-0">
                <div className="max-w-[550px]">
                    <h2 className="text-[40px] md:text-[54px] font-bold text-[#111827] mb-6 leading-[1.2] tracking-tight">
                        How We Build<br />Meaningful Learning
                    </h2>

                    <p className="text-[#353535] text-[18px] md:text-[20px] leading-[32px]">
                        Our academic program is a structured multi-year learning journey that grows with students. Each stage builds mindset, skills, and confidence for real-world application across careers, higher education, or independent projects.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default RobotSection;
