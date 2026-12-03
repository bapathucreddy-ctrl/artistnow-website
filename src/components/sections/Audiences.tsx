"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { audiences } from "@/lib/data";
import { Eyebrow, SplitText } from "../fx/Reveal";

gsap.registerPlugin(ScrollTrigger);

/** Who it's for: pinned horizontal scroll on desktop, native swipe on touch/small screens. */
export default function Audiences() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const dist = () => el.scrollWidth - innerWidth + 80;
        gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".aud-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, scrub: true },
            },
          );
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden py-24 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
      <div className="mx-auto w-full max-w-6xl px-5">
        <Eyebrow>Made for</Eyebrow>
        <SplitText as="h2" text="Every occasion. Every kind of creator." className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl" />
      </div>
      <div
        ref={track}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:overflow-visible lg:pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
      >
        {audiences.map((a, i) => (
          <article
            key={a.title}
            className="group relative h-[420px] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[2rem] sm:w-[360px] lg:h-[56vh] lg:w-[400px]"
            data-cursor="Drag"
          >
            <div className="aud-img absolute -inset-x-[15%] inset-y-0">
              <Image src={a.photo} alt={a.title} fill sizes="420px" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute left-5 top-5 font-mono text-xs text-white/85">0{i + 1}</div>
            <div className="glass absolute inset-x-3 bottom-3 rounded-2xl p-4">
              <div className="text-[10px] uppercase tracking-[0.25em] text-gold-deep">{a.tag}</div>
              <h3 className="mt-1 text-xl font-semibold">{a.title}</h3>
              <p className="text-sm text-ink/60">{a.line}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
