"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { services, type Service } from "@/lib/data";
import { ServiceIcon } from "@/lib/icons";

/**
 * The six services wrapped around a 3D cylinder that turns as the page scrolls.
 * Cards keep their 9rem / 12rem rectangles; the ring radius is wider than edge-to-edge, so there are gaps between them.
 */
export default function ServiceCylinder({ onPick }: { onPick: (s: Service) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const [idx, setIdx] = useState(0);
  const [hovering, setHovering] = useState(false);
  const step = 360 / services.length;

  // Advance one card at a time, slowly; stops while the pointer is over the cylinder so its details can be read.
  useEffect(() => {
    if (!inView || hovering) return;
    const t = setInterval(() => setIdx((n) => n + 1), 3200);
    return () => clearInterval(t);
  }, [inView, hovering]);

  return (
    <div
      ref={ref}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      className="relative [--r:14.5rem] md:[--r:16.5rem]"
    >
      <div className="relative h-[22rem] [perspective:1400px] md:h-[24rem]">
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          animate={{ rotateY: -idx * step }}
          transition={{ duration: 1.2, ease: [0.45, 0, 0.55, 1] }}
        >
          {services.map((s, i) => (
            <div
              key={s.id}
              className="absolute left-1/2 top-1/2 -ml-28 -mt-36 h-72 w-56 [backface-visibility:hidden] md:-ml-32 md:-mt-[9.5rem] md:h-[19rem] md:w-64"
              style={{ transform: `rotateY(${i * step}deg) translateZ(var(--r))` }}
            >
              <button
                type="button"
                onClick={() => onPick(s)}
                aria-label={`Open ${s.name}`}
                className="group relative h-full w-full overflow-hidden rounded-[1.75rem] text-left text-white shadow-2xl shadow-ink/30"
              >
                <Image
                  src={s.cover}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 12rem, 9rem"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md">
                    <ServiceIcon id={s.id} className="h-4 w-4" />
                  </span>
                  <h3 className="mt-2 text-base font-semibold md:text-lg">{s.name}</h3>
                </div>
                <div className="absolute inset-0 flex flex-col justify-end bg-black/75 p-4 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <h3 className="text-base font-semibold md:text-lg">{s.name}</h3>
                  <p className="mt-1 text-xs text-white/85 md:text-sm">{s.short}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {s.needs.map((n) => (
                      <span key={n} className="rounded-full bg-white/15 px-2 py-0.5 text-[10px]">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </div>
          ))}
        </motion.div>
      </div>
      <p className="mt-2 text-center text-xs text-ink/45">Hover to pause · tap a card to see how booking works</p>
    </div>
  );
}
