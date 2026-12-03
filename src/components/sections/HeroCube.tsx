"use client";

import { AnimatePresence, motion, useAnimate, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";
import { ServiceIcon } from "@/lib/icons";
import { INTRO, EASE } from "@/lib/motion";
import VerifiedTick from "../fx/VerifiedTick";

/**
 * A rounded 3D cube with one profession per face.
 * It tumbles like a dice to the next face every few seconds; hovering (or tapping) pauses it
 * and reveals details for the face in front.
 */

// Face placement inside the cube (standard CSS cube layout).
const FACE_TRANSFORMS = [
  "rotateY(0deg)", // front
  "rotateY(90deg)", // right
  "rotateY(180deg)", // back
  "rotateY(-90deg)", // left
  "rotateX(90deg)", // top
  "rotateX(-90deg)", // bottom
];

// Cube rotation that brings face i to the front, relative to a cycle's base angle.
// Side faces turn around Y; top/bottom tumble around X once Y is back to a full turn,
// so every face lands upright.
const ORIENT = [
  [0, 0],
  [0, -90],
  [0, -180],
  [0, -270],
  [-90, -360],
  [-270, -360],
] as const;

const HOLD = 3200; // ms each face stays in front

export default function HeroCube() {
  const [scope, animate] = useAnimate();
  const [face, setFace] = useState(0);
  const [open, setOpen] = useState(false); // details visible (hover / tap)
  const cycle = useRef(0);
  const busy = useRef(false);
  const faceRef = useRef(0);
  const pending = useRef<number | null>(null);

  // pointer tilt on top of the dice rotation
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });

  const roll = useCallback(
    async (to: number) => {
      if (!scope.current) return;
      if (busy.current) {
        pending.current = to; // clicked mid-roll: go there next
        return;
      }
      if (to === faceRef.current) return;
      busy.current = true;
      // wrapping back to the front starts a new cycle so angles keep moving forward
      if (to === 0) cycle.current += 1;
      const base = -360 * cycle.current;
      const [rx, ry] = ORIENT[to];
      faceRef.current = to;
      setFace(to);
      await Promise.all([
        animate(scope.current, { rotateX: base + rx, rotateY: base + ry }, { duration: 1.15, ease: [0.65, 0, 0.35, 1] }),
        animate(scope.current, { scale: [1, 0.86, 1] }, { duration: 1.15, ease: "easeInOut" }),
      ]);
      busy.current = false;
      const next = pending.current;
      pending.current = null;
      if (next !== null) roll(next);
    },
    [animate, scope],
  );

  // auto-dice
  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => roll((face + 1) % 6), face === 0 && cycle.current === 0 ? HOLD + INTRO * 1000 : HOLD);
    return () => clearTimeout(t);
  }, [face, open, roll]);

  const svc = services[face];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: INTRO + 0.2, duration: 1.1, ease: EASE }}
      className="relative mx-auto flex w-full flex-col items-center [--s:14.375rem] sm:[--s:17.5rem] lg:[--s:20rem]"
    >
      {/* soft floor shadow */}
      <div className="pointer-events-none absolute bottom-16 left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-[50%] bg-ink/25 blur-2xl" />

      <div
        className="relative flex items-center justify-center [perspective:1400px]"
        style={{ width: "calc(var(--s) * 1.45)", height: "calc(var(--s) * 1.45)" }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
          setOpen(false);
        }}
        onPointerUp={(e) => e.pointerType !== "mouse" && setOpen((o) => !o)}
      >
        <motion.div style={{ rotateX: tiltX, rotateY: tiltY }} className="[transform-style:preserve-3d]">
          <div ref={scope} className="relative [transform-style:preserve-3d]" style={{ width: "var(--s)", height: "var(--s)" }}>
            {services.map((s, i) => {
              const front = i === face;
              return (
                <div
                  key={s.id}
                  className="absolute inset-0 overflow-hidden rounded-[2.2rem] border border-white/70 bg-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,.25)] [backface-visibility:hidden]"
                  style={{ transform: `${FACE_TRANSFORMS[i]} translateZ(calc(var(--s) / 2))` }}
                >
                  <Image
                    src={s.cover}
                    alt={s.name}
                    fill
                    priority={i < 2}
                    sizes="320px"
                    className={`object-cover transition-transform duration-700 ${front && open ? "scale-110" : "scale-100"}`}
                  />
                  {/* glass sheen */}
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.35)_0%,transparent_35%,transparent_70%,rgba(255,255,255,.12)_100%)]" />
                  <div
                    className={`absolute inset-0 transition-all duration-500 ${
                      front && open ? "bg-black/55 backdrop-blur-[2px]" : "bg-gradient-to-t from-black/70 via-black/0 to-transparent"
                    }`}
                  />

                  {/* label (always) */}
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                        <ServiceIcon id={s.id} className="h-4 w-4" />
                      </span>
                      <span className="text-lg font-semibold tracking-tight">{s.name}</span>
                    </div>

                    {/* details (hover / tap) */}
                    <AnimatePresence>
                      {front && open && (
                        <motion.div
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.35, ease: EASE }}
                        >
                          <p className="mt-3 text-[13px] leading-snug text-white/85">{s.about}</p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {s.needs.map((n) => (
                              <span key={n} className="rounded-full border border-white/30 bg-white/10 px-2.5 py-1 text-[11px]">
                                {n}
                              </span>
                            ))}
                          </div>
                          <div className="mt-4 flex items-center justify-between">
                            <span className="flex items-center gap-1.5 text-xs text-white/80">
                              <VerifiedTick className="h-4 w-4" /> Verified pros
                            </span>
                            <a
                              href="#how"
                              onClick={(e) => {
                                e.stopPropagation();
                                window.dispatchEvent(new CustomEvent("an:pick", { detail: s.id }));
                              }}
                              className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink"
                            >
                              Book <ArrowRight className="h-3 w-3" />
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* face selector */}
      <div className="glass relative z-10 mt-2 flex items-center gap-1 rounded-full p-1.5">
        {services.map((s, i) => (
          <button
            key={s.id}
            onClick={() => roll(i)}
            aria-label={`Show ${s.name}`}
            aria-pressed={i === face}
            className={`flex h-9 items-center justify-center gap-1.5 rounded-full transition-all duration-500 ${
              i === face ? "bg-ink px-3.5 text-white" : "w-9 text-ink/50 hover:bg-ink/5 hover:text-ink"
            }`}
          >
            <ServiceIcon id={s.id} className="h-4 w-4" />
            {i === face && <span className="hidden whitespace-nowrap text-xs font-medium sm:block">{svc.name}</span>}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-ink/40">Hover or tap the cube for details</p>
    </motion.div>
  );
}
