"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

/** Splits text into words that rise out of a mask when scrolled into view. */
export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
  as = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const Tag = motion[as];
  const words = text.split(" ");
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word: Variants = {
    hidden: { y: "110%", rotate: 4, opacity: 0 },
    show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.9, ease: [0.2, 0.75, 0.2, 1] } },
  };
  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} className="-mt-[0.1em] inline-block overflow-hidden pt-[0.1em] pb-[0.12em] align-bottom" aria-hidden>
          <motion.span className="inline-block will-change-transform" variants={word}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Fades + lifts children in when scrolled into view. */
export function FadeUp({
  children,
  delay = 0,
  className = "",
  y = 40,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.75, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <FadeUp y={16}>
      <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink/80">
        <Bolt className="h-3 w-3 text-gold" />
        {children}
      </span>
    </FadeUp>
  );
}

export function Bolt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13.5 2 4 14h6.5L9.5 22 20 9.5h-6.8L13.5 2Z" />
    </svg>
  );
}
