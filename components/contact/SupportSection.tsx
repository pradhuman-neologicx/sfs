"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface CardContactItem {
    id: number;
    heading: string;
    description: string | null;
    detailedDescription: string | null;
    iconUrl: string | null;
}

const DEFAULT_CARDS: CardContactItem[] = [
    {
        id: 10,
        heading: "Chat to Support",
        description: "Email:",
        detailedDescription: "info@schoolforschools.ai",
        iconUrl: "/images/chat support.svg"
    },
    {
        id: 11,
        heading: "Visit Us",
        description: null,
        detailedDescription: "Unit No. SH/3F/03 III Floor, Pacific Outlet Mall, Jasola Apollo Metro Station, Mathura Road, South East Delhi",
        iconUrl: "/images/Visit us.svg"
    },
    {
        id: 12,
        heading: "Call us",
        description: "Mon-Fri From 9am to 6pm.",
        detailedDescription: "+91 9311898992",
        iconUrl: "/images/Call Us.svg"
    }
];

export default function SupportSection() {
    const [heading, setHeading] = useState("We'd Love To Hear From You");
    const [description, setDescription] = useState("Chat to our friendly team.");
    const [cards, setCards] = useState<CardContactItem[]>(DEFAULT_CARDS);

    useEffect(() => {
        const fetchContactCards = async () => {
            try {
                const res = await fetch("https://strapi.schoolforschools.ai/api/card-contacts?populate[CardsContact][populate]=*");
                const json = await res.json();
                
                if (json?.data && json.data.length > 0) {
                    const item = json.data[0];
                    if (item.Heading) setHeading(item.Heading);
                    if (item.Discription) setDescription(item.Discription.trim());

                    if (item.CardsContact && item.CardsContact.length > 0) {
                        const parsedCards: CardContactItem[] = item.CardsContact.map((card: any, idx: number) => {
                            let rawIconUrl = card.icons?.url;
                            let fullIconUrl: string | null = null;
                            if (rawIconUrl) {
                                fullIconUrl = rawIconUrl.startsWith("http")
                                    ? rawIconUrl
                                    : `https://strapi.schoolforschools.ai${rawIconUrl}`;
                            }

                            return {
                                id: card.id || idx,
                                heading: card.Heading || "",
                                description: card.Discription ? card.Discription.trim() : null,
                                detailedDescription: card.Detailed_description ? card.Detailed_description.trim() : null,
                                iconUrl: fullIconUrl
                            };
                        });

                        setCards(parsedCards);
                    }
                }
            } catch (err) {
                console.error("Failed to load card-contacts from Strapi:", err);
            }
        };

        fetchContactCards();
    }, []);

    const getFallbackIcon = (cardHeading: string, index: number) => {
        const lower = cardHeading.toLowerCase();
        if (lower.includes("chat") || lower.includes("support") || lower.includes("email")) {
            return "/images/chat support.svg";
        }
        if (lower.includes("visit") || lower.includes("location") || lower.includes("address")) {
            return "/images/Visit us.svg";
        }
        if (lower.includes("call") || lower.includes("phone")) {
            return "/images/Call Us.svg";
        }
        const defaults = ["/images/chat support.svg", "/images/Visit us.svg", "/images/Call Us.svg"];
        return defaults[index % defaults.length];
    };

    return (
        <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto text-center mb-10 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#353535] mb-3 sm:mb-4">
                    {heading}
                </h2>
                {description && (
                    <p className="text-base sm:text-lg text-[#525252] whitespace-pre-line">
                        {description}
                    </p>
                )}
            </div>

            <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center">
                {cards.map((card, idx) => {
                    const iconSrc = card.iconUrl || getFallbackIcon(card.heading, idx);
                    const isSvg = iconSrc.endsWith(".svg");

                    const isLabelDescription = card.description && (card.description.endsWith(":") || card.description.toLowerCase().includes("email"));
                    const isPhoneNumber = card.detailedDescription && (card.detailedDescription.startsWith("+") || /^\d[\d\s-]{6,}/.test(card.detailedDescription));

                    return (
                        <div
                            key={card.id || idx}
                            style={{ minHeight: '224px' }}
                            className={`w-full max-w-[410.67px] bg-[#FFFCF9] border border-[#F1F1F1] rounded-[12px] p-6 sm:p-8 flex flex-col items-start shadow-[0px_4px_20px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0px_8px_30px_rgba(244,129,32,0.1)] ${
                                idx === 2 && cards.length === 3 ? "md:col-span-2 lg:col-span-1" : ""
                            }`}
                        >
                            <div className="flex items-center gap-4 mb-5 sm:mb-6">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] bg-white border border-[#F1F1F1] flex items-center justify-center shrink-0">
                                    <Image
                                        src={iconSrc}
                                        alt={card.heading || "Contact Icon"}
                                        width={24}
                                        height={24}
                                        className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                                        unoptimized={isSvg}
                                    />
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-[#353535]">{card.heading}</h3>
                            </div>

                            <div className="space-y-1 w-full">
                                {card.description && (
                                    <p className={`text-sm whitespace-pre-line ${isLabelDescription ? "font-semibold text-[#353535]" : "text-[#525252]"}`}>
                                        {card.description}
                                    </p>
                                )}
                                {card.detailedDescription && (
                                    <p className={`text-sm break-words leading-relaxed ${isLabelDescription ? "text-[#525252]" : isPhoneNumber ? "font-semibold text-[#353535]" : "text-[#525252]"}`}>
                                        {card.detailedDescription}
                                    </p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
