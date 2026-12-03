"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Eyebrow, SplitText } from "../fx/Reveal";

const AMOUNT = "₹2,239";
const SIZES = "(min-width: 768px) 19rem, 17rem";

// Checkout colours, kept inline so the demo screen never depends on generated utility classes.
const CF = { bg: "#f5f6fa", text: "#1b1f3b", brand: "#5b3df5", green: "#118a4a" };

/**
 * Screenshots are 738×1600. Tap points are percentages of that frame, measured from the real buttons.
 * On the profile screens the header (top 190px) and the "Book this session" bar (from 1178px) stay fixed;
 * only the part between them scrolls.
 */
const WIN_TOP = (190 / 1600) * 100;
const WIN_H = ((1178 - 190) / 1600) * 100;

type Step =
  | { kind: "img"; t: string; d: string; img: string; tap?: { x: number; y: number }; scrollTo?: string }
  | { kind: "pay" | "paid" | "booked"; t: string; d: string };

const steps: Step[] = [
  { kind: "img", t: "Find a service", d: "Open Discover", img: "/app/home-v2.png", tap: { x: 30, y: 88.4 } },
  { kind: "img", t: "See who's nearby", d: "Tap View & book", img: "/app/nearby-v2.png", tap: { x: 74.7, y: 76.4 } },
  { kind: "img", t: "Check their work", d: "Scroll the portfolio", img: "/app/profile-v2.png", scrollTo: "/app/services.png" },
  { kind: "img", t: "Pick services and price", d: "Tap Book this session", img: "/app/services.png", tap: { x: 50, y: 81.4 } },
  { kind: "img", t: "Confirm your booking", d: "Tap Request booking", img: "/app/confirm-v2.png", tap: { x: 50, y: 81.4 } },
  { kind: "pay", t: "Pay with Cashfree", d: "Choose UPI and pay" },
  { kind: "paid", t: "Payment done", d: "Paid securely" },
  { kind: "booked", t: "Booking confirmed", d: "Your artist is on the way" },
];

type Phase = "idle" | "tap" | "scroll" | "tapUpi" | "tapPay" | "busy";

/** Fingertip + ripple. Positioned in % of the nearest positioned parent. */
function Tap({ x = 50, y = 50 }: { x?: number; y?: number }) {
  return (
    <span className="pointer-events-none absolute z-20" style={{ left: `${x}%`, top: `${y}%` }}>
      <motion.span
        className="absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/60"
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 2, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <motion.span
        className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-ink/35 shadow-lg"
        initial={{ scale: 1.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25 }}
      />
    </span>
  );
}

/** Fingertip dragging upwards inside the scrolling area. */
function Swipe() {
  return (
    <motion.span
      className="pointer-events-none absolute left-1/2 z-20 h-8 w-8 -translate-x-1/2 rounded-full border-2 border-white bg-ink/35 shadow-lg"
      initial={{ top: "62%", opacity: 0 }}
      animate={{ top: "22%", opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
    />
  );
}

/** One screenshot cropped to the scrolling window (between the fixed header and the fixed bottom bar). */
function WindowSlice({ src }: { src: string }) {
  return (
    <div className="relative h-1/2 overflow-hidden">
      <div className="absolute inset-x-0" style={{ top: `${-(WIN_TOP / WIN_H) * 100}%`, height: `${(100 / WIN_H) * 100}%` }}>
        <Image src={src} alt="" fill sizes={SIZES} className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Profile screen that scrolls its middle area into the next screenshot while header and bottom bar stay put. */
function ScrollShot({ from, to, alt, scrolling }: { from: string; to: string; alt: string; scrolling: boolean }) {
  return (
    <>
      <Image src={from} alt={alt} fill sizes={SIZES} className="object-cover object-top" />
      <div className="absolute inset-x-0 overflow-hidden" style={{ top: `${WIN_TOP}%`, height: `${WIN_H}%` }}>
        <motion.div
          className="absolute inset-x-0 top-0 h-[200%]"
          animate={{ y: scrolling ? "-50%" : 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        >
          <WindowSlice src={from} />
          <WindowSlice src={to} />
        </motion.div>
      </div>
    </>
  );
}

/** Cashfree-style checkout built for the demo: UPI gets tapped, then Pay. */
function PayScreen({ phase }: { phase: Phase }) {
  const upiOn = phase !== "idle";
  const busy = phase === "busy";
  return (
    <div className="flex h-full flex-col px-6 pb-9 pt-12" style={{ background: CF.bg, color: CF.text }}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">Cashfree Payments</span>
        <span className="rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ background: "#e8f5ee", color: CF.green }}>
          Secure
        </span>
      </div>
      <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
        <div className="text-[11px] opacity-50">Paying Artist Now</div>
        <div className="mt-1 text-2xl font-semibold">{AMOUNT}</div>
        <div className="mt-1 text-xs opacity-55">General makeup · Sarah</div>
      </div>
      <div className="mt-4 text-[11px] font-medium uppercase tracking-wider opacity-45">Pay using</div>
      <div className="mt-2 space-y-2">
        {[
          { m: "UPI", s: "Google Pay, PhonePe, Paytm" },
          { m: "Cards", s: "Credit and debit" },
          { m: "Netbanking", s: "All major banks" },
        ].map((o, k) => {
          const on = k === 0 && upiOn;
          return (
            <div
              key={o.m}
              className="relative flex items-center justify-between rounded-xl border bg-white px-4 py-3 transition-colors duration-300"
              style={{ borderColor: on ? CF.brand : "rgba(27,31,59,.1)" }}
            >
              <span>
                <span className="block text-sm font-medium">{o.m}</span>
                <span className="block text-[10px] opacity-50">{o.s}</span>
              </span>
              <span
                className="h-4 w-4 rounded-full border-2 transition-colors duration-300"
                style={{ borderColor: on ? CF.brand : "rgba(27,31,59,.25)", background: on ? CF.brand : "transparent" }}
              />
              {k === 0 && phase === "tapUpi" && <Tap />}
            </div>
          );
        })}
      </div>
      <div className="mt-auto">
        <div
          className="relative flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-white"
          style={{ background: CF.brand }}
        >
          {busy && (
            <motion.span
              className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            />
          )}
          {busy ? "Processing payment…" : `Pay ${AMOUNT}`}
          {phase === "tapPay" && <Tap />}
        </div>
        <p className="mt-2 text-center text-[10px] opacity-40">Demo walkthrough · nothing is charged</p>
      </div>
    </div>
  );
}

/** Animated tick that draws itself. */
function Tick({ bg, fg }: { bg: string; fg: string }) {
  return (
    <motion.div
      className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
      style={{ background: bg, color: fg }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden>
        <motion.path
          d="M5 12.5 10 17.5 19 7"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.25, duration: 0.45 }}
        />
      </svg>
    </motion.div>
  );
}

function PaidScreen() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-white px-6 text-center" style={{ color: CF.text }}>
      <Tick bg={CF.green} fg="#ffffff" />
      <div className="mt-5 text-lg font-semibold">Payment successful</div>
      <div className="mt-1 text-3xl font-semibold">{AMOUNT}</div>
      <div className="mt-2 text-xs opacity-55">Paid via UPI · Cashfree Payments</div>
      <div className="mt-6 w-full rounded-xl px-4 py-3 text-left text-[11px]" style={{ background: CF.bg }}>
        <div className="flex justify-between">
          <span className="opacity-50">Transaction ID</span>
          <span className="font-mono">CF-DEMO-2239</span>
        </div>
        <div className="mt-1.5 flex justify-between">
          <span className="opacity-50">Paid to</span>
          <span>Artist Now</span>
        </div>
      </div>
      <div className="mt-6 text-[11px] opacity-45">Taking you to your booking…</div>
    </div>
  );
}

function BookedScreen() {
  return (
    <div className="flex h-full flex-col bg-[#f4f3ef] px-6 pb-9 pt-12 text-ink">
      <Tick bg="#f4c25b" fg="#000000" />
      <div className="mt-4 text-center text-lg font-semibold">Booking confirmed</div>
      <div className="mt-1 text-center text-xs text-ink/55">Sarah has accepted your request</div>
      <div className="mt-5 divide-y divide-ink/10 rounded-2xl bg-white text-[11px] shadow-sm">
        {[
          ["Artist", "Sarah"],
          ["Service", "General makeup"],
          ["When", "Today · 5 min away"],
          ["Where", "101 Maplewood Drive"],
          ["Paid", AMOUNT],
          ["Booking ID", "AN-DEMO-0427"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 px-4 py-2.5">
            <span className="text-ink/50">{k}</span>
            <span className="text-right font-medium">{v}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto rounded-2xl bg-ink py-3.5 text-center text-sm font-semibold text-white">Track your artist</div>
    </div>
  );
}

/** How it works: the real app screens, tapped and scrolled where a customer would, ending in payment and booking. */
export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");

  // Script for each step: show the screen, act on it (tap / scroll / pay), then move on. Loops after the booking.
  useEffect(() => {
    if (!inView) return;
    const st = steps[i];
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const next = () => setI((n) => (n + 1) % steps.length);

    setPhase("idle");
    if (st.kind === "img" && st.scrollTo) {
      at(1600, () => setPhase("scroll"));
      at(2900, next);
    } else if (st.kind === "img") {
      at(2200, () => setPhase("tap"));
      at(2900, next);
    } else if (st.kind === "pay") {
      at(1400, () => setPhase("tapUpi"));
      at(2700, () => setPhase("tapPay"));
      at(3100, () => setPhase("busy"));
      at(4700, next);
    } else if (st.kind === "paid") {
      at(2800, next);
    } else {
      at(5000, next);
    }
    return () => timers.forEach(clearTimeout);
  }, [i, inView]);

  const s = steps[i];

  return (
    <section id="how" ref={ref} className="relative mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className="text-center">
        <Eyebrow>How it works</Eyebrow>
        <SplitText as="h2" text="Discover, book and pay in a few taps." className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl" />
      </div>

      <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
        {/* phone */}
        <div className="order-1 mx-auto w-full max-w-[17rem] md:max-w-[19rem] lg:order-2">
          {/* Phones and tablets: the current step speaks from the phone, instead of a list repeated below it. */}
          <div className="mb-4 flex min-h-[5.5rem] items-end justify-center lg:hidden" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                className="relative w-fit max-w-full rounded-2xl bg-ink px-4 py-2.5 text-center text-white shadow-lg"
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <span className="block text-[11px] font-medium text-gold">
                  Step {i + 1} of {steps.length}
                </span>
                <span className="block text-sm font-semibold">{s.t}</span>
                <span className="block text-xs text-white/65">{s.d}</span>
                <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-ink" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="keep-light phone-bezel relative aspect-[738/1600] overflow-hidden rounded-[2.5rem] border-[10px] border-ink bg-white shadow-2xl shadow-ink/25">
            <AnimatePresence initial={false}>
              <motion.div
                key={i}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                {s.kind === "img" && s.scrollTo ? (
                  <ScrollShot from={s.img} to={s.scrollTo} alt={s.t} scrolling={phase === "scroll"} />
                ) : s.kind === "img" ? (
                  <Image src={s.img} alt={s.t} fill sizes={SIZES} className="object-cover object-top" />
                ) : s.kind === "pay" ? (
                  <PayScreen phase={phase} />
                ) : s.kind === "paid" ? (
                  <PaidScreen />
                ) : (
                  <BookedScreen />
                )}
              </motion.div>
            </AnimatePresence>
            {s.kind === "img" && s.tap && phase === "tap" && <Tap key={`tap-${i}`} x={s.tap.x} y={s.tap.y} />}
            {phase === "scroll" && <Swipe key={`swipe-${i}`} />}
          </div>
          {/* Phones and tablets: dots to jump between steps */}
          <div className="mt-4 flex justify-center gap-1.5 lg:hidden">
            {steps.map((st, k) => (
              <button
                key={st.t}
                type="button"
                aria-label={`Step ${k + 1}: ${st.t}`}
                onClick={() => setI(k)}
                className={`h-2 rounded-full transition-all duration-300 ${k === i ? "w-6 bg-ink" : "w-2 bg-ink/20"}`}
              />
            ))}
          </div>
        </div>

        {/* steps (desktop) */}
        <ol className="order-2 hidden space-y-2.5 lg:order-1 lg:block">
          {steps.map((st, k) => (
            <li key={st.t}>
              <button
                type="button"
                onClick={() => setI(k)}
                className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                  k === i ? "border-ink bg-ink text-white shadow-lg" : "border-ink/10 bg-white/60 hover:border-ink/30"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                    k === i ? "bg-gold text-black" : "bg-ink/5 text-ink"
                  }`}
                >
                  {k + 1}
                </span>
                <span>
                  <span className="block font-semibold">{st.t}</span>
                  <span className={`block text-sm ${k === i ? "text-white/65" : "text-ink/50"}`}>{st.d}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
