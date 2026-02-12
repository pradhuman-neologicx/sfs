'use client';

import React, { forwardRef } from 'react';
import Lottie from 'lottie-react';
import ClimbingAnimation from '@/public/animations/Climbing.json';
import JumpAnimation from '@/public/animations/Jump.json';
import IdleAnimation from '@/public/animations/Idle.json';

type RobotAnimation = 'climbing' | 'jump' | 'idle';

interface ClimbingRobotProps {
    animation: RobotAnimation;
    visible: boolean;
}

const ClimbingRobot = forwardRef<HTMLDivElement, ClimbingRobotProps>(
    function ClimbingRobot({ animation, visible }, ref) {
        if (!visible) return null;

        const animationData =
            animation === 'climbing'
                ? ClimbingAnimation
                : animation === 'jump'
                    ? JumpAnimation
                    : IdleAnimation;
        const shouldLoop = animation === 'climbing' || animation === 'idle';

        return (
            <div
                ref={ref}
                className="fixed z-50 pointer-events-none"
                style={{
                    right: '-21px', // Centered on ladder (48px center - 69px half-width)
                    top: '85vh', // start at bottom, will be updated directly by rAF
                    width: '138px',
                    height: '138px',
                }}
            >
                <Lottie
                    animationData={animationData}
                    loop={shouldLoop}
                    autoplay
                    style={{ width: 138, height: 138 }}
                />
            </div>
        );
    }
);

export default ClimbingRobot;
