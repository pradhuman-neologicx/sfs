'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

// Keep animation code out of the initial bundle. It loads only when this control is used.
const ScrollToTopButton = dynamic(() => import('./ScrollToTopButton'), { ssr: false });
const LadderOverlay = dynamic(() => import('./LadderOverlay'), { ssr: false });
const ClimbingRobot = dynamic(() => import('./ClimbingRobot'), { ssr: false });

type AnimationState = 'idle' | 'sliding-in' | 'climbing' | 'at-top' | 'falling' | 'sliding-out';

export default function ScrollToTop() {
    const [state, setState] = useState<AnimationState>('idle');
    const [useFadedLadder, setUseFadedLadder] = useState(false);
    const animationFrameRef = useRef<number | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const robotRef = useRef<HTMLDivElement>(null);
    const startScrollYRef = useRef(0);
    const startProgressRef = useRef(0);

    const clearAllTimers = useCallback(() => {
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        animationFrameRef.current = null;
        timeoutRef.current = null;
    }, []);

    useEffect(() => () => clearAllTimers(), [clearAllTimers]);

    const handleClick = useCallback(() => {
        if (state !== 'idle') return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        startScrollYRef.current = window.scrollY;
        startProgressRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        setUseFadedLadder(false);
        setState('sliding-in');
    }, [state]);

    const setRobotTop = useCallback((progress: number) => {
        if (robotRef.current) robotRef.current.style.top = `${progress * 85}vh`;
    }, []);

    useEffect(() => {
        if (state === 'sliding-in') {
            setRobotTop(1);
            timeoutRef.current = setTimeout(() => setState('climbing'), 400);
        }

        if (state === 'climbing') {
            const startY = startScrollYRef.current;
            const duration = Math.min(4000, Math.max(2500, startProgressRef.current * 4000));
            const startTime = performance.now();
            const animate = (time: number) => {
                const progress = Math.min((time - startTime) / duration, 1);
                const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
                window.scrollTo(0, startY * (1 - eased));
                setRobotTop(1 - eased);
                if (progress < 1) animationFrameRef.current = requestAnimationFrame(animate);
                else {
                    window.scrollTo(0, 0);
                    setRobotTop(0);
                    setState('at-top');
                }
            };
            animationFrameRef.current = requestAnimationFrame(animate);
        }

        if (state === 'at-top') {
            setRobotTop(0);
            timeoutRef.current = setTimeout(() => setState('falling'), 600);
        }

        if (state === 'falling') {
            const startTime = performance.now();
            let fadedSet = false;
            const animate = (time: number) => {
                const progress = Math.min((time - startTime) / 2000, 1);
                setRobotTop(progress * progress);
                if (progress >= 0.5 && !fadedSet) {
                    fadedSet = true;
                    setUseFadedLadder(true);
                }
                if (progress < 1) animationFrameRef.current = requestAnimationFrame(animate);
                else {
                    setRobotTop(1);
                    setState('sliding-out');
                }
            };
            animationFrameRef.current = requestAnimationFrame(animate);
        }

        if (state === 'sliding-out') {
            timeoutRef.current = setTimeout(() => {
                setState('idle');
                setUseFadedLadder(false);
            }, 600);
        }

        return () => clearAllTimers();
    }, [state, clearAllTimers, setRobotTop]);

    const ladderState = state === 'sliding-in' ? 'sliding-in'
        : state === 'climbing' || state === 'at-top' ? 'visible'
            : state === 'falling' ? 'fading-out'
                : state === 'sliding-out' ? 'sliding-out' : 'hidden';
    const showClimbingRobot = ['sliding-in', 'climbing', 'at-top', 'falling', 'sliding-out'].includes(state);
    const robotAnimation = state === 'at-top' || state === 'falling' ? 'jump' : state === 'sliding-out' ? 'idle' : 'climbing';

    return (
        <>
            {state === 'idle' && <ScrollToTopButton onClick={handleClick} visible />}
            {ladderState !== 'hidden' && <LadderOverlay state={ladderState} useFaded={useFadedLadder} />}
            {showClimbingRobot && <ClimbingRobot ref={robotRef} animation={robotAnimation} visible />}
        </>
    );
}
