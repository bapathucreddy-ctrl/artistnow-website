"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Eyebrow, SplitText, Bolt } from "../fx/Reveal";
import { artists } from "@/lib/data";
import { CalendarDays, Zap } from "lucide-react";

const pins = [
  { a: 0, x: 22, y: 30 },
  { a: 2, x: 70, y: 24 },
  { a: 4, x: 78, y: 64 },
  { a: 3, x: 30, y: 72 },
  { a: 6, x: 52, y: 12 },
  { a: 9, x: 14, y: 54 },
];

/** "Artist Now" — quick booking with a radar that finds nearby artists. */
export default function Now() {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"today" | "later">("today");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const draw = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);
  const boltOpacity = useTransform(scrollYProgress, [0.85, 1], [0.35, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden py-24 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <div className="relative">
          <svg viewBox="0 0 120 200" className="pointer-events-none absolute -left-10 -top-24 h-[420px] w-auto opacity-60 md:-left-24" aria-hidden>
            <motion.path
              d="M75 4 18 112h40L44 196l62-120H64L75 4Z"
              fill="none"
              stroke="url(#g)"
              strokeWidth={2}
              strokeLinejoin="round"
              style={{ pathLength: draw, opacity: boltOpacity }}
            />
            <defs>
              <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#ffdf8e" />
                <stop offset="1" stopColor="#ff8a3d" />
              </linearGradient>
            </defs>
          </svg>
          <div className="relative">
            <Eyebrow>Quick booking</Eyebrow>
            <SplitText as="h2" text="Need someone today?" className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl" />
            <p className="mt-4 max-w-md text-ink/55">Last-minute or months ahead — see who&apos;s free, then book.</p>

            <div className="glass relative mt-8 inline-grid grid-cols-2 rounded-full p-1">
              <motion.span
                className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink"
                animate={{ x: mode === "today" ? 0 : "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
              />
              {(["today", "later"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`relative z-10 flex items-center gap-2 px-6 py-2.5 text-sm font-medium transition-colors ${mode === m ? "text-white" : "text-ink/70"}`}
                >
                  {m === "today" ? <Zap className="h-4 w-4" /> : <CalendarDays className="h-4 w-4" />}
                  {m === "today" ? "Today" : "Plan ahead"}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-6 flex gap-3"
              >
                {(mode === "today" ? ["Available now", "Nearby first", "Fast confirm"] : ["Pick any date", "Share the plan", "Lock it in"]).map((t) => (
                  <span key={t} className="glass rounded-2xl px-4 py-3 text-sm">
                    {t}
                  </span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Radar */}
        <div className="relative mx-auto aspect-square w-full max-w-[460px]">
          <div className="glass absolute inset-0 overflow-hidden rounded-full">
            {[0.25, 0.5, 0.75].map((r) => (
              <div key={r} className="absolute rounded-full border border-ink/10" style={{ inset: `${r * 50}%` }} />
            ))}
            <div className="absolute inset-0 rounded-full border border-ink/10" />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, transparent 0deg, rgba(244,194,91,.35) 50deg, transparent 52deg)",
                animation: `spin ${mode === "today" ? 3 : 6}s linear infinite`,
              }}
            />
            <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-gold shadow-[0_10px_40px_rgba(6,6,8,.35)]">
              <Bolt className="h-6 w-6" />
            </div>
          </div>
          {pins.map((p, i) => {
            const a = artists[p.a];
            const show = mode === "today" ? i < 4 : true;
            return (
              <motion.div
                key={a.name}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                initial={false}
                animate={{ scale: show ? 1 : 0, opacity: show ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: show ? i * 0.12 : 0 }}
                data-hover
              >
                <span className="absolute inset-0 rounded-full bg-gold/60" style={{ animation: `ping-soft 2s ease-out ${i * 0.3}s infinite` }} />
                <span className="relative block h-12 w-12 overflow-hidden rounded-full border-2 border-white/80 transition-transform duration-300 group-hover:scale-125">
                  <Image src={a.photo} alt={a.name} fill sizes="48px" className="object-cover" />
                </span>
                <span className="glass-strong pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-xl px-3 py-1.5 text-[11px] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {a.role} · {a.distance}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
