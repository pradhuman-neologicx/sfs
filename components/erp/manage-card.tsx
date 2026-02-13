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
            className="p-6 flex flex-col"
            style={{ width: '316px', height: '316px', borderRadius: '24px', backgroundColor }}
        >
            {/* Icon Container */}
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-auto">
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
                        className={`px-3 py-1.5 rounded text-sm ${item === highlightedItem
                                ? 'bg-[#F48120] text-white font-medium'
                                : 'bg-white text-[#353535]'
                            }`}
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    )
}
