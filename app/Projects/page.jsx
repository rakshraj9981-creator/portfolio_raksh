"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Anton } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap" });

/* ------------------------------------------------------------------ */
/*  Data — replace with your own work                                  */
/*  (portrait images look best: the preview is a 3:4 card)             */
/* ------------------------------------------------------------------ */
const unsplash = (id) =>
    `https://images.unsplash.com/${id}?w=900&q=80&auto=format&fit=crop`;

export const projects = [
    { id: "01", code: "OA", slug: "project-01", name: "Project name", with: "Collaborator (Role)", year: "2026", image: unsplash("photo-1521791136064-7986c2920216") },
    { id: "02", code: "RK", slug: "project-02", name: "Project name", with: "Collaborator (Role)", year: "2026", image: unsplash("photo-1532094349884-543bc11b234d") },
    { id: "03", code: "AC", slug: "project-03", name: "Project name", with: "Collaborator (Role)", year: "2025", image: unsplash("photo-1523240795612-9a054b0db644") },
    { id: "04", code: "YB", slug: "project-04", name: "Project name", with: "Collaborator (Role)", year: "2025", image: unsplash("photo-1531206715517-5c0ba140b2b8") },
    { id: "05", code: "CS", slug: "project-05", name: "Project name", with: "Collaborator (Role)", year: "2025", image: unsplash("photo-1506905925346-21bda4d32df4") },
    { id: "06", code: "SK", slug: "project-06", name: "Project name", with: "Collaborator (Role)", year: "2025", image: unsplash("photo-1469474968028-56623f02e42e") },
    { id: "07", code: "PT", slug: "project-07", name: "Project name", with: "Collaborator (Role)", year: "2024", image: unsplash("photo-1500530855697-b586d89ba3ee") },
    { id: "08", code: "MG", slug: "project-08", name: "Project name", with: "Collaborator (Role)", year: "2024", image: unsplash("photo-1470071459604-3b5ec3a7fe05") },
    { id: "09", code: "ZT", slug: "project-09", name: "Project name", with: "Collaborator (Role)", year: "2023", image: unsplash("photo-1441974231531-c6227db76b6e") },
];

/* ------------------------------------------------------------------ */
/*  Look & feel constants (measured from the reference)                */
/* ------------------------------------------------------------------ */
const INK = "#000";
const DIM = "#8a8a8a"; // rows that are not hovered while the list is hovered
const RULE_ACTIVE = "#111";
const RULE_IDLE = "#cfcfcf";

const BIG_H = "13.76vw"; // height of the giant-number band
const META_H = "max(2.4vw, 34px)"; // height of the small info strip
const BIG_SIZE = "16.5vw"; // font-size of the giant number / code
const TEXT_NUDGE = "-0.01em"; // vertical optical nudge for the giant text

const FOLLOW = 0.14; // preview lerp factor (lower = floatier)
const PIVOT_Y = 26; // % — pointer sits 26% down the preview card

const TRANSITION = "color .35s ease, border-color .35s ease";

/* ------------------------------------------------------------------ */
/*  Arrow                                                              */
/* ------------------------------------------------------------------ */
function Arrow({ on }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 174 70"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinejoin="miter"
            className="pointer-events-none absolute right-[0.5vw] top-1/2 -translate-y-1/2"
            style={{
                width: "9.2vw",
                height: "auto",
                opacity: on ? 1 : 0,
                transform: `translateY(-50%) translateX(${on ? 0 : -14}px)`,
                transition: "opacity .35s ease, transform .45s cubic-bezier(.16,1,.3,1)",
            }}
        >
            <path d="M0 35H168" />
            <path d="M136 4L169 35L136 66" />
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/*  Row                                                                */
/* ------------------------------------------------------------------ */
function Row({ project, index, isActive, isDim, isLast, setRef }) {
    const color = isDim ? DIM : INK;
    const rule = isActive ? RULE_ACTIVE : RULE_IDLE;

    return (
        <li ref={setRef} data-row={index} style={{ color, transition: TRANSITION }}>
            <Link
                href={`/work/${project.slug}`}
                aria-label={`Project ${project.id}`}
                className="block outline-none"
            >
                {/* Giant number + code + arrow */}
                <div
                    className="relative grid grid-cols-[50%_1fr] items-center overflow-hidden"
                    style={{
                        height: BIG_H,
                        borderTop: `1px solid ${rule}`,
                        transition: TRANSITION,
                    }}
                >
                    <span
                        className={`${anton.className} block select-none whitespace-nowrap uppercase`}
                        style={{
                            fontSize: BIG_SIZE,
                            lineHeight: 0.9,
                            letterSpacing: "-0.01em",
                            transform: `translateY(${TEXT_NUDGE})`,
                        }}
                    >
                        P.{project.id}
                    </span>
                    <span
                        className={`${anton.className} block select-none whitespace-nowrap uppercase`}
                        style={{
                            fontSize: BIG_SIZE,
                            lineHeight: 0.9,
                            letterSpacing: "-0.01em",
                            transform: `translateY(${TEXT_NUDGE})`,
                        }}
                    >
                        {project.code}
                    </span>
                    <Arrow on={isActive} />
                </div>

                {/* Info strip */}
                <div
                    className={`${anton.className} grid grid-cols-[50%_25%_1fr] items-center uppercase`}
                    style={{
                        height: META_H,
                        borderTop: `1px solid ${rule}`,
                        borderBottom: isLast ? `1px solid ${RULE_IDLE}` : "none",
                        fontSize: "clamp(10px, 0.72vw, 14px)",
                        letterSpacing: "0.02em",
                        transition: TRANSITION,
                    }}
                >
                    <span>Project {project.id}</span>
                    <span className="truncate pr-2">
                        <i className="mr-1 text-[0.72em] not-italic opacity-60">Name:</i>
                        {project.name}
                    </span>
                    <span className="flex min-w-0 items-center justify-between gap-3">
                        <span className="truncate">
                            <i className="mr-1 text-[0.72em] not-italic opacity-60">With:</i>
                            {project.with}
                        </span>
                        <span className="shrink-0 pr-[0.3vw]">
                            <i className="mr-1 text-[0.72em] not-italic opacity-60">Year:</i>
                            {project.year}
                        </span>
                    </span>
                </div>
            </Link>
        </li>
    );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export function Projects() {
    const reduceMotion = useReducedMotion();

    const [active, setActive] = useState(null); // row under the pointer
    const [current, setCurrent] = useState(0); // last hovered row (keeps the preview image on exit)
    const [show, setShow] = useState(false); // pointer inside the section
    const [canHover, setCanHover] = useState(false);

    const rowRefs = useRef([]);
    const pointer = useRef({ x: 0, y: 0, inside: false });
    const previewRef = useRef(null);
    const dotRef = useRef(null);
    const dispRef = useRef(null);
    const burst = useRef(0);

    useEffect(() => {
        setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    }, []);

    /* Which row is under the pointer? Recomputed on move AND on scroll, so
       the highlight follows the list while it scrolls under a still cursor. */
    const pick = useCallback(() => {
        const { y, inside } = pointer.current;
        let found = null;
        if (inside) {
            rowRefs.current.forEach((el, i) => {
                if (!el) return;
                const r = el.getBoundingClientRect();
                if (y >= r.top && y < r.bottom) found = i;
            });
        }
        setActive((prev) => (prev === found ? prev : found));
        if (found !== null) setCurrent((prev) => (prev === found ? prev : found));
    }, []);

    useEffect(() => {
        if (!canHover) return;
        let raf = 0;
        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(pick);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(raf);
        };
    }, [canHover, pick]);

    /* Image change → short "tear" burst on the warp filter */
    useEffect(() => {
        if (!reduceMotion) burst.current = 30;
    }, [current, reduceMotion]);

    /* Preview follows the pointer with a lerp; its edges warp with speed */
    useEffect(() => {
        if (!canHover) return;
        let raf = 0;
        let cx = 0;
        let cy = 0;
        let primed = false;

        const loop = () => {
            const { x, y, inside } = pointer.current;
            if (!primed && inside) {
                cx = x;
                cy = y;
                primed = true;
            }
            const k = reduceMotion ? 1 : FOLLOW;
            const dx = x - cx;
            const dy = y - cy;
            cx += dx * k;
            cy += dy * k;

            if (previewRef.current) {
                previewRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -${PIVOT_Y}%)`;
            }
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
            }

            burst.current *= 0.9;
            const speed = Math.hypot(dx, dy) * k;
            const warp = reduceMotion ? 0 : Math.min(26, speed * 1.5) + burst.current;
            if (dispRef.current) dispRef.current.setAttribute("scale", warp.toFixed(2));

            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
    }, [canHover, reduceMotion]);

    const onMove = (e) => {
        if (!canHover) return;
        pointer.current.x = e.clientX;
        pointer.current.y = e.clientY;
        if (!pointer.current.inside) {
            pointer.current.inside = true;
            setShow(true);
        }
        pick();
    };

    const onLeave = () => {
        pointer.current.inside = false;
        setShow(false);
        pick();
    };

    const listHovered = canHover && active !== null;

    return (
        <section
            id="work"
            className="relative w-full bg-white text-black"
            onPointerMove={onMove}
            onPointerLeave={onLeave}
        >
            {/* Edge-warp filter used by the preview card */}
            <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
                <defs>
                    <filter id="projects-warp" x="-12%" y="-12%" width="124%" height="124%">
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.011 0.017"
                            numOctaves="2"
                            seed="4"
                            result="noise"
                        />
                        <feDisplacementMap
                            ref={dispRef}
                            in="SourceGraphic"
                            in2="noise"
                            scale="0"
                            xChannelSelector="R"
                            yChannelSelector="G"
                        />
                    </filter>
                </defs>
            </svg>

            <ul className="m-0 list-none p-0">
                {projects.map((p, i) => (
                    <Row
                        key={p.id}
                        project={p}
                        index={i}
                        isActive={listHovered && active === i}
                        isDim={listHovered && active !== i}
                        isLast={i === projects.length - 1}
                        setRef={(el) => (rowRefs.current[i] = el)}
                    />
                ))}
            </ul>

            {/* Cursor-following preview */}
            {canHover && (
                <>
                    <div
                        ref={previewRef}
                        aria-hidden="true"
                        className="pointer-events-none fixed left-0 top-0 z-40 will-change-transform"
                    >
                        <div
                            style={{
                                width: "clamp(220px, 19vw, 380px)",
                                aspectRatio: "359 / 464",
                                filter: "url(#projects-warp)",
                                opacity: show ? 1 : 0,
                                transform: `scale(${show ? 1 : 0.82})`,
                                transition:
                                    "opacity .3s ease, transform .45s cubic-bezier(.16,1,.3,1)",
                            }}
                            className="relative overflow-hidden bg-[#3a3a3a]"
                        >
                            <AnimatePresence>
                                <motion.img
                                    key={current}
                                    src={projects[current].image}
                                    alt=""
                                    initial={{ scale: 0.32, opacity: 0, filter: "blur(8px)" }}
                                    animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, transition: { duration: 0.16 } }}
                                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                    className="absolute inset-0 h-full w-full object-cover"
                                    draggable={false}
                                />
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Small dot at the pointer position */}
                    <div
                        ref={dotRef}
                        aria-hidden="true"
                        className="pointer-events-none fixed left-0 top-0 z-50 h-2 w-2 rounded-full bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.18)]"
                        style={{ opacity: show ? 1 : 0, transition: "opacity .2s ease" }}
                    />
                </>
            )}
        </section>
    );
}

export default Projects;