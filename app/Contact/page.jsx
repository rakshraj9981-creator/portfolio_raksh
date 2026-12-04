"use client";

import { useEffect, useRef, useState } from "react";
import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    useReducedMotion,
} from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Content — replace with your own                                    */
/* ------------------------------------------------------------------ */
const CONTACT = {
    heading: "Let’s Talk",
    headingHref: "mailto:Raksharajsuryavanshi1@gmail.com",
    enquireLabel: "Contact",
    enquire: [
        { email: "Raksharajsuryavanshi1@gmail.com", label: "Email", href: "mailto:Raksharajsuryavanshi1@gmail.com" },
        { email: "+91-7869897838", label: "Phone / WhatsApp", href: "tel:+917869897838" },
        { email: "linkedin.com/in/rakshrajsuryavanshi", label: "LinkedIn", href: "https://linkedin.com/in/rakshrajsuryavanshi" },
    ],
    addressLabel: "Location",
    address: "Pimpri-Chinchwad, Maharashtra, India",
    digitalLabel: "Core Expertise",
    digitalText: "Turning data into strategic decisions",
    digitalLink: { label: "LinkedIn", href: "https://linkedin.com/in/rakshrajsuryavanshi" },
    legal: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Use", href: "#" },
    ],
    copyright: "Copyright © 2026 RAKSHARAJ SURYAVANSHI – All Rights Reserved.",
    devBy: { label: "Portfolio of", name: "RAKSHARAJ S.", href: "https://linkedin.com/in/rakshrajsuryavanshi" },
    wordmark: "RAKSH",
    cookie: {
        text: "This site uses cookies.",
        decline: "Decline",
        accept: "Accept",
        storageKey: "cookie-consent",
    },
    invertLabel: "invert color",
};

// Nav (same columns as the reference: 12.5 / 37.5 / 50 / 62.5 / 75 / 87.5 %)
const NAV = [
    { label: "Philosophy", href: "#", x: 12.2, hideNarrow: true },
    { label: "Works", href: "#work", x: 37.2 },
    { label: "Services", href: "#", x: 49.8, hideNarrow: true },
    { label: "Process", href: "#", x: 62.4 },
    { label: "Company", href: "#", x: 74.9, hideNarrow: true },
    { label: "Contact", href: "#contact", x: 87.5, active: true },
];

/* ------------------------------------------------------------------ */
/*  Switches                                                           */
/* ------------------------------------------------------------------ */
const SHOW_COOKIE_BAR = false; // cookie banner
const SHOW_WORDMARK = false; // giant bottom wordmark (disabled to stop at contact content)

/* ------------------------------------------------------------------ */
/*  Look & feel                                                        */
/* ------------------------------------------------------------------ */
const FONT = '"Helvetica Neue", Helvetica, Arial, "Inter", sans-serif';
const DARK = "#0f0f0f";
const LIGHT = "#eeeeee";
const MUTE_ON_LIGHT = "#9b9b9b";
const MUTE_ON_DARK = "#7c7c7c";

/* ------------------------------------------------------------------ */
/*  Scroll layout                                                      */
/*    DARK_VH  – scroll distance for the dark Working Worldwide section*/
/*    OPEN_VH  – scroll distance for the cross to open (≈ 2.3 s)       */
/*    SHIFT_VH – scroll distance for the content to slide under the    */
/*               rule while the wordmark rises (0 when no wordmark)    */
/* ------------------------------------------------------------------ */
const DARK_VH = 140;
const OPEN_VH = 170;
const SHIFT_VH = SHOW_WORDMARK ? 45 : 0;
const TOTAL_SCROLL_VH = DARK_VH + OPEN_VH + SHIFT_VH;
const DARK_SHARE = DARK_VH / TOTAL_SCROLL_VH;
const T_TOTAL = 2.3; // seconds of "reference time" the opening is mapped onto

/* ------------------------------------------------------------------ */
/*  Celestial Wireframe Globe with Orbiting Satellite Dot              */
/*  (The rolling dot traverses all strips one by one continuously)     */
/* ------------------------------------------------------------------ */
const GLOBE_ORBITS = [
    { rx: 380, ry: 180, tilt: 0 },   // 0: Equator
    { rx: 370, ry: 165, tilt: -12 }, // 1: Upper Tilted
    { rx: 160, ry: 180, tilt: 0 },   // 2: Outer Meridian
    { rx: 360, ry: 150, tilt: -18 }, // 3: Dashed Track
    { rx: 65, ry: 180, tilt: 0 },    // 4: Inner Meridian
    { rx: 370, ry: 160, tilt: 15 },  // 5: Counter Tilted
];

function WorldwideGlobe({ fg, mute }) {
    const [dotPos, setDotPos] = useState({ x: 500, y: 300 });
    const [activeOrbit, setActiveOrbit] = useState(0);

    useEffect(() => {
        let frame = 0;
        const start = performance.now();
        const LAP_MS = 4800; // Duration per strip (seconds per lap - slowed down for a smooth, relaxed orbital float)
        const numOrbits = GLOBE_ORBITS.length;

        const tick = (now) => {
            const elapsed = Math.max(0, now - start);
            const totalProgress = elapsed / LAP_MS;
            const orbitIdx = ((Math.floor(totalProgress) % numOrbits) + numOrbits) % numOrbits;
            const nextIdx = (orbitIdx + 1) % numOrbits;
            const lapFrac = Math.max(0, totalProgress % 1);

            setActiveOrbit(orbitIdx);

            // Smooth transition into next orbit during the final 30% of each lap
            const TRANS_START = 0.7;
            let blend = 0;
            if (lapFrac > TRANS_START) {
                const raw = (lapFrac - TRANS_START) / (1 - TRANS_START);
                blend = raw * raw * (3 - 2 * raw); // smoothstep
            }

            const cur = GLOBE_ORBITS[orbitIdx] || GLOBE_ORBITS[0];
            const nxt = GLOBE_ORBITS[nextIdx] || GLOBE_ORBITS[0];

            const currentRx = cur.rx + (nxt.rx - cur.rx) * blend;
            const currentRy = cur.ry + (nxt.ry - cur.ry) * blend;
            const currentTiltDeg = cur.tilt + (nxt.tilt - cur.tilt) * blend;
            const tiltRad = (currentTiltDeg * Math.PI) / 180;

            const angle = totalProgress * 2 * Math.PI;
            const px = currentRx * Math.cos(angle);
            const py = currentRy * Math.sin(angle);

            const cosT = Math.cos(tiltRad);
            const sinT = Math.sin(tiltRad);

            const x = 500 + px * cosT - py * sinT;
            const y = 300 + px * sinT + py * cosT;

            setDotPos({ x, y });
            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <svg
            viewBox="0 0 1000 600"
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: "min(92vw, 1050px)", height: "auto", overflow: "visible" }}
        >
            <defs>
                <filter id="globe-dot-glow" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur1" />
                    <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur2" />
                    <feMerge>
                        <feMergeNode in="blur2" />
                        <feMergeNode in="blur1" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Strip 0: Horizontal Equator */}
            <ellipse
                cx="500"
                cy="300"
                rx="380"
                ry="180"
                fill="none"
                stroke={fg}
                strokeWidth={activeOrbit === 0 ? "1.8" : "1"}
                strokeOpacity={activeOrbit === 0 ? "0.45" : "0.18"}
                style={{ transition: "stroke-opacity 0.4s ease, stroke-width 0.4s ease" }}
            />

            {/* Strip 1: Upper Tilted Orbital Ring (-12 deg) */}
            <ellipse
                cx="500"
                cy="300"
                rx="370"
                ry="165"
                fill="none"
                stroke={fg}
                strokeWidth={activeOrbit === 1 ? "1.8" : "1"}
                strokeOpacity={activeOrbit === 1 ? "0.42" : "0.16"}
                transform="rotate(-12 500 300)"
                style={{ transition: "stroke-opacity 0.4s ease, stroke-width 0.4s ease" }}
            />

            {/* Strip 2: Outer Meridian Ellipse */}
            <ellipse
                cx="500"
                cy="300"
                rx="160"
                ry="180"
                fill="none"
                stroke={fg}
                strokeWidth={activeOrbit === 2 ? "1.8" : "1"}
                strokeOpacity={activeOrbit === 2 ? "0.42" : "0.16"}
                style={{ transition: "stroke-opacity 0.4s ease, stroke-width 0.4s ease" }}
            />

            {/* Strip 3: Dashed Orbital Track (-18 deg) */}
            <ellipse
                cx="500"
                cy="300"
                rx="360"
                ry="150"
                fill="none"
                stroke={fg}
                strokeWidth={activeOrbit === 3 ? "2" : "1.2"}
                strokeOpacity={activeOrbit === 3 ? "0.55" : "0.26"}
                strokeDasharray="4 6"
                transform="rotate(-18 500 300)"
                style={{ transition: "stroke-opacity 0.4s ease, stroke-width 0.4s ease" }}
            />

            {/* Strip 4: Inner Narrow Meridian Ellipse */}
            <ellipse
                cx="500"
                cy="300"
                rx="65"
                ry="180"
                fill="none"
                stroke={fg}
                strokeWidth={activeOrbit === 4 ? "1.8" : "1"}
                strokeOpacity={activeOrbit === 4 ? "0.4" : "0.13"}
                style={{ transition: "stroke-opacity 0.4s ease, stroke-width 0.4s ease" }}
            />

            {/* Strip 5: Counter-Tilted Orbital Ring (+15 deg) */}
            <ellipse
                cx="500"
                cy="300"
                rx="370"
                ry="160"
                fill="none"
                stroke={fg}
                strokeWidth={activeOrbit === 5 ? "1.8" : "1"}
                strokeOpacity={activeOrbit === 5 ? "0.42" : "0.15"}
                transform="rotate(15 500 300)"
                style={{ transition: "stroke-opacity 0.4s ease, stroke-width 0.4s ease" }}
            />

            {/* Luminous orbiting celestial dot */}
            <circle
                cx={dotPos.x}
                cy={dotPos.y}
                r="4"
                fill="#ffffff"
                filter="url(#globe-dot-glow)"
            />
            <circle
                cx={dotPos.x}
                cy={dotPos.y}
                r="2"
                fill="#ffffff"
            />
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/*  Dark Pre-Section: "World" & "Wide" parting + Celestial Globe       */
/* ------------------------------------------------------------------ */
function WorkingWorldwide({ darkP, q, fg, mute, narrow }) {
    // Overall fade of the dark section as the aperture expands over it
    const darkSectionOpacity = useTransform(q, [0.35, 0.8], [1, 0]);

    // On scroll:
    // "World" smoothly parts to the left corner / side
    // "Wide" smoothly parts to the right corner / side
    const worldX = useTransform(darkP, [0, 1], ["0vw", narrow ? "-20vw" : "-27.5vw"]);
    const wideX = useTransform(darkP, [0, 1], ["0vw", narrow ? "20vw" : "27.5vw"]);

    return (
        <motion.div
            className="pointer-events-none absolute inset-0 select-none overflow-hidden"
            style={{ opacity: darkSectionOpacity, zIndex: 5 }}
        >
            {/* ── 1. Center Celestial Wireframe Globe ── */}
            <WorldwideGlobe fg={fg} mute={mute} />

            {/* ── 2. "Data" and "Insights" dynamic parting typography ── */}
            <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                {/* "Data" -> glides to the left corner on scroll */}
                <motion.div
                    style={{
                        x: worldX,
                        marginRight: narrow ? "1.5vw" : "2vw",
                        fontSize: narrow ? "clamp(36px, 11vw, 64px)" : "clamp(48px, 7.5vw, 118px)",
                        fontWeight: 400,
                        lineHeight: 1,
                        letterSpacing: "-0.035em",
                        color: fg,
                        fontFamily: FONT,
                        whiteSpace: "nowrap",
                    }}
                >
                    Data
                </motion.div>

                {/* "Insights" -> glides to the right corner on scroll */}
                <motion.div
                    style={{
                        x: wideX,
                        marginLeft: narrow ? "1.5vw" : "2vw",
                        fontSize: narrow ? "clamp(36px, 11vw, 64px)" : "clamp(48px, 7.5vw, 118px)",
                        fontWeight: 400,
                        lineHeight: 1,
                        letterSpacing: "-0.035em",
                        color: fg,
                        fontFamily: FONT,
                        whiteSpace: "nowrap",
                    }}
                >
                    Insights
                </motion.div>
            </div>
        </motion.div>
    );
}

const RULE_Y = 49.3; // % — the rule / clip edge
const SHIFT_PCT = 10.5; // % of the viewport the content slides up

/* ------------------------------------------------------------------ */
/*  The cross — measured frame by frame from the reference             */
/*  Light shape = vertical bar ∪ horizontal bar (all values in %).     */
/*  Arrays are sampled every 0.1 s, t = 0 → 2.1 s.                     */
/* ------------------------------------------------------------------ */
// left edge of the vertical bar (right edge mirrors it)
const V_LEFT = [39.7, 39.7, 39.2, 38.3, 37.6, 36.9, 36.7, 35.6, 34.7, 33.4, 32.5, 32.0, 31.4, 31.1, 30.9, 30.7, 30.3, 29.4, 28.6, 27.8, 26.6, 25.6];
// left edge of the horizontal bar (right edge mirrors it)
const H_LEFT = [19.5, 19.4, 18.0, 15.2, 13.2, 11.0, 10.2, 7.1, 4.2, 0.5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
// top edge of the horizontal bar (bottom edge mirrors it)
const H_TOP = [29.3, 29.2, 28.2, 26.3, 24.9, 23.4, 22.9, 20.7, 18.4, 16.2, 14.4, 13.2, 12.1, 11.4, 11.0, 10.6, 9.8, 7.8, 6.1, 4.6, 2.0, 0];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (x) => x * x * (3 - 2 * x);

function sample(arr, t) {
    const x = clamp(t / 0.1, 0, arr.length - 1);
    const i = Math.floor(x);
    return i >= arr.length - 1 ? arr[arr.length - 1] : lerp(arr[i], arr[i + 1], x - i);
}

function crossPolygon(t) {
    // Initial opening factor — starts completely closed (0% size at center) and opens as you scroll
    const OPEN_DUR = 0.45;
    const g = smooth(clamp(t / OPEN_DUR, 0, 1));

    const rawVL = sample(V_LEFT, t);
    const rawHL = sample(H_LEFT, t);
    const rawHT = sample(H_TOP, t);

    const vL = lerp(50, rawVL, g);
    const hL = lerp(50, rawHL, g);
    const hT = lerp(50, rawHT, g);
    const vT = lerp(50, 0, g);
    const vB = lerp(50, 100, g);

    const vR = 100 - vL;
    const hR = 100 - hL;
    const hB = 100 - hT;

    const pts = [
        [vL, vT], [vR, vT], [vR, hT], [hR, hT], [hR, hB], [vR, hB],
        [vR, vB], [vL, vB], [vL, hB], [hL, hB], [hL, hT], [vL, hT],
    ];
    return `polygon(${pts.map(([x, y]) => `${x.toFixed(3)}% ${y.toFixed(3)}%`).join(",")})`;
}

/* ------------------------------------------------------------------ */
/*  Reveal: fade + rise + de-blur, driven by the opening timeline      */
/*  Every reveal finishes before t = T_TOTAL, so nothing stays faded.  */
/* ------------------------------------------------------------------ */
function Reveal({ t, start, dur = 0.4, className, style, children, as = "div", ...rest }) {
    const k = useTransform(t, (v) => smooth(clamp((v - start) / dur, 0, 1)));
    const y = useTransform(k, [0, 1], [20, 0]);
    const filter = useTransform(k, (v) => `blur(${((1 - v) * 5).toFixed(2)}px)`);
    const Tag = motion[as];
    return (
        <Tag className={className} style={{ ...style, opacity: k, y, filter }} {...rest}>
            {children}
        </Tag>
    );
}

const labelCls = "absolute whitespace-nowrap";
const labelStyle = (mute) => ({
    fontSize: "clamp(9px, 0.7vw, 14px)",
    lineHeight: 1.2,
    color: mute,
});
const mainStyle = {
    fontSize: "clamp(11px, 0.9vw, 18px)",
    lineHeight: 1.4,
    letterSpacing: "0",
};
const subStyle = (mute) => ({
    fontSize: "clamp(8px, 0.6vw, 12px)",
    lineHeight: 1.2,
    color: mute,
});
const footStyle = {
    fontSize: "clamp(9px, 0.7vw, 14px)",
    lineHeight: 1.15,
};

/* ------------------------------------------------------------------ */
/*  "Dev. by" mark — squashed power ring                               */
/* ------------------------------------------------------------------ */
function RingMark() {
    return (
        <svg viewBox="0 0 24 18" width="1.55em" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d="M8.2 3.4A10.4 7.2 0 1 0 15.8 3.4" />
            <path d="M12 1.2V8.2" />
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/*  Cookie bar — sits on the bottom edge, 12.4 % from the left          */
/* ------------------------------------------------------------------ */
function CookieBar({ narrow, bg, fg }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        try {
            if (!window.localStorage.getItem(CONTACT.cookie.storageKey)) setOpen(true);
        } catch (e) {
            setOpen(true);
        }
    }, []);

    const answer = (value) => {
        try {
            window.localStorage.setItem(CONTACT.cookie.storageKey, value);
        } catch (e) {
            /* storage unavailable – just close it */
        }
        setOpen(false);
    };

    if (!open) return null;

    const btn = {
        background: "transparent",
        border: 0,
        padding: 0,
        margin: 0,
        color: "inherit",
        font: "inherit",
        fontWeight: 500,
        cursor: "pointer",
        textDecoration: "underline",
        textDecorationThickness: "1px",
        textUnderlineOffset: "2px",
    };

    return (
        <div
            role="dialog"
            aria-label="Cookie notice"
            className="absolute z-40 flex items-start justify-between"
            style={{
                left: narrow ? "3%" : "12.4%",
                bottom: narrow ? "3.4%" : 0,
                width: narrow ? "94%" : "19%",
                minWidth: narrow ? 0 : 250,
                height: narrow ? "auto" : "4.2%",
                minHeight: 30,
                padding: narrow ? "10px 12px" : "0.86vw 0.83vw 0 0.83vw",
                background: bg,
                color: fg,
                fontFamily: FONT,
                fontSize: "clamp(10px, 0.7vw, 14px)",
                fontWeight: 500,
                lineHeight: 1.2,
            }}
        >
            <span>{CONTACT.cookie.text}</span>
            <span className="flex" style={{ gap: "0.5vw", columnGap: 8 }}>
                <button type="button" style={btn} onClick={() => answer("declined")}>
                    {CONTACT.cookie.decline}
                </button>
                <button type="button" style={btn} onClick={() => answer("accepted")}>
                    {CONTACT.cookie.accept}
                </button>
            </span>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export function Contact() {
    const sectionRef = useRef(null);
    const stageRef = useRef(null);
    const dotRef = useRef(null);
    const reduceMotion = useReducedMotion();

    const [narrow, setNarrow] = useState(false);
    const [inverted, setInverted] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 767px)");
        const update = () => setNarrow(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    /* ---- progress + manual pinning (works inside any host layout) ---- */
    const raw = useMotionValue(0);
    const spring = useSpring(raw, { stiffness: 120, damping: 28, mass: 0.4, restDelta: 0.0005 });
    const p = reduceMotion ? raw : spring;

    useEffect(() => {
        const section = sectionRef.current;
        const stage = stageRef.current;
        if (!section || !stage) return;

        let raf = 0;
        let lastKey = "";

        const update = () => {
            raf = 0;
            const r = section.getBoundingClientRect();
            const vh = stage.offsetHeight || window.innerHeight;
            const range = Math.max(1, r.height - vh);
            raw.set(clamp(-r.top / range, 0, 1));

            let mode = "pinned";
            if (r.top > 0) mode = "before";
            else if (r.bottom < vh) mode = "after";

            const key = `${mode}|${Math.round(r.left)}|${Math.round(r.width)}`;
            if (key === lastKey) return;
            lastKey = key;

            const s = stage.style;
            s.width = `${r.width}px`;
            if (mode === "pinned") {
                s.position = "fixed";
                s.top = "0px";
                s.bottom = "auto";
                s.left = `${r.left}px`;
            } else {
                s.position = "absolute";
                s.left = "0px";
                s.top = mode === "before" ? "0px" : "auto";
                s.bottom = mode === "after" ? "0px" : "auto";
            }
        };

        const schedule = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", schedule, { passive: true, capture: true });
        window.addEventListener("resize", schedule);
        window.addEventListener("load", schedule);
        const ro = new ResizeObserver(schedule);
        ro.observe(section);
        const settle = setTimeout(schedule, 300);

        return () => {
            cancelAnimationFrame(raf);
            clearTimeout(settle);
            window.removeEventListener("scroll", schedule, true);
            window.removeEventListener("resize", schedule);
            window.removeEventListener("load", schedule);
            ro.disconnect();
        };
    }, [raw]);

    /* ---- timelines ---- */
    // darkP: 0 -> 1 during the Working Worldwide dark section
    const darkP = useTransform(p, (v) => clamp(v / DARK_SHARE, 0, 1));
    // q: 0 -> 1 during the cross aperture opening
    const q = useTransform(p, (v) => clamp((v - DARK_SHARE) / (1 - DARK_SHARE), 0, 1));
    const r = useTransform(q, [0.85, 1], [0, 1]);
    const t = useTransform(q, (v) => v * T_TOTAL); // reference seconds

    const clip = useTransform(t, crossPolygon);
    const shiftY = useTransform(r, [0, 1], ["0%", `-${SHIFT_PCT}%`]);
    const ruleScale = useTransform(r, [0.55, 0.9], [0.12, 1]);
    const ruleOpacity = useTransform(r, [0.5, 0.62], [0, 1]);

    /* ---- custom dot cursor ---- */
    const onMove = (e) => {
        const d = dotRef.current;
        if (!d) return;
        d.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        d.style.opacity = "1";
    };
    const onLeave = () => {
        if (dotRef.current) dotRef.current.style.opacity = "0";
    };

    const base = inverted ? LIGHT : DARK;
    const panel = inverted ? DARK : LIGHT;
    const ink = inverted ? LIGHT : DARK;
    const mute = inverted ? MUTE_ON_DARK : MUTE_ON_LIGHT;

    const preFg = panel;
    const preMute = inverted ? MUTE_ON_LIGHT : MUTE_ON_DARK;

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="relative w-full"
            style={{
                height: `${100 + TOTAL_SCROLL_VH}vh`,
                minHeight: `${100 + TOTAL_SCROLL_VH}vh`,
                flexShrink: 0,
                background: base,
            }}
        >
            {/* Stage — pinned by the effect above */}
            <div
                ref={stageRef}
                onPointerMove={onMove}
                onPointerLeave={onLeave}
                className="absolute left-0 top-0 w-full select-none overflow-hidden"
                style={{ height: "100svh", background: base, color: ink, fontFamily: FONT, isolation: "isolate" }}
            >
                {/* ── Dark section: Working Worldwide + Team + Celestial Globe ── */}
                <WorkingWorldwide darkP={darkP} q={q} fg={preFg} mute={preMute} narrow={narrow} />

                {/* ── Light panel, revealed through the cross-shaped window ── */}
                <motion.div
                    className="absolute inset-0 z-10"
                    style={{ background: panel, clipPath: clip, WebkitClipPath: clip }}
                >
                    {/* content window: everything above the rule is hidden */}
                    <div
                        className="absolute inset-0"
                        style={{ clipPath: `inset(${RULE_Y}% 0 0 0)`, WebkitClipPath: `inset(${RULE_Y}% 0 0 0)` }}
                    >
                        <motion.div className="absolute inset-0" style={{ y: shiftY }}>
                            {narrow ? (
                                <NarrowContent t={t} mute={mute} />
                            ) : (
                                <DesktopContent t={t} mute={mute} />
                            )}

                            {/* Giant wordmark — its top edge peeks up from the bottom */}
                            {SHOW_WORDMARK && (
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 1000 220"
                                    preserveAspectRatio="none"
                                    className="absolute left-0 w-full"
                                    style={{ top: "100.1%", height: "auto" }}
                                >
                                    <text
                                        x="0"
                                        y="214"
                                        textLength="1000"
                                        lengthAdjust="spacingAndGlyphs"
                                        fontSize="296"
                                        fontWeight="700"
                                        fill="currentColor"
                                        style={{ fontFamily: FONT, letterSpacing: "-0.02em" }}
                                    >
                                        {CONTACT.wordmark}
                                    </text>
                                </svg>
                            )}
                        </motion.div>
                    </div>

                    {/* The thick rule that marks the edge */}
                    {SHOW_WORDMARK && (
                        <motion.div
                            aria-hidden="true"
                            className="absolute left-0 w-full origin-top"
                            style={{
                                top: `${RULE_Y}%`,
                                height: "clamp(4px, 0.37vw, 9px)",
                                background: ink,
                                scaleY: ruleScale,
                                opacity: ruleOpacity,
                            }}
                        />
                    )}
                </motion.div>

                {/* ── cookie bar ── */}
                {SHOW_COOKIE_BAR && <CookieBar narrow={narrow} bg={ink} fg={panel} />}

                {/* ── invert color ── */}
                <button
                    type="button"
                    onClick={() => setInverted((v) => !v)}
                    className="absolute z-30 bg-transparent p-0 text-white underline"
                    style={{
                        left: "0.6%",
                        bottom: "0.35%",
                        fontSize: "clamp(10px, 0.7vw, 14px)",
                        fontWeight: 500,
                        lineHeight: 1.2,
                        textDecorationThickness: "1px",
                        textUnderlineOffset: "2px",
                        mixBlendMode: "difference",
                        fontFamily: FONT,
                    }}
                >
                    {CONTACT.invertLabel}
                </button>

                {/* ── dot cursor ── */}
                <div
                    ref={dotRef}
                    aria-hidden="true"
                    className="pointer-events-none fixed left-0 top-0 z-50 h-2 w-2 rounded-full bg-white"
                    style={{ mixBlendMode: "difference", opacity: 0, transition: "opacity .2s ease" }}
                />
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/*  Desktop layout — positions measured from the reference             */
/*  (reveal times finish early so text is completely crisp & sharp)    */
/* ------------------------------------------------------------------ */
function DesktopContent({ t, mute }) {
    const TOP = 50.4; // % — top of the contact block
    const at = (vw) => `calc(${TOP}% + ${vw}vw)`;
    const e = CONTACT.enquire;

    return (
        <>
            {/* Let's Talk */}
            <Reveal
                t={t}
                start={0.6}
                dur={0.6}
                as="a"
                href={CONTACT.headingHref}
                className="absolute whitespace-nowrap"
                style={{
                    left: "0.65%",
                    top: `${TOP}%`,
                    fontSize: "3.5vw",
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    fontWeight: 400,
                    textDecoration: "underline",
                    textDecorationThickness: "0.045em",
                    textUnderlineOffset: "0.09em",
                    pointerEvents: "auto",
                }}
            >
                {CONTACT.heading}
            </Reveal>

            {/* Contact */}
            <Reveal t={t} start={0.7} dur={0.45} className={labelCls} style={{ left: "37.2%", top: `${TOP}%`, ...labelStyle(mute) }}>
                {CONTACT.enquireLabel}
            </Reveal>
            {e.map((item, i) => {
                const emailTop = [1.88, 4.82, 7.8][i];
                const subTop = [3.1, 6.1, 9.03][i];
                return (
                    <div key={item.email}>
                        <Reveal
                            t={t}
                            start={0.75 + i * 0.06}
                            dur={0.45}
                            as="a"
                            href={item.href || `mailto:${item.email}`}
                            target={item.href && item.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className="absolute whitespace-nowrap"
                            style={{ left: "37.2%", top: at(emailTop), ...mainStyle, pointerEvents: "auto" }}
                        >
                            {item.email}
                        </Reveal>
                        <Reveal
                            t={t}
                            start={0.8 + i * 0.06}
                            dur={0.45}
                            className="absolute whitespace-nowrap"
                            style={{ left: "37.2%", top: at(subTop), ...subStyle(mute) }}
                        >
                            {item.label}
                        </Reveal>
                    </div>
                );
            })}

            {/* Address / Location */}
            <Reveal t={t} start={0.72} dur={0.45} className={labelCls} style={{ left: "62.4%", top: `${TOP}%`, ...labelStyle(mute) }}>
                {CONTACT.addressLabel}
            </Reveal>
            <Reveal
                t={t}
                start={0.78}
                dur={0.45}
                className="absolute"
                style={{ left: "62.4%", top: at(1.93), width: "20vw", ...mainStyle }}
            >
                {CONTACT.address}
            </Reveal>

            {/* Digital / Core Expertise */}
            <Reveal t={t} start={0.74} dur={0.45} className={labelCls} style={{ left: "87.45%", top: `${TOP}%`, ...labelStyle(mute) }}>
                {CONTACT.digitalLabel}
            </Reveal>
            <Reveal
                t={t}
                start={0.8}
                dur={0.45}
                className="absolute"
                style={{ left: "87.45%", top: at(1.93), width: "11.5vw", ...mainStyle }}
            >
                <div>{CONTACT.digitalText}</div>
                <a
                    href={CONTACT.digitalLink.href}
                    target={CONTACT.digitalLink.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="pointer-events-auto underline underline-offset-2"
                >
                    {CONTACT.digitalLink.label}
                </a>{" "}
                <span style={{ fontSize: "0.8em" }}>+</span>
            </Reveal>

        </>
    );
}

/* ------------------------------------------------------------------ */
/*  Narrow layout — same elements, stacked                             */
/* ------------------------------------------------------------------ */
function NarrowContent({ t, mute }) {
    return (
        <>
            <Reveal
                t={t}
                start={0.6}
                dur={0.6}
                as="a"
                href={CONTACT.headingHref}
                className="absolute whitespace-nowrap"
                style={{
                    left: "4%",
                    top: "51.5%",
                    fontSize: "13vw",
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    textDecoration: "underline",
                    textDecorationThickness: "0.045em",
                    textUnderlineOffset: "0.09em",
                    pointerEvents: "auto",
                }}
            >
                {CONTACT.heading}
            </Reveal>

            <Reveal t={t} start={0.75} dur={0.5} className="absolute" style={{ left: "4%", top: "calc(51.5% + 17vw)", width: "92%", fontSize: 13, lineHeight: 1.4 }}>
                <div style={{ fontSize: 10, color: mute, marginBottom: 6 }}>{CONTACT.enquireLabel}</div>
                {CONTACT.enquire.map((item) => (
                    <div key={item.email} style={{ marginBottom: 10 }}>
                        <a
                            href={item.href || `mailto:${item.email}`}
                            target={item.href && item.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className="pointer-events-auto"
                        >
                            {item.email}
                        </a>
                        <div style={{ fontSize: 9, color: mute }}>{item.label}</div>
                    </div>
                ))}
            </Reveal>

        </>
    );
}

export default Contact;