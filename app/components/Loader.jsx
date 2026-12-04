"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TOTAL_FRAMES = 4;
const FRAME_DURATION = 95; // ms per frame (~10.5 fps for classic hand-drawn line-boil)

export function Loader({ onComplete }) {
    const [frame, setFrame] = useState(0);
    const [isExiting, setIsExiting] = useState(false);

    // Preload all frames on mount
    useEffect(() => {
        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new window.Image();
            img.src = `/loader/frame-${i}.png`;
        }
    }, []);

    // Frame-by-frame boiling animation loop
    useEffect(() => {
        const interval = setInterval(() => {
            setFrame((prev) => (prev + 1) % TOTAL_FRAMES);
        }, FRAME_DURATION);
        return () => clearInterval(interval);
    }, []);

    // Trigger transition after ~1.6s of loading animation
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsExiting(true);
        }, 1600);
        return () => clearTimeout(timer);
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 w-full h-[calc(100vh+12vw)] z-[9999] bg-white pointer-events-auto select-none"
            style={{
                // Slanted diagonal bottom edge matching the reference video wipe
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 6.5vw))",
                WebkitClipPath: "polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 6.5vw))",
            }}
            initial={{ y: "0%" }}
            animate={isExiting ? { y: "-115%" } : { y: "0%" }}
            transition={{
                duration: 1.5, // Slower, silky smooth upward wipe
                ease: [0.7, 0, 0.2, 1], // Graceful acceleration and decelerated settle
                delay: 0.25, // Envelope fades first, then curtain wipes up
            }}
            onAnimationComplete={() => {
                if (isExiting && onComplete) {
                    onComplete();
                }
            }}
        >
            {/* Viewport-height wrapper so envelope is strictly screen-centered */}
            <div className="flex h-screen w-full items-center justify-center">
                {/* Hand-drawn boiling envelope & LOADING sketch */}
                <motion.div
                    className="flex flex-col items-center justify-center"
                    initial={{ opacity: 1 }}
                    animate={isExiting ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={`/loader/frame-${frame}.png`}
                        alt="Loading..."
                        className="pointer-events-none h-[95px] w-[90px] select-none object-contain"
                        draggable={false}
                    />
                </motion.div>
            </div>
        </motion.div>
    );
}

export default Loader;
