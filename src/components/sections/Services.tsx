"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import TiltCard from "../fx/TiltCard";
import { Eyebrow, SplitText, FadeUp, Bolt } from "../fx/Reveal";
import { services, type Service } from "@/lib/data";
import { ServiceIcon } from "@/lib/icons";
import { ArrowUpRight, X } from "lucide-react";

const spans: Record<string, string> = {
  photography: "col-span-2 row-span-2",
  makeup: "row-span-2",
  hair: "",
  costume: "",
  video: "col-span-2",
  content: "col-span-2",
};

export default function Services() {
  const [open, setOpen] = useState<Service | null>(null);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  return (
    <section id="services" className="relative mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Eyebrow>Six services, one place</Eyebrow>
          <SplitText
            as="h2"
            text="Whatever the occasion, we have the artist."
            className="mt-5 max-w-xl text-4xl font-semibold tracking-tight md:text-6xl"
          />
        </div>
        <FadeUp delay={0.2}>
          <p className="max-w-xs text-sm text-ink/50">Tap a card to peek at the work.</p>
        </FadeUp>
      </div>

      <div className="grid auto-rows-[11.875rem] grid-cols-2 gap-3 md:gap-4 lg:auto-rows-[15.625rem] lg:grid-cols-4">
        {services.map((s, i) => (
          <FadeUp key={s.id} delay={i * 0.07} className={spans[s.id]}>
            <TiltCard
              max={6}
              cursor="View"
              onClick={() => setOpen(s)}
              className="group h-full overflow-hidden p-0"
            >
              <motion.div layoutId={`img-${s.id}`} className="absolute inset-0">
                <Image
                  src={s.cover}
                  alt={s.name}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div
                className="absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `radial-gradient(circle at 30% 100%, ${s.accent}, transparent 70%)` }}
              />
              <button className="absolute inset-0 z-10" aria-label={`Open ${s.name}`} />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] p-4 text-white md:p-5 [transform:translateZ(40px)]">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md">
                    <ServiceIcon id={s.id} className="h-4 w-4" />
                  </span>
                  {s.remote && (
                    <span className="glass rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider text-ink/80">Remote ok</span>
                  )}
                </div>
                <h3 className="mt-2 text-lg font-semibold md:text-2xl">{s.name}</h3>
                <p className="text-xs text-white/75 md:text-sm">{s.short}</p>
                <div className="mt-3 hidden flex-wrap gap-1.5 md:flex">
                  {s.needs.map((n, k) => (
                    <span
                      key={n}
                      className="glass translate-y-3 rounded-full px-2.5 py-1 text-[11px] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                      style={{ transitionDelay: `${k * 60}ms` }}
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pointer-events-none absolute right-4 top-4 z-[3] flex h-10 w-10 -rotate-45 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-lg transition-all duration-500 group-hover:rotate-0 group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </TiltCard>
          </FadeUp>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/40 p-0 backdrop-blur-md md:items-center md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            data-lenis-prevent
          >
            <motion.div
              role="dialog"
              aria-modal
              aria-label={open.name}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] md:rounded-[2rem]"
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
            >
              <div className="grid md:grid-cols-[1.1fr_1fr]">
                <motion.div layoutId={`img-${open.id}`} className="relative aspect-[4/3] md:aspect-auto md:min-h-[28.75rem]">
                  <Image src={open.cover} alt={open.name} fill sizes="50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/40" />
                </motion.div>
                <div className="p-6 md:p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
                    <ServiceIcon id={open.id} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-2 text-3xl font-semibold tracking-tight">{open.name}</h3>
                  <p className="mt-1 text-ink/60">{open.short}</p>

                  <div className="mt-6 text-[11px] uppercase tracking-[0.2em] text-ink/40">Book it for</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {open.needs.map((n, i) => (
                      <motion.span
                        key={n}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.05 }}
                        className="rounded-full border border-ink/15 px-3 py-1.5 text-sm"
                      >
                        {n}
                      </motion.span>
                    ))}
                  </div>

                  <div className="mt-6 text-[11px] uppercase tracking-[0.2em] text-ink/40">Sample work</div>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {open.gallery.map((g, i) => (
                      <motion.div
                        key={g}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.07 }}
                        className="group relative aspect-square overflow-hidden rounded-xl"
                      >
                        <Image src={g} alt="" fill sizes="120px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      </motion.div>
                    ))}
                  </div>

                  <a
                    href="#how"
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent("an:pick", { detail: open.id }));
                      setOpen(null);
                    }}
                    className="shimmer mt-7 flex items-center justify-center gap-2 rounded-2xl bg-gold py-3.5 font-semibold text-black"
                  >
                    <span className="shimmer-bar" />
                    Try booking {open.name.toLowerCase()} <Bolt className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <button
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="glass absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-lg"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
