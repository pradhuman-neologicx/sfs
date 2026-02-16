"use client"

export default function UpgradeToSfsSection() {
    return (
        <section
            className="w-full bg-[#F48120] flex flex-col items-center justify-start pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-32 md:pb-48 relative mb-[12rem] sm:mb-[16rem] md:mb-[20rem] lg:mb-[24rem]"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
                <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-semibold leading-tight mb-4 md:mb-6">
                    Upgrade to SFS ERP
                </h2>
                <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-normal leading-relaxed max-w-5xl mx-auto mb-8 md:mb-12">
                    AI powered SFS ERP solution is carefully designed to manage educational institutions with utmost ease and efficiency. It helps run all your school operations on a single platform, interfacing seamlessly with all user category- students, teachers, parents, management, admin, accounts etc.
                </p>

                <div className="absolute left-0 right-0 w-full flex justify-center top-[99%] z-10">
                    <div className="relative w-full max-w-[90%] md:max-w-[1280px]">
                        <img
                            src="/images/Upgrade to SFS.svg"
                            alt="Upgrade to SFS"
                            className="w-full h-auto drop-shadow-xl relative z-10"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
