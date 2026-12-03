"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Eyebrow, SplitText, FadeUp } from "../fx/Reveal";
import TiltCard from "../fx/TiltCard";
import VerifiedTick from "../fx/VerifiedTick";
import { Fingerprint, Images, Info, Target } from "lucide-react";

const checks = [
  { t: "Identity", d: "Who they are", icon: Fingerprint },
  { t: "Portfolio", d: "Real, public work", icon: Images },
  { t: "Skills", d: "Work matches services", icon: Target },
];

/** Verification explained visually: a profile gets scanned, checks tick, badge stamps. */
export default function Trust() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section id="trust" className="relative mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div ref={ref} className="relative order-2 mx-auto w-full max-w-sm lg:order-1">
          <TiltCard max={8} className="overflow-hidden p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image src="/photos/portrait-photography.webp" alt="Sample photographer profile" fill sizes="400px" className="object-cover" />
              {/* scan line */}
              <motion.div
                className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[#1d9bf0]/35 to-transparent"
                initial={{ top: "-25%" }}
                animate={inView ? { top: ["-25%", "100%"] } : {}}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute inset-0 bg-[linear-gradient(transparent_95%,rgba(29,155,240,.25)_95%)] bg-[length:100%_14px]"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: [0, 0.8, 0] } : {}}
                transition={{ duration: 1.8 }}
              />
              {/* badge stamp */}
              <motion.div
                className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-[0_8px_30px_rgba(29,155,240,.45)]"
                initial={{ scale: 3, opacity: 0, rotate: -20 }}
                animate={inView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
                transition={{ delay: 2.6, type: "spring", stiffness: 300, damping: 14 }}
              >
                <VerifiedTick className="h-4 w-4" />
                Verified
              </motion.div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                <div className="flex items-center gap-1.5 font-semibold">Kavya P. <VerifiedTick className="h-4 w-4" /></div>
                <div className="text-xs text-white/75">Portrait photographer</div>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              {checks.map((c, i) => (
                <motion.div
                  key={c.t}
                  className="flex items-center gap-3 rounded-xl bg-ink/5 px-3 py-2.5"
                  initial={{ opacity: 0.3 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.6 }}
                >
                  <c.icon className="h-4 w-4 text-ink/60" strokeWidth={1.75} />
                  <span className="flex-1 text-sm">
                    {c.t} <span className="text-ink/40">· {c.d}</span>
                  </span>
                  <motion.span
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1d9bf0] text-white"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.8 + i * 0.6, type: "spring", stiffness: 400, damping: 14 }}
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={4}>
                      <motion.path d="m5 12 5 5 9-10" initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : {}} transition={{ delay: 0.95 + i * 0.6 }} />
                    </svg>
                  </motion.span>
                </motion.div>
              ))}
            </div>
          </TiltCard>
        </div>

        <div className="order-1 lg:order-2">
          <Eyebrow>Trust first</Eyebrow>
          <SplitText as="h2" text="Every blue tick is earned, never bought." className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl" />
          <FadeUp delay={0.2}>
            <p className="mt-5 max-w-md text-ink/55">
              Before the badge, we review identity and real portfolio work against the services offered.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="glass mt-8 flex max-w-md items-start gap-3 rounded-2xl p-4 text-sm text-ink/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={2} />
              <span>Verified shows a pro passed our review. Their portfolio shows if their style fits you.</span>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
