"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { INTRO } from "@/lib/motion";
import { brand } from "@/lib/site";

const links = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#trust", label: "Verified" },
  { href: "#pros", label: "For professionals" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), INTRO * 1000);
    return () => clearTimeout(t);
  }, []);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 30);
  });

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
        initial={{ y: -110 }}
        animate={{ y: ready ? 0 : -110 }}
        transition={{ duration: 0.7, ease: [0.2, 0.75, 0.2, 1] }}
      >
        <nav
          className={`flex w-full max-w-6xl items-center justify-between rounded-full px-3 py-2 pl-5 transition-all duration-500 ${
            scrolled ? "glass-strong shadow-2xl shadow-ink/15" : "border border-transparent"
          }`}
        >
          <a href="#top" className="flex items-center" aria-label="Artist Now home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brand("logo-horizontal")} alt="Artist Now" className="h-8 w-auto min-[375px]:h-9" />
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative rounded-full px-4 py-2 text-sm text-ink/70 transition-colors hover:text-ink"
                >
                  <span className="absolute inset-0 scale-75 rounded-full bg-ink/10 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="shimmer whitespace-nowrap rounded-full bg-ink px-3 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-[1.04] sm:px-5 sm:text-sm"
            >
              <span className="shimmer-bar" />
              Join<span className="hidden min-[360px]:inline"> waitlist</span>
            </a>
            <button
              className="glass flex h-10 w-10 items-center justify-center rounded-full md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <div className="relative h-3 w-4">
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="glass-strong fixed inset-0 z-40 flex flex-col justify-center gap-2 px-8 md:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {[...links, { href: "#cta", label: "Join waitlist" }].map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-4xl font-semibold tracking-tight"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.07 }}
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
