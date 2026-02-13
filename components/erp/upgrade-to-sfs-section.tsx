"use client"

export default function UpgradeToSfsSection() {
    return (
        <section
            className="w-full bg-[#F48120] flex flex-col items-center justify-start pt-12 sm:pt-16 md:pt-20 lg:pt-24 relative"
            style={{ height: '616px', fontFamily: "'Inter', sans-serif', marginBottom: '280px'" }}
        >
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative h-full">
                <h2
                    className="text-white font-semibold leading-tight mb-6"
                    style={{ fontSize: '52px' }}
                >
                    Upgrade to SFS ERP
                </h2>
                <p
                    className="text-white font-normal leading-relaxed max-w-5xl mx-auto"
                    style={{ fontSize: '24px' }}
                >
                    AI powered SFS ERP solution is carefully designed to manage educational institutions with utmost ease and efficiency. It helps run all your school operations on a single platform, interfacing seamlessly with all user category- students, teachers, parents, management, admin, accounts etc.
                </p>

                {/* Image Container - Absolute positioned to overlap */}
                <div className="absolute left-0 right-0 w-full flex justify-center" style={{ top: '397px' }}>
                    <div className="relative w-full max-w-[1280px]">
                        <img
                            src="/images/Upgrade to SFS.svg"
                            alt="Upgrade to SFS"
                            className="w-full h-auto drop-shadow-xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
