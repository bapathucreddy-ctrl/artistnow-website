"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Bolt } from "../fx/Reveal";

gsap.registerPlugin(ScrollTrigger);

const chaos = [
  { t: "Are you free on the 14th?", x: -38, y: -30, r: -8 },
  { t: "What's your rate?", x: 30, y: -36, r: 6 },
  { t: "Seen 2h ago", x: -44, y: 6, r: 4, muted: true },
  { t: "Can you send more work?", x: 36, y: 2, r: -5 },
  { t: "Ask your cousin's friend", x: -26, y: 34, r: 7 },
  { t: "DM for price", x: 28, y: 34, r: -7, muted: true },
  { t: "Is the price final?", x: 0, y: -44, r: 3 },
  { t: "No reply…", x: 2, y: 44, r: -3, muted: true },
];

/** Pinned scroll story: scattered DMs collapse into a single Artist Now booking card. */
export default function Problem() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".chip").forEach((el) => gsap.set(el, { rotate: Number(el.dataset.r) }));
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".chip, .headline-a", { opacity: 0 });
        gsap.set(".solution, .headline-b", { opacity: 1 });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=170%",
            scrub: 0.8,
            pin: ".problem-stage",
          },
        });
        tl.from(".chip", { opacity: 0, scale: 0.6, stagger: 0.05, duration: 0.4 })
          .to(".headline-a", { opacity: 0, y: -40, duration: 0.3 }, 0.6)
          .to(".chip", { x: 0, y: 0, left: "50%", top: "50%", rotate: 0, scale: 0.2, opacity: 0, stagger: 0.03, duration: 0.7, ease: "power3.in" }, 0.6)
          .fromTo(".solution", { opacity: 0, scale: 0.6, rotate: -6 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.6, ease: "back.out(1.6)" }, 1.15)
          .fromTo(".flash", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 2.2, duration: 0.25 }, 1.1)
          .to(".flash", { opacity: 0, duration: 0.4 }, 1.35)
          .fromTo(".headline-b", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4 }, 1.3);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative">
      <div className="problem-stage relative flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="absolute inset-x-0 top-[12%] z-10 px-5 text-center">
          <h2 className="headline-a text-4xl font-semibold tracking-tight md:text-6xl">
            Booking a creative <span className="font-serif italic text-ink/50">used to be</span> chaos.
          </h2>
          <h2 className="headline-b absolute inset-x-0 top-0 px-5 text-4xl font-semibold tracking-tight opacity-0 md:text-6xl">
            Now it&apos;s <span className="text-gold-grad font-serif italic">one tap.</span>
          </h2>
        </div>

        <div className="relative h-[70vh] w-full max-w-5xl [--k:0.55] md:[--k:1]">
          {chaos.map((c) => (
            <div
              key={c.t}
              data-r={c.r}
              className="chip glass absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-2xl rounded-bl-sm px-3 py-2 text-xs md:px-4 md:py-3 md:text-base"
              style={{
                left: `calc(50% + ${c.x}% * var(--k))`,
                top: `calc(55% + ${c.y}%)`,
                color: c.muted ? "rgba(255,255,255,.45)" : undefined,
              }}
            >
              {c.t}
            </div>
          ))}

          <div className="flash pointer-events-none absolute left-1/2 top-[55%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/70 opacity-0 blur-3xl" />

          <div className="solution glass-strong absolute left-1/2 top-[55%] w-[min(88vw,380px)] -translate-x-1/2 -translate-y-1/2 rounded-3xl p-4 opacity-0 shadow-2xl shadow-ink/15">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 overflow-hidden rounded-2xl">
                <Image src="/photos/bridal-makeup.webp" alt="" fill sizes="56px" className="object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5 font-semibold">
                  Ananya R.
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold text-black">
                    <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth={4}><path d="m5 12 5 5 9-10" /></svg>
                  </span>
                </div>
                <div className="text-xs text-ink/50">Bridal makeup · 1.2 km</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-ink/50">Total</div>
                <div className="font-semibold">₹4,500</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              {["Portfolio", "Available", "Clear price"].map((s) => (
                <div key={s} className="rounded-xl bg-ink/5 py-2 text-ink/70">
                  {s}
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-ink py-3 text-sm font-semibold text-white">
              <Bolt className="h-4 w-4 text-gold" /> Booked
            </div>
            <p className="mt-2 text-center text-[10px] text-ink/35">Sample booking for illustration</p>
          </div>
        </div>
      </div>
    </section>
  );
}
