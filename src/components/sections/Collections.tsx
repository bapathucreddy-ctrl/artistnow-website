"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { collections } from "@/lib/data";
import { Eyebrow, SplitText } from "../fx/Reveal";

/** Seasonal collections — a draggable, flickable glass carousel. */
export default function Collections() {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);

  useEffect(() => {
    const calc = () => {
      if (!wrap.current || !inner.current) return;
      setLimit(Math.min(0, wrap.current.offsetWidth - inner.current.scrollWidth));
    };
    calc();
    addEventListener("resize", calc);
    return () => removeEventListener("resize", calc);
  }, []);

  return (
    <section className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
      <div className="flex items-end justify-between gap-6">
        <div>
          <Eyebrow>Seasonal collections</Eyebrow>
          <SplitText as="h2" text="What's on this season." className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl" />
        </div>
        <span className="hidden text-sm text-ink/40 md:block">← drag →</span>
      </div>

      <div ref={wrap} className="mt-12 overflow-hidden">
        <motion.div
          ref={inner}
          drag="x"
          dragConstraints={{ left: limit, right: 0 }}
          dragElastic={0.12}
          dragTransition={{ bounceStiffness: 260, bounceDamping: 24 }}
          className="flex w-max cursor-grab gap-4 active:cursor-grabbing"
          data-cursor="Drag"
        >
          {collections.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.2, 0.75, 0.2, 1] }}
              whileHover={{ y: -10 }}
              className="shimmer group relative h-[360px] w-[260px] shrink-0 overflow-hidden rounded-[1.8rem] md:h-[420px] md:w-[320px]"
            >
              <Image
                src={c.photo}
                alt={c.title}
                fill
                draggable={false}
                sizes="320px"
                className="pointer-events-none object-cover transition-all duration-700 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${c.hue} via-transparent to-transparent mix-blend-color`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
              <span className="shimmer-bar" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-2xl font-semibold">{c.title}</h3>
                <p className="text-sm text-white/75">{c.sub}</p>
                <span className="mt-4 inline-flex translate-y-4 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  Explore →
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
