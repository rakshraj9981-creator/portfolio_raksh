"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Loader } from "./components/Loader";
import { Hero } from "./hero/page";
import { Projects } from "./Projects/page";
import { Contact } from "./Contact/page";
import { AkaruSection } from "./components/AkaruSection";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Prevent background scrolling while loading screen is active
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <main className="relative w-full min-h-screen bg-black text-white overflow-x-clip">
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      <Hero />
      <Projects />
      <Contact />
      <AkaruSection />
    </main>
  );
}
