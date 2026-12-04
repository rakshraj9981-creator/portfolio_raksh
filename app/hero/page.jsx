"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  cubicBezier,
} from "framer-motion";
import heroBg from "@/public/hero-clean-hd.jpg";
import { Projects } from "../Projects/page";
import { Contact } from "../Contact/page";

/* ------------------------------------------------------------------ */
/*  Scroll timeline (0 → 1 across the pinned section)                  */
/*                                                                     */
/*   0.00 – 0.16  heading scrolls up and out of the screen             */
/*   0.04 – 0.58  boxed image expands to fullscreen (edges warped)     */
/*   0.28 – 0.58  edge warp relaxes to a flat rectangle                */
/*   0.50 – 0.92  image keeps zooming in past "cover"                  */
/*   0.70 – 0.85  side label fades in                                  */
/*   0.92 – 1.00  hold, then the section unpins                        */
/* ------------------------------------------------------------------ */
const SECTION_HEIGHT = "380vh";
const EXPAND_EASE = cubicBezier(0.65, 0, 0.35, 1);
const ZOOM_EASE = cubicBezier(0.45, 0, 0.2, 1);

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const LETTERS = ["R", "A", "K", "S", "H"];

function Heading() {
  const containerRef = useRef(null);
  const letterRefs = useRef([]);
  const turbRefs = useRef([]);
  const dispRefs = useRef([]);
  const blurRefs = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const letterEls = letterRefs.current.filter(Boolean);
    const turbEls = turbRefs.current.filter(Boolean);
    const dispEls = dispRefs.current.filter(Boolean);
    const blurEls = blurRefs.current.filter(Boolean);

    if (letterEls.length !== LETTERS.length) return;

    // Track filter target/current state for each letter
    const items = LETTERS.map((_, i) => ({
      scale: 0,
      freqX: 0.018,
      freqY: 0.045,
      blurX: 0,
      blurY: 0,
      wobblePhase: i * 1.6,
    }));

    let prevMouse = { x: 0, y: 0, time: performance.now() };
    let mouseVelocity = { vx: 0, vy: 0, speed: 0 };
    let animTime = 0;

    const applyLetterFilter = (i) => {
      const item = items[i];
      const disp = dispEls[i];
      const turb = turbEls[i];
      const blur = blurEls[i];
      if (!disp || !turb || !blur) return;

      disp.setAttribute("scale", item.scale.toFixed(2));
      turb.setAttribute(
        "baseFrequency",
        `${item.freqX.toFixed(4)} ${item.freqY.toFixed(4)}`
      );
      blur.setAttribute(
        "stdDeviation",
        `${item.blurX.toFixed(2)} ${item.blurY.toFixed(2)}`
      );
    };

    // Continuous organic liquid wobble & flowing ripples while distorted
    const tickHandler = (_timeSec, deltaTime) => {
      animTime += (deltaTime || 16) * 0.002;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.scale > 0.4) {
          const factor = item.scale / 50;
          const waveX = Math.sin(animTime * 3.2 + item.wobblePhase) * 0.0035 * factor;
          const waveY = Math.cos(animTime * 2.4 + item.wobblePhase * 1.3) * 0.007 * factor;
          const turb = turbEls[i];
          if (turb) {
            turb.setAttribute(
              "baseFrequency",
              `${(item.freqX + waveX).toFixed(4)} ${(item.freqY + waveY).toFixed(4)}`
            );
          }
        }
      }
    };

    gsap.ticker.add(tickHandler);

    const handlePointerMove = (clientX, clientY) => {
      const now = performance.now();
      const dt = Math.max(8, now - prevMouse.time);
      const dx = clientX - prevMouse.x;
      const dy = clientY - prevMouse.y;
      const dist = Math.hypot(dx, dy);

      const currentSpeed = Math.min((dist / dt) * 12, 28);
      mouseVelocity.speed += (currentSpeed - mouseVelocity.speed) * 0.35;
      mouseVelocity.vx += (dx - mouseVelocity.vx) * 0.35;
      mouseVelocity.vy += (dy - mouseVelocity.vy) * 0.35;
      prevMouse = { x: clientX, y: clientY, time: now };

      const RADIUS = 280;
      const BASE_MAX_SCALE = 48;
      const MAX_SCALE = BASE_MAX_SCALE + mouseVelocity.speed * 0.65;

      for (let i = 0; i < letterEls.length; i++) {
        const el = letterEls[i];
        const rect = el.getBoundingClientRect();
        const lx = rect.left + rect.width / 2;
        const ly = rect.top + rect.height / 2;

        const d = Math.hypot(clientX - lx, clientY - ly);
        const normDist = Math.max(0, 1 - d / RADIUS);
        // Exponential organic liquid falloff
        const intensity = Math.pow(normDist, 1.4);

        if (intensity > 0.001) {
          const targetScale = intensity * MAX_SCALE;
          // Subtle directional smear/blur aligned with velocity
          const targetBlurX =
            intensity * (0.35 + Math.min(Math.abs(mouseVelocity.vx) * 0.04, 0.7));
          const targetBlurY =
            intensity * (0.18 + Math.min(Math.abs(mouseVelocity.vy) * 0.04, 0.45));
          // Liquid turbulence shift
          const targetFreqX = 0.016 + intensity * 0.012;
          const targetFreqY = 0.042 + intensity * 0.024;

          gsap.to(items[i], {
            scale: targetScale,
            freqX: targetFreqX,
            freqY: targetFreqY,
            blurX: targetBlurX,
            blurY: targetBlurY,
            duration: 0.22,
            ease: "power2.out",
            overwrite: "auto",
            onUpdate: () => applyLetterFilter(i), 
          });
        } else {
          if (items[i].scale > 0.1) {
            gsap.to(items[i], {
              scale: 0,
              freqX: 0.018,
              freqY: 0.045,
              blurX: 0,
              blurY: 0,
              duration: 0.45,
              ease: "power2.out",
              overwrite: "auto",
              onUpdate: () => applyLetterFilter(i),
            });
          }
        }
      }
    };

    const onMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);

    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onPointerLeave = () => {
      for (let i = 0; i < items.length; i++) {
        gsap.to(items[i], {
          scale: 0,
          freqX: 0.018,
          freqY: 0.045,
          blurX: 0,
          blurY: 0,
          duration: 0.75,
          ease: "power3.out",
          overwrite: "auto",
          onUpdate: () => applyLetterFilter(i),
        });
      }
    };

    container.addEventListener("mousemove", onMouseMove, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: true });
    container.addEventListener("mouseleave", onPointerLeave);
    container.addEventListener("touchend", onPointerLeave);

    return () => {
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("mouseleave", onPointerLeave);
      container.removeEventListener("touchend", onPointerLeave);
      gsap.ticker.remove(tickHandler);
      items.forEach((item) => gsap.killTweensOf(item));
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-auto relative flex w-full max-w-6xl cursor-default flex-col items-center px-4 sm:px-8"
    >
      {/* Hidden SVG Filter Definitions */}
      <svg
        className="pointer-events-none absolute h-0 w-0 opacity-0"
        aria-hidden="true"
      >
        <defs>
          {LETTERS.map((_, i) => (
            <filter
              key={i}
              id={`liquid-filter-${i}`}
              x="-70%"
              y="-70%"
              width="240%"
              height="240%"
              filterUnits="objectBoundingBox"
            >
              <feTurbulence
                ref={(el) => (turbRefs.current[i] = el)}
                type="fractalNoise"
                baseFrequency="0.018 0.045"
                numOctaves="3"
                seed={i * 11 + 3}
                result="noise"
              />
              <feDisplacementMap
                ref={(el) => (dispRefs.current[i] = el)}
                in="SourceGraphic"
                in2="noise"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
                result="displaced"
              />
              <feGaussianBlur
                ref={(el) => (blurRefs.current[i] = el)}
                in="displaced"
                stdDeviation="0 0"
                result="blurred"
              />
            </filter>
          ))}
        </defs>
      </svg>

      {/* Subtle ambient backlight glow spanning wide across the header */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />

      {/* Primary monolithic "RAKSH" typography with interactive liquid text distortion */}
      <h1 className="relative flex w-full select-none flex-nowrap items-center justify-center whitespace-nowrap gap-6 text-6xl font-black uppercase tracking-tight leading-none sm:gap-10 sm:text-8xl md:gap-16 md:text-9xl lg:gap-24 xl:gap-32">
        {LETTERS.map((letter, i) => (
          <span
            key={i}
            ref={(el) => (letterRefs.current[i] = el)}
            style={{ filter: `url(#liquid-filter-${i})` }}
            className="relative inline-block select-none text-white drop-shadow-[0_12px_28px_rgba(0,0,0,0.95)] will-change-[filter,transform]"
          >
            {letter}
          </span>
        ))}
      </h1>

      {/* Minimalist sub-heading accent spanning across left and right */}
      <div className="mt-6 flex w-full max-w-5xl items-center justify-center gap-4 sm:mt-8 sm:gap-8">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/40 to-white/10" />
        <span className="pl-[1em] text-[10px] font-medium uppercase tracking-[1em] text-zinc-400 sm:text-xs sm:tracking-[1.2em]">
          ASCENSION
        </span>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-white/40 to-white/10" />
      </div>
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const spring = useSpring(scrollYProgress, {
    stiffness: 250,
    damping: 30,
    mass: 0.1,
    restDelta: 0.0001,
  });

  const p = reduceMotion ? scrollYProgress : spring;

  /* ---- boxed image: starts small at the bottom-centre ---- */
  const startW = narrow ? "68vw" : "36vw";
  const startH = narrow ? "34vh" : "38vh"; // includes the tuck below the fold

  const boxW = useTransform(p, [0.04, 0.58], [startW, "100%"], {
    ease: EXPAND_EASE,
  });
  const boxH = useTransform(p, [0.04, 0.58], [startH, "104vh"], {
    ease: EXPAND_EASE,
  });
  const borderRadius = useTransform(p, [0.25, 0.58], [24, 0]);

  // image zooms past "cover" once the box has filled the screen
  const zoom = useTransform(p, [0.55, 0.92], [1, 1.85], { ease: ZOOM_EASE });

  // small "R" mark that rides on top of the box, then leaves
  const markOpacity = useTransform(p, [0.1, 0.3], [1, 0]);

  // heading scrolls away with the page and fades smoothly
  const headY = useTransform(p, [0, 0.18], ["0vh", "-50vh"]);
  const headOpacity = useTransform(p, [0, 0.14], [1, 0]);

  // left label appears once the image is fullscreen
  const labelOpacity = useTransform(p, [0.7, 0.85], [0, 1]);

  return (
    <section
      ref={sectionRef}
      style={{ height: SECTION_HEIGHT }}
      className="relative w-full bg-black text-white"
    >
      <div className="sticky top-0 h-screen w-full select-none overflow-hidden bg-black">
        {/* Heading — scrolls up and out, positioned a bit down with balanced vertical spacing */}
        <div className="pointer-events-none absolute inset-x-0 top-[12vh] z-20 flex justify-center px-4 text-center sm:top-[15vh] md:top-[18vh]">
          <motion.div
            style={{ y: headY, opacity: headOpacity }}
            className="flex w-full justify-center"
          >
            <Heading />
          </motion.div>
        </div>

        {/* Boxed image: centered with left-1/2 -translate-x-1/2, expands smoothly */}
        <motion.div
          style={{ width: boxW, height: boxH }}
          className="absolute left-1/2 -bottom-[2vh] z-10 -translate-x-1/2"
        >
          {/* "R" mark above the box */}
          <motion.span
            style={{ opacity: markOpacity }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 text-center text-xl font-black tracking-tight text-white"
          >
            R
          </motion.span>

          {/* Symmetrical, perfectly smooth frame that opens to edge-to-edge */}
          <motion.div
            style={{ borderRadius }}
            className="absolute inset-0 overflow-hidden bg-black"
          >
            <motion.div
              style={{ scale: zoom, transformOrigin: "50% 50%" }}
              className="absolute inset-0 will-change-transform"
            >
              {/* Hero background image */}
              <Image
                src={heroBg}
                alt="Raksh background"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Left label — same position as the original */}
        <motion.div
          style={{ opacity: labelOpacity }}
          className="absolute left-4 top-[48%] z-20 flex -translate-y-1/2 cursor-pointer items-center font-sans text-xs text-zinc-400 transition-colors hover:text-white sm:left-6 md:left-8"
        >
          <span>R</span>
        </motion.div>
      </div>
    </section>
  );
}

export default function HeroPage() {
  return (
    <main className="relative w-full min-h-screen bg-black text-white overflow-x-clip">
      <Hero />
      <Projects />
      <Contact />
    </main>
  );
}