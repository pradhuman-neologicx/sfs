import React from 'react';

const RobotSection = () => {
    return (
        <section className="w-full py-10 md:py-16 lg:py-20 bg-white relative overflow-hidden">
            <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center px-6 md:px-0 md:pl-12 lg:pl-24 xl:pl-32">
                {/* Left side: Image */}
                <div className="w-full md:w-[45%] lg:w-5/12 flex justify-center md:justify-start">
                    <div className="relative w-full max-w-[320px] xs:max-w-[400px] md:max-w-full lg:max-w-[600px]">
                        <img
                            src="/images/Robot Section.svg"
                            alt="Robot holding a plug"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>

                {/* Right side: Content */}
                <div className="w-full md:w-[55%] lg:w-7/12 flex flex-col justify-center text-center md:text-left px-0 md:px-8 lg:pr-24 lg:pl-10 xl:pl-4 mt-8 md:mt-0">
                    <div className="max-w-[550px] mx-auto md:mx-0">
                        <h2 className="text-[26px] xs:text-[30px] sm:text-[31px] md:text-[30px] lg:text-[36px] xl:text-[44px] font-bold text-[#111827] mb-4 md:mb-6 leading-[1.2] tracking-tight">
                            How We Build<br />Meaningful Learning
                        </h2>

                        <p className="text-[#353535] text-[15px] xs:text-[16px] md:text-[16px] lg:text-[17px] xl:text-[18px] leading-relaxed">
                            Our academic program is a structured multi-year learning journey that grows with students. Each stage builds mindset, skills, and confidence for real-world application across careers, higher education, or independent projects.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RobotSection;
