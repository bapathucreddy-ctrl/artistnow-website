"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { services, type Service } from "@/lib/data";
import { ServiceIcon } from "@/lib/icons";

// Card poses by offset from the centre card: incoming from the right, centred, then tilting away to the left.
const POSE = {
  center: { x: "0%", rotateY: 0, scale: 1, opacity: 1 },
  right: { x: "62%", rotateY: -38, scale: 0.82, opacity: 0.85 },
  left: { x: "-62%", rotateY: 38, scale: 0.82, opacity: 0.85 },
  farRight: { x: "130%", rotateY: -55, scale: 0.7, opacity: 0 },
  farLeft: { x: "-130%", rotateY: 55, scale: 0.7, opacity: 0 },
};

/** Phones and tablets: white-framed service reels that come in from the right one after another and tilt away to the left in 3D. */
export default function MobileReel({ onPick }: { onPick: (s: Service) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [idx, setIdx] = useState(0);
  const n = services.length;

  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setIdx((v) => v + 1), 2600);
    return () => clearInterval(t);
  }, [inView]);

  return (
    <div ref={ref} className="relative h-[19rem] overflow-hidden [perspective:1000px]">
      {services.map((s, k) => {
        let off = (((k - idx) % n) + n) % n;
        if (off > n / 2) off -= n;
        const pose =
          off === 0 ? POSE.center : off === 1 ? POSE.right : off === -1 ? POSE.left : off > 0 ? POSE.farRight : POSE.farLeft;
        return (
          <motion.button
            key={s.id}
            type="button"
            onClick={() => onPick(s)}
            aria-label={s.name}
            tabIndex={off === 0 ? 0 : -1}
            className="keep-light absolute left-1/2 top-1/2 -ml-[5.5rem] -mt-[8.5rem] h-[17rem] w-44 rounded-[1.4rem] bg-white p-1.5 shadow-2xl shadow-ink/25"
            style={{ zIndex: 10 - Math.abs(off) }}
            initial={false}
            animate={pose}
            transition={{ duration: 0.9, ease: [0.2, 0.75, 0.2, 1] }}
          >
            <span className="relative block h-full w-full overflow-hidden rounded-[1.1rem]">
              <Image src={s.cover} alt="" fill sizes="11rem" className="object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-3 text-left text-white">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md">
                  <ServiceIcon id={s.id} className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-semibold">{s.name}</span>
              </span>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
