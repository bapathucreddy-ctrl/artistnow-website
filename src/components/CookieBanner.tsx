"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_KEY as KEY, loadAnalytics } from "@/lib/analytics";

/** Cookie notice shown until the visitor makes a choice; the choice is remembered in this browser. */
export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      // Storage blocked (private mode etc.): show the notice anyway.
    }
    if (saved === "all") loadAnalytics();
    if (saved) return;
    const t = setTimeout(() => setShow(true), 2500);
    return () => clearTimeout(t);
  }, []);

  const choose = (value: "all" | "essential") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      // Ignore: the notice just shows again next visit.
    }
    if (value === "all") loadAnalytics();
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-label="Cookie notice"
          className="dark-scope fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-lg rounded-2xl bg-ink p-4 text-sm text-white shadow-2xl md:bottom-5"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
        >
          <p className="text-white/80">
            We use essential cookies to keep Artist Now working. We&apos;ll only use analytics cookies if you accept.{" "}
            <Link href="/cookies" className="underline">
              Cookie policy
            </Link>
          </p>
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => choose("essential")}
              className="rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white"
            >
              Essential only
            </button>
            <button
              type="button"
              onClick={() => choose("all")}
              className="rounded-full bg-gold px-4 py-2 text-xs font-semibold text-black"
            >
              Accept all
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
