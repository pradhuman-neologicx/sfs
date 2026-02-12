'use client';

import React from 'react';
import Lottie from 'lottie-react';
import IdleAnimation from '@/public/animations/Idle.json';

interface ScrollToTopButtonProps {
    onClick: () => void;
    visible: boolean;
}

export default function ScrollToTopButton({ onClick, visible }: ScrollToTopButtonProps) {
    if (!visible) return null;

    return (
        <button
            onClick={onClick}
            className="fixed bottom-6 right-6 z-50 p-0 cursor-pointer
                 hover:scale-125 transition-transform duration-200
                 flex items-center justify-center group bg-transparent border-none appearance-none"
            aria-label="Back to Top"
            title="Back to Top"
        >
            <Lottie
                animationData={IdleAnimation}
                loop
                autoplay
                style={{ width: 115, height: 115 }}
            />
            {/* Tooltip */}
            <span
                className="absolute -top-10 left-1/2 -translate-x-1/2
                   bg-gray-800 text-white text-xs px-3 py-1.5 rounded-md
                   opacity-0 group-hover:opacity-100 transition-opacity duration-200
                   whitespace-nowrap pointer-events-none"
            >
                Back to Top
            </span>
        </button>
    );
}
