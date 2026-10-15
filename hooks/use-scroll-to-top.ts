'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export function useScrollToTop() {
    const [scrollY, setScrollY] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);
    const scrollAnimationRef = useRef<number | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            setScrollY(currentScrollY);
            setScrollProgress(maxScroll > 0 ? currentScrollY / maxScroll : 0);
        };

        handleScroll(); // initial
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = useCallback((duration: number = 2000) => {
        // Cancel any ongoing scroll animation
        if (scrollAnimationRef.current) {
            cancelAnimationFrame(scrollAnimationRef.current);
        }

        const startY = window.scrollY;
        const startTime = performance.now();

        const animateScroll = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease-out for smooth deceleration
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const newY = startY * (1 - easeProgress);

            window.scrollTo(0, newY);

            if (progress < 1) {
                scrollAnimationRef.current = requestAnimationFrame(animateScroll);
            } else {
                scrollAnimationRef.current = null;
            }
        };

        scrollAnimationRef.current = requestAnimationFrame(animateScroll);
    }, []);

    // Dynamic climb duration based on how far down the user is
    const climbDuration = Math.min(2500, Math.max(1200, scrollProgress * 2500));

    return { scrollY, scrollProgress, scrollToTop, climbDuration };
}
