"use client"

interface ManageCardProps {
    icon: React.ReactNode
    title: string
    items: string[]
    highlightedItem?: string
    backgroundColor?: string
}

export default function ManageCard({ icon, title, items, highlightedItem, backgroundColor = '#FFF1EE' }: ManageCardProps) {
    return (
        <div
            className="flex flex-col relative w-full md:w-[302px] lg:w-[240px] xl:w-[302px] h-auto min-h-[302px] lg:min-h-[280px] xl:min-h-[302px]"
            style={{
                borderRadius: '24px',
                backgroundColor,
                // padding: '32px 24px 24px 24px' // Moved to classes for responsiveness
            }}
            className="flex flex-col relative w-full md:w-[302px] lg:w-full xl:w-[302px] h-auto min-h-[302px] p-6 lg:p-5 xl:p-8"
        >
            {/* Icon Container */}
            <div className="bg-white rounded-full flex items-center justify-center mb-auto" style={{ width: '92px', height: '92px' }}>
                {icon}
            </div>

            {/* Title */}
            <h3 className="text-[#353535] font-semibold text-xl mb-4">
                {title}
            </h3>

            {/* Items List */}
            <div className="flex flex-wrap gap-2">
                {items.map((item, index) => (
                    <span
                        key={index}
                        className={`px-3 py-1.5 rounded text-sm cursor-pointer transition-colors duration-300 ${item === highlightedItem
                            ? 'bg-[#F48120] text-white font-medium'
                            : 'bg-white text-[#353535] hover:bg-[#F48120] hover:text-white'
                            }`}
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    )
}
