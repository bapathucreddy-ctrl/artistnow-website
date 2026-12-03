"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Magnetic from "../fx/Magnetic";
import { Bolt } from "../fx/Reveal";
import { services, type Service } from "@/lib/data";
import MobileReel from "./MobileReel";
import { ServiceIcon } from "@/lib/icons";
import ServiceCylinder from "./ServiceCylinder";
import { INTRO, EASE } from "@/lib/motion";

const prompts = ["bridal makeup", "a wedding photographer", "party hair", "a reel editor", "a costume stylist"];


function Typewriter() {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  useEffect(() => {
    const word = prompts[i % prompts.length];
    let k = 0;
    let del = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (!del) {
        k++;
        setTxt(word.slice(0, k));
        if (k === word.length) {
          del = true;
          t = setTimeout(tick, 1400);
          return;
        }
      } else {
        k--;
        setTxt(word.slice(0, k));
        if (k === 0) {
          setI((n) => n + 1);
          return;
        }
      }
      t = setTimeout(tick, del ? 35 : 70);
    };
    t = setTimeout(tick, 300);
    return () => clearTimeout(t);
  }, [i]);
  return (
    <span className="text-ink/50">
      Try “<span className="text-ink">{txt}</span>
      <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-gold" />”
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yArt = useTransform(scrollYProgress, [0, 1], [0, -80]);


  const [active, setActive] = useState<string | null>(null);

  // Tapping a reel / cylinder card picks that service and jumps to How it works.
  const pick = (s: Service) => {
    window.dispatchEvent(new CustomEvent("an:pick", { detail: s.id }));
    document.getElementById("how")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
      style={{ scale, opacity }}
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
        {/* Copy */}
        <motion.div style={{ y: yText }} className="relative z-10 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: INTRO, duration: 0.8, ease: EASE }}
            className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-ink/80"
          >
            <Bolt className="h-3 w-3 text-gold-deep" />
            Verified creative professionals, near you
          </motion.div>

          <h1 className="text-[11vw] font-semibold leading-[0.92] tracking-[-0.045em] sm:text-7xl lg:text-[4.6rem]">
            {["Professionals"].map((w, i) => (
              <span key={w} className="-my-[0.1em] mr-[0.12em] inline-block overflow-hidden px-[0.05em] pt-[0.12em] pb-[0.14em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", rotate: 6 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: INTRO + 0.1 + i * 0.08, duration: 1, ease: EASE }}
                >
                  {w}
                </motion.span>{" "}
              </span>
            ))}
            <br />
            <span className="-mt-[0.1em] -mb-[0.22em] -ml-[0.05em] inline-block overflow-clip [overflow-clip-margin:0.5em] pt-[0.12em] pb-[0.32em] pl-[0.05em] align-bottom">
              <motion.span
                className="text-gold-grad inline-block py-[0.3em] -my-[0.3em] pr-[0.12em] font-serif text-[1.12em] font-normal italic tracking-[-0.02em]"
                initial={{ y: "110%", rotate: 6 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ delay: INTRO + 0.3, duration: 1, ease: EASE }}
              >
                right now.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="mt-6 max-w-md text-base text-ink/60 md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: INTRO + 0.5, duration: 0.8 }}
          >
            Find, compare and book photographers, makeup artists, stylists and editors — all in one place.
          </motion.p>

          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: INTRO + 0.55, duration: 0.8, ease: EASE }}
          >
            <a href="#cta" className="shimmer inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white">
              <span className="shimmer-bar" />
              Join waitlist <Bolt className="h-4 w-4 text-gold" />
            </a>
          </motion.div>

          {/* Phones and tablets: service reel above the search bar */}
          <motion.div
            className="mt-8 lg:hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: INTRO + 0.55, duration: 0.8, ease: EASE }}
          >
            <MobileReel onPick={pick} />
          </motion.div>

          {/* Search */}
          <motion.div
            className="glass-strong mt-8 rounded-3xl p-2 shadow-2xl shadow-ink/15"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: INTRO + 0.6, duration: 0.9, ease: EASE }}
          >
            <div className="flex items-center gap-3 rounded-2xl border border-ink/[.06] bg-white px-4 py-3.5">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ink/40" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <div className="min-w-0 flex-1 truncate text-sm md:text-base">
                {active ? (
                  <span>
                    {services.find((s) => s.id === active)?.name} <span className="text-ink/40">· near you</span>
                  </span>
                ) : (
                  <Typewriter />
                )}
              </div>
              <Magnetic strength={0.25}>
                <a
                  href="#how"
                  onClick={() => active && window.dispatchEvent(new CustomEvent("an:pick", { detail: active }))}
                  className="shimmer flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <span className="shimmer-bar" />
                  Find <Bolt className="h-3.5 w-3.5" />
                </a>
              </Magnetic>
            </div>
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-1 pt-2 pb-1">
              {services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActive((a) => (a === s.id ? null : s.id))}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-all duration-300 ${
                    active === s.id
                      ? "border-ink bg-ink text-white"
                      : "border-ink/10 text-ink/60 hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  <ServiceIcon id={s.id} className="h-3.5 w-3.5" /> {s.name}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Art: services cylinder; tapping a card jumps to How it works with that service picked */}
        <motion.div style={{ y: yArt }} className="relative mx-auto hidden w-full lg:block">
          <ServiceCylinder onPick={pick} />
        </motion.div>
      </div>

    </motion.section>
  );
}

