"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { brand } from "@/lib/site";

/** Short branded intro: logo rises, counter runs, curtain lifts. */
export default function Preloader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    const start = performance.now();
    const dur = 1500;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / dur);
      setN(Math.round((1 - Math.pow(1 - k, 3)) * 100));
      if (k < 1) raf = requestAnimationFrame(step);
      else
        setTimeout(() => {
          setDone(true);
          document.documentElement.style.overflow = "";
          window.__lenis?.start();
        }, 250);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-paper"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="relative">
            <motion.div
              className="absolute inset-0 -z-10 rounded-full bg-gold/50 blur-3xl"
              animate={{ scale: [0.6, 1.3, 1], opacity: [0, 1, 0.6] }}
              transition={{ duration: 1.4 }}
            />
            <motion.img
              src={brand("symbol")}
              alt="Artist Now"
              className="h-20 w-auto"
              initial={{ y: 30, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.2, 0.75, 0.2, 1] }}
            />
          </div>
          <div className="mt-8 h-px w-40 overflow-hidden bg-ink/10">
            <div className="h-full bg-ink" style={{ width: `${n}%` }} />
          </div>
          <div className="mt-3 font-mono text-xs tracking-[0.3em] text-ink/50">{String(n).padStart(3, "0")}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
