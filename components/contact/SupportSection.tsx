import Image from "next/image";

export default function SupportSection() {
    return (
        <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto text-center mb-10 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#353535] mb-3 sm:mb-4">
                    We&apos;d Love To Hear From You
                </h2>
                <p className="text-base sm:text-lg text-[#525252]">Chat to our friendly team.</p>
            </div>

            <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center">
                {/* Chat Card */}
                <div
                    style={{ minHeight: '224px' }}
                    className="w-full max-w-[410.67px] bg-[#FFFCF9] border border-[#F1F1F1] rounded-[12px] p-6 sm:p-8 flex flex-col items-start shadow-[0px_4px_20px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0px_8px_30px_rgba(244,129,32,0.1)]"
                >
                    <div className="flex items-center gap-4 mb-5 sm:mb-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] bg-white border border-[#F1F1F1] flex items-center justify-center shrink-0">
                            <Image
                                src="/images/chat support.svg"
                                alt="Chat"
                                width={24}
                                height={24}
                                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                            />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#353535]">Chat to Support</h3>
                    </div>
                    <div className="space-y-1">
                        <p className="text-sm font-semibold text-[#353535]">Email:</p>
                        <p className="text-sm text-[#525252]">info@schoolforschools.ai</p>
                    </div>
                </div>

                {/* Visit Card */}
                <div
                    style={{ minHeight: '224px' }}
                    className="w-full max-w-[410.67px] bg-[#FFFCF9] border border-[#F1F1F1] rounded-[12px] p-6 sm:p-8 flex flex-col items-start shadow-[0px_10px_30px_rgba(0,0,0,0.04)] transition-all hover:shadow-[0px_15px_35px_rgba(244,129,32,0.1)]"
                >
                    <div className="flex items-center gap-4 mb-5 sm:mb-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] bg-white border border-[#F1F1F1] flex items-center justify-center shrink-0">
                            <Image
                                src="/images/Visit us.svg"
                                alt="Location"
                                width={24}
                                height={24}
                                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                            />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#353535]">Visit Us</h3>
                    </div>
                    <p className="text-sm text-[#525252] leading-relaxed">
                        Unit No. SH/3F/03
                        <br />
                        III Floor, Pacific Outlet Mall,
                        <br />
                        Jasola Apollo Metro Station,
                        <br />
                        Mathura Road, South East Delhi
                    </p>
                </div>

                {/* Call Card */}
                <div
                    style={{ minHeight: '224px' }}
                    className="w-full max-w-[410.67px] bg-[#FFFCF9] border border-[#F1F1F1] rounded-[12px] p-6 sm:p-8 flex flex-col items-start shadow-[0px_4px_20px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0px_8px_30px_rgba(244,129,32,0.1)] md:col-span-2 lg:col-span-1"
                >
                    <div className="flex items-center gap-4 mb-5 sm:mb-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] bg-white border border-[#F1F1F1] flex items-center justify-center shrink-0">
                            <Image
                                src="/images/Call Us.svg"
                                alt="Phone"
                                width={24}
                                height={24}
                                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                            />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#353535]">Call us</h3>
                    </div>
                    <div className="space-y-4">
                        <p className="text-sm text-[#525252]">Mon-Fri fro 8am to 6pm.</p>
                        <p className="text-sm font-semibold text-[#353535]">+1 (123) 567-890</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
