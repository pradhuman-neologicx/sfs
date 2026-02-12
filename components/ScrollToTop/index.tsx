'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import ScrollToTopButton from './ScrollToTopButton';
import LadderOverlay from './LadderOverlay';
import ClimbingRobot from './ClimbingRobot';

type AnimationState =
    | 'idle'
    | 'sliding-in'
    | 'climbing'
    | 'at-top'
    | 'falling'
    | 'sliding-out';

export default function ScrollToTop() {
    const [state, setState] = useState<AnimationState>('idle');
    const [useFadedLadder, setUseFadedLadder] = useState(false);
    const animationFrameRef = useRef<number | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Direct DOM ref to the climbing robot container
    const robotRef = useRef<HTMLDivElement>(null);

    // Snapshot values at click time
    const startScrollYRef = useRef(0);
    const startProgressRef = useRef(0);

    const clearAllTimers = useCallback(() => {
        if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
            animationFrameRef.current = null;
        }
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => clearAllTimers();
    }, [clearAllTimers]);

    // Handle click on idle robot
    const handleClick = useCallback(() => {
        if (state !== 'idle') return;

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const currentProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;

        startScrollYRef.current = window.scrollY;
        startProgressRef.current = currentProgress;
        setUseFadedLadder(false);
        setState('sliding-in');
    }, [state]);

    // Directly set robot position on the DOM element (bypasses React render cycle)
    const setRobotTop = useCallback((progress: number) => {
        if (robotRef.current) {
            // progress: 0 = top of screen, 1 = bottom
            const topVh = progress * 85; // 0vh to 85vh
            robotRef.current.style.top = `${topVh}vh`;
        }
    }, []);

    // State machine transitions
    useEffect(() => {
        if (state === 'sliding-in') {
            // Set initial robot position immediately
            setRobotTop(startProgressRef.current);

            timeoutRef.current = setTimeout(() => {
                setState('climbing');
            }, 400);
        }

        if (state === 'climbing') {
            const startY = startScrollYRef.current;
            const startPos = startProgressRef.current;
            // Slow smooth duration: 2.5s–4s based on distance
            const duration = Math.min(4000, Math.max(2500, startPos * 4000));
            const startTime = performance.now();

            const animate = (currentTime: number) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Ease-in-out for smooth, natural feel
                const eased = progress < 0.5
                    ? 2 * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 2) / 2;

                // BOTH scroll and robot driven by the SAME eased value
                const newScrollY = startY * (1 - eased);
                const newRobotPos = startPos * (1 - eased);

                // Direct DOM updates — no React state, no batching delays
                window.scrollTo(0, newScrollY);
                setRobotTop(newRobotPos);

                if (progress < 1) {
                    animationFrameRef.current = requestAnimationFrame(animate);
                } else {
                    window.scrollTo(0, 0);
                    setRobotTop(0);
                    setState('at-top');
                }
            };

            animationFrameRef.current = requestAnimationFrame(animate);
        }

        if (state === 'at-top') {
            setRobotTop(0);
            timeoutRef.current = setTimeout(() => {
                setState('falling');
            }, 600);
        }

        if (state === 'falling') {
            const duration = 2000; // Slower fall (was 800)
            const startTime = performance.now();
            let fadedSet = false;

            const animate = (currentTime: number) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Ease-in for gravity-like fall
                const easedProgress = progress * progress;
                setRobotTop(easedProgress);

                if (progress >= 0.5 && !fadedSet) {
                    fadedSet = true;
                    setUseFadedLadder(true);
                }

                if (progress < 1) {
                    animationFrameRef.current = requestAnimationFrame(animate);
                } else {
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

    // Determine ladder state
    const getLadderState = () => {
        switch (state) {
            case 'idle':
                return 'hidden' as const;
            case 'sliding-in':
                return 'sliding-in' as const;
            case 'climbing':
            case 'at-top':
                return 'visible' as const;
            case 'falling':
                return 'fading-out' as const;
            case 'sliding-out':
                return 'sliding-out' as const;
            default:
                return 'hidden' as const;
        }
    };

    // Determine robot animation type
    const getRobotAnimation = () => {
        if (state === 'at-top') return 'jump' as const;
        if (state === 'falling') return 'jump' as const;
        return 'climbing' as const;
    };

    const showClimbingRobot =
        state === 'sliding-in' || state === 'climbing' || state === 'at-top' || state === 'falling';

    return (
        <>
            {/* Floating idle button */}
            <ScrollToTopButton
                onClick={handleClick}
                visible={state === 'idle'}
            />

            {/* Ladder overlay */}
            <LadderOverlay
                state={getLadderState()}
                useFaded={useFadedLadder}
            />

            {/* Climbing robot — ref for direct DOM position updates */}
            <ClimbingRobot
                ref={robotRef}
                animation={getRobotAnimation()}
                visible={showClimbingRobot}
            />
        </>
    );
}
