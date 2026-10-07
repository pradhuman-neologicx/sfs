'use client';

import React from 'react';
import Image from 'next/image';

type LadderState = 'hidden' | 'sliding-in' | 'visible' | 'fading-out' | 'sliding-out';

interface LadderOverlayProps {
    state: LadderState;
    useFaded: boolean; // true = show Ladder2.svg (faded version)
    onTransitionEnd?: () => void;
}

export default function LadderOverlay({ state, useFaded, onTransitionEnd }: LadderOverlayProps) {
    if (state === 'hidden') return null;

    const isVisible = state === 'visible' || state === 'sliding-in';
    const isOut = state === 'sliding-out';
    const isFading = state === 'fading-out';

    const getTransform = () => {
        if (isOut) return 'translateX(100%)';
        if (isFading) return 'translateX(100%)';
        if (state === 'sliding-in' || isVisible) return 'translateX(0)';
        return 'translateX(100%)';
    };

    const getOpacity = () => {
        if (isOut) return 0;
        if (isFading) return 0;
        return 1;
    };

    const getTransition = () => {
        if (isFading) return 'transform 2000ms ease-in-out, opacity 2000ms ease-in-out';
        if (isOut) return 'transform 600ms ease-in, opacity 600ms ease-in';
        return 'transform 400ms ease-out';
    };

    return (
        <div
            className="fixed right-6 top-0 h-screen z-40 w-12 pointer-events-none overflow-hidden"
            style={{
                transform: getTransform(),
                opacity: getOpacity(),
                transition: getTransition(),
            }}
            onTransitionEnd={onTransitionEnd}
        >
            <Image
                src="/images/Ladder2.svg"
                alt="Ladder"
                width={81}
                height={2420}
                className="absolute right-0 top-0 h-full w-auto"
            />
        </div>
    );
}
