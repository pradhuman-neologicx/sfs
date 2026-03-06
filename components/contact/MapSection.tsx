import Image from "next/image";

export default function MapSection() {
    return (
        <div className="w-full lg:w-[50%] flex items-center justify-center p-6 md:p-10 lg:p-6 min-h-[300px] md:min-h-[450px] lg:min-h-0 bg-[#E5E5E5] lg:bg-transparent">
            <div className="w-full max-w-[727px] h-full flex items-center justify-center">
                <Image
                    src="/images/MAP.svg"
                    alt="Location Map"
                    width={727}
                    height={818}
                    className="object-contain max-w-full h-auto grayscale brightness-[1.02] contrast-[0.95]"
                    priority
                />
            </div>
        </div>
    );
}
