"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { Eyebrow, SplitText, FadeUp } from "../fx/Reveal";
import { ServiceIcon } from "@/lib/icons";
import { Check, Plus } from "lucide-react";

const layers = [
  { id: "outfit", label: "Outfit", who: "Costume stylist", icon: "costume", photo: "/photos/festive-makeup.webp" },
  { id: "makeup", label: "Makeup", who: "Makeup artist", icon: "makeup", photo: "/photos/bridal-makeup.webp" },
  { id: "hair", label: "Hair", who: "Hairstylist", icon: "hair", photo: "/photos/bridal-hair.webp" },
  { id: "photo", label: "Photos", who: "Photographer", icon: "photography", photo: "/photos/wedding-photography.webp" },
];

/** Build the complete look layer by layer — the image comes to life as the team grows. */
export default function Look() {
  const [on, setOn] = useState<string[]>([]);
  const n = on.length;
  const toggle = (id: string) => setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const complete = n === layers.length;
  const C = 2 * Math.PI * 46;

  return (
    <section className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <div className="text-center">
        <Eyebrow>The complete look</Eyebrow>
        <SplitText as="h2" text="Build your look. Tap to add the team." className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl" />
      </div>

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
        <div className="order-2 grid grid-cols-2 gap-3 lg:order-1 lg:grid-cols-1">
          {layers.slice(0, 2).map((l) => (
            <LayerBtn key={l.id} l={l} active={on.includes(l.id)} onClick={() => toggle(l.id)} />
          ))}
        </div>

        <FadeUp className="order-1 mx-auto lg:order-2">
          <div className="relative w-[min(80vw,360px)]">
            {/* progress ring */}
            <svg viewBox="0 0 100 100" className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="0.6" />
              <motion.circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="#f4c25b"
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeDasharray={C}
                animate={{ strokeDashoffset: C - (C * n) / layers.length }}
                transition={{ type: "spring", stiffness: 80, damping: 18 }}
              />
            </svg>
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white p-0 shadow-[0_30px_80px_-30px_rgba(6,6,8,.45)]"
              animate={{ padding: complete ? 10 : 0, rotate: complete ? -2 : 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    filter: `grayscale(${1 - n / 4}) blur(${(4 - n) * 2.5}px) brightness(${0.55 + n * 0.12})`,
                    scale: 1.15 - n * 0.035,
                  }}
                  transition={{ duration: 0.8 }}
                >
                  <Image src="/photos/festive-makeup.webp" alt="A complete festive look" fill sizes="360px" className="object-cover" />
                </motion.div>
                <AnimatePresence>
                  {n === 0 && (
                    <motion.div
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center text-center font-serif text-3xl italic text-ink/80"
                    >
                      your idea…
                    </motion.div>
                  )}
                </AnimatePresence>
                <AnimatePresence>
                  {complete && (
                    <motion.div key="flash" className="absolute inset-0 bg-white" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.7 }} />
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* team avatars */}
            <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2">
              <AnimatePresence>
                {layers
                  .filter((l) => on.includes(l.id))
                  .map((l) => (
                    <motion.span
                      key={l.id}
                      layout
                      initial={{ scale: 0, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0 }}
                      className="relative -ml-3 h-12 w-12 overflow-hidden rounded-full border-2 border-ink first:ml-0"
                    >
                      <Image src={l.photo} alt={l.who} fill sizes="48px" className="object-cover" />
                    </motion.span>
                  ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="mt-12 text-center text-sm text-ink/50">
            {complete ? <span className="font-medium text-gold-deep">Look complete · 4 pros, one app</span> : `${n}/4 added`}
          </div>
        </FadeUp>

        <div className="order-3 grid grid-cols-2 gap-3 lg:grid-cols-1">
          {layers.slice(2).map((l) => (
            <LayerBtn key={l.id} l={l} active={on.includes(l.id)} onClick={() => toggle(l.id)} />
          ))}
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-ink/30">Discover each pro in one place. Combined bookings are planned for later.</p>
    </section>
  );
}

function LayerBtn({ l, active, onClick }: { l: (typeof layers)[number]; active: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className={`spotlight glass flex items-center gap-3 rounded-2xl p-3 text-left transition-colors duration-300 md:p-4 ${
        active ? "!border-ink/20 !bg-white" : ""
      }`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all ${active ? "bg-ink text-white" : "bg-ink/5 text-ink/70"}`}>
        <ServiceIcon id={l.icon} className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{l.label}</span>
        <span className="block truncate text-xs text-ink/50">{l.who}</span>
      </span>
      <span className={`hidden h-6 w-6 items-center justify-center rounded-full border text-xs transition-all sm:flex ${active ? "border-ink bg-ink text-white" : "border-ink/20"}`}>
        {active ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
      </span>
    </motion.button>
  );
}
