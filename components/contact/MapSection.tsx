import Image from "next/image";

export default function MapSection() {
    return (
        <div className="w-full lg:w-[50%] flex items-center justify-center p-6 md:p-10 lg:p-6 min-h-[300px] md:min-h-[450px] lg:min-h-0 bg-[#E5E5E5] lg:bg-transparent">
            <div className="relative w-full max-w-[727px] h-full flex items-center justify-center">
                <Image
                    src="/images/Map.svg"
                    alt="Location Map"
                    width={727}
                    height={818}
                    className="object-contain max-w-full h-auto grayscale brightness-[1.02] contrast-[0.95]"
                    priority
                />
                {/* Location Overlay */}
                <div className="absolute top-[46%] left-[45%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    <Image
                        src="/images/Location.svg"
                        alt="Location Marker"
                        width={60}
                        height={60}
                        className="object-contain"
                    />
                </div>
                {/* Address Overlay */}
                <div className="absolute top-[47%] left-[50%] pointer-events-none">
                    <Image
                        src="/images/Address.svg"
                        alt="Address Information"
                        width={280}
                        height={120}
                        className="object-contain"
                    />
                </div>
            </div>
        </div>
    );
}
