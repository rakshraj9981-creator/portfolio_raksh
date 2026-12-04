"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */
export function AkaruSection() {
    const sectionRef = useRef(null);
    const reduceMotion = useReducedMotion();

    // Scroll progress through this section:
    // Pinned across 220vh to provide smooth, responsive curtain reveal
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 24,
        mass: 0.3,
        restDelta: 0.001,
    });

    const p = reduceMotion ? scrollYProgress : smoothProgress;

    /* ------------------------------------------------------------------ */
    /*  AUTHENTIC SECTION OPENING                                         */
    /*  - Starts on pure black #0e0e0e (seamless from Contact)            */
    /*  - 5 vertical white stems centered on screen                       */
    /*  - Black curtain wipes away from right to left                     */
    /*  - Stems morph/expand into full bold black SVG letters AKARU       */
    /*  - Cream background #F1EFEB revealed underneath                    */
    /*  - Card 01 (Archidomo) glides in from right                        */
    /*  - Top navigation, editorial text, and social links fade in        */
    /*  - Settles permanently on this page — no subsequent card sliding!  */
    /* ------------------------------------------------------------------ */

    // Curtain wipe progress: 0% (fully covering) -> 100% (fully pulled left)
    const wipePct = useTransform(p, [0.06, 0.86], [0, 100]);
    const blackCurtainClip = useTransform(wipePct, (v) => `inset(0% ${v}% 0% 0%)`);

    // Card 01 glide in from right edge as cream is revealed
    const card1EnterX = useTransform(p, [0.08, 0.85], ["140px", "0px"]);
    const card1EnterScale = useTransform(p, [0.08, 0.85], [0.96, 1.0]);
    const card1EnterOpacity = useTransform(p, [0.08, 0.65], [0.2, 1]);



    // Editorial text & social links entrance
    const textOpacity = useTransform(p, [0.25, 0.85], [0, 1]);
    const textY = useTransform(p, [0.25, 0.85], [24, 0]);
    const linksOpacity = useTransform(p, [0.35, 0.88], [0, 1]);

    return (
        <section
            ref={sectionRef}
            className="relative w-full bg-[#0e0e0e] text-[#0e0e0e]"
            style={{ height: "220vh" }}
        >
            {/* Pinned Viewport Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* ============================================================== */}
                {/* LAYER 1: The Revealed Cream Canvas (#F1EFEB)                    */}
                {/* ============================================================== */}
                <div className="relative flex h-full w-full overflow-hidden bg-[#F1EFEB]">

                    {/* ---------------------------------------------------------- */}
                    {/* LEFT COLUMN: Fixed Branding, Bold Typography & Socials     */}
                    {/* ---------------------------------------------------------- */}
                    <div className="relative z-20 flex h-full w-[48vw] min-w-[48vw] flex-col justify-between border-r border-[#0e0e0e]/10 bg-[#F1EFEB] p-6 pt-16 sm:p-10 sm:pt-20 lg:p-12 lg:pt-20">
                        {/* RS - DA Display Typography */}
                        <div className="mt-4 flex w-full items-baseline text-[#0e0e0e] sm:mt-6 md:mt-10 lg:mt-12">
                            <h2 className="font-sans text-5xl font-black uppercase tracking-tight text-[#0e0e0e] sm:text-6xl md:text-7xl lg:text-8xl">
                                RS - DA
                            </h2>
                        </div>

                        {/* Editorial Narrative Paragraph */}
                        <motion.div
                            className="my-auto max-w-md py-6"
                            style={{ y: textY, opacity: textOpacity }}
                        >
                            <p className="font-sans text-base font-normal leading-snug tracking-tight text-[#0e0e0e] sm:text-lg md:text-xl">
                                Data Analyst with experience in data cleaning, EDA, SQL reporting, and
                                dashboarding across business and platform data. Skilled at turning raw data
                                into clear dashboards and insights that support strategic decisions.
                            </p>
                        </motion.div>

                        {/* Horizontal Rule & 4 Social Links */}
                        <motion.div className="w-full" style={{ opacity: linksOpacity }}>
                            <div className="mb-4 w-full border-t border-[#0e0e0e]/20" />
                            <div className="flex items-center justify-between font-sans text-xs font-semibold tracking-wider text-[#0e0e0e]/80">
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="transition-colors hover:text-black hover:underline"
                                >
                                    INSTAGRAM
                                </a>
                                <a
                                    href="https://linkedin.com/in/rakshrajsuryavanshi"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="transition-colors hover:text-black hover:underline"
                                >
                                    LINKEDIN
                                </a>
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="transition-colors hover:text-black hover:underline"
                                >
                                    TWITTER
                                </a>
                
                            </div>
                        </motion.div>
                    </div>

                    {/* ---------------------------------------------------------- */}
                    {/* RIGHT: Education Completed Showcase Card                    */}
                    {/* ---------------------------------------------------------- */}
                    <div className="relative flex h-full flex-1 overflow-hidden">
                        <motion.div
                            className="group relative flex h-full w-full flex-col justify-between p-8 pt-16 transition-colors duration-500 sm:p-12 sm:pt-20 lg:p-14 lg:pt-20"
                            style={{
                                backgroundColor: "#BCC9D4",
                                x: card1EnterX,
                                scale: card1EnterScale,
                                opacity: card1EnterOpacity,
                            }}
                        >
                            {/* Top Meta Row */}
                            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#0e0e0e]">
                                <div className="flex items-center gap-3">
                                    <span className="rounded-full border border-[#0e0e0e]/40 px-3.5 py-0.5 text-[11px] font-semibold">
                                        2025
                                    </span>
                                    <span className="font-semibold tracking-widest text-[#0e0e0e]/80">
                                        EDUCATION COMPLETED
                                    </span>
                                </div>
                                <span className="text-[11px] text-[#0e0e0e]/70">
                                    INDORE, INDIA
                                </span>
                            </div>

                            {/* Main Degree Typography */}
                            <div className="my-auto py-4">
                                <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-[#0e0e0e]/60">
                                    BACHELOR OF ENGINEERING (B.E.)
                                </span>
                                <h3 className="font-sans text-4xl font-normal tracking-tight text-[#0e0e0e] sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05]">
                                    Electronics &amp; Instrumentation
                                </h3>
                                <p className="mt-6 font-sans text-base font-normal text-[#0e0e0e]/85 sm:text-lg md:text-xl">
                                    Institute of Engineering &amp; Technology (IET), DAVV
                                </p>
                            </div>

                            {/* Minimalist Academic Spec Strip */}
                            <div className="grid grid-cols-3 gap-4 border-t border-[#0e0e0e]/15 pt-6 font-mono text-xs text-[#0e0e0e]">
                                <div>
                                    <span className="block text-[10px] tracking-widest text-[#0e0e0e]/50">DEGREE</span>
                                    <span className="mt-1 block font-semibold text-[#0e0e0e]/90">B.E.</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] tracking-widest text-[#0e0e0e]/50">DISCIPLINE</span>
                                    <span className="mt-1 block font-semibold text-[#0e0e0e]/90">Electronics &amp; Instrumentation</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] tracking-widest text-[#0e0e0e]/50">COMPLETED</span>
                                    <span className="mt-1 block font-semibold text-[#0e0e0e]/90">Class of 2025</span>
                                </div>
                            </div>

                            {/* Bottom Index & Action Button */}
                            <div className="mt-4 flex items-center justify-between border-t border-[#0e0e0e]/15 pt-4">
                                <span className="font-mono text-sm font-semibold tracking-wider text-[#0e0e0e]/70">
                                    01
                                </span>

                                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0e0e0e]/30 bg-transparent text-[#0e0e0e] transition-all duration-300 group-hover:border-black group-hover:bg-[#0e0e0e] group-hover:text-white">
                                    <svg
                                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M7 17L17 7M17 7H7M17 7V17"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* ============================================================== */}
                {/* LAYER 2: THE BLACK SCREEN OPENING WITH RS - DA                 */}
                {/*          Curtain wipe pulls right-to-left                      */}
                {/* ============================================================== */}
                <motion.div
                    className="pointer-events-none absolute inset-0 z-30 flex h-full w-full bg-[#0e0e0e]"
                    style={{
                        clipPath: blackCurtainClip,
                    }}
                >
                    {/* Left column mirroring exact layout, padding & dimensions */}
                    <div className="relative flex h-full w-[48vw] min-w-[48vw] flex-col justify-between border-r border-white/5 p-6 pt-16 sm:p-10 sm:pt-20 lg:p-12 lg:pt-20">
                        {/* RS - DA Display Typography on Black Screen */}
                        <div className="mt-4 flex w-full items-baseline text-[#F1EFEB] sm:mt-6 md:mt-10 lg:mt-12">
                            <h2 className="font-sans text-5xl font-black uppercase tracking-tight text-[#F1EFEB] sm:text-6xl md:text-7xl lg:text-8xl">
                                RS - DA
                            </h2>
                        </div>

                        {/* Empty spacing matching middle & footer */}
                        <div className="my-auto max-w-md py-6" />
                        <div className="w-full pb-2" />
                    </div>

                    {/* Right side of veil is pitch black #0e0e0e */}
                    <div className="flex-1 bg-[#0e0e0e]" />
                </motion.div>
            </div>
        </section>
    );
}

export default AkaruSection;
