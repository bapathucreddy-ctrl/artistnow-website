"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";
import { Bolt } from "../fx/Reveal";
import BannerCast from "./BannerCast";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Infinite ribbon whose speed and direction react to scroll velocity. */
function Row({ items, base, outline = false }: { items: string[]; base: number; outline?: boolean }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1500, 0, 1500], [-5, 0, 5], { clamp: false });
  const dir = useRef(1);
  const tx = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let move = dir.current * base * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    x.set(x.get() + move);
  });

  const list = [...items, ...items];
  return (
    <div className="-my-3 flex overflow-hidden whitespace-nowrap py-3">
      <motion.div className="flex shrink-0 items-center gap-8 pr-8" style={{ x: tx }}>
        {list.map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            <span
              className={`text-3xl font-semibold tracking-tight md:text-5xl ${
                outline ? "text-transparent [-webkit-text-stroke:1px_color-mix(in_oklab,var(--color-ink)_28%,transparent)]" : "text-ink"
              }`}
            >
              {t}
            </span>
            <Bolt className={`h-5 w-5 md:h-7 md:w-7 ${outline ? "text-ink/25" : "text-gold"}`} />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Services" className="relative -rotate-2 pb-8 pt-32 md:pb-10 md:pt-44">
      <div className="relative -mx-6 space-y-3 border-y border-ink/10 bg-white/60 py-6 backdrop-blur-sm">
        <Row items={["Photography", "Makeup", "Hairstyling", "Costume styling", "Video editing", "Content creation"]} base={-2.2} />
        <Row items={["Weddings", "Parties", "Festivals", "Shoots", "Reels", "Brands", "Halloween"]} base={2} outline />
        <BannerCast />
      </div>
    </section>
  );
}
