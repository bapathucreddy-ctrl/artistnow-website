"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * The Artist Now characters walk along the top edge of the slanted banner in a line, one after another,
 * from the left end to the right end. Each stops in the middle, does their thing twice at different angles,
 * then walks on while the next one is already on the way in.
 * walk/act are each pose's height on the original sheet, so the size stays consistent when the pose switches.
 * flip mirrors side-view poses that face left on the sheet, so everyone faces the way they walk (right).
 */
const cast = [
  { id: "photo", name: "Clicko", role: "Photographer", color: "#1f2a5a", flash: "#ffffff", walk: 880, act: 435, flip: true },
  { id: "makeup", name: "Blush", role: "Makeup artist", color: "#e6287a", flash: "#ff9cc8", walk: 840, act: 573, flip: true },
  { id: "hair", name: "Snip", role: "Hairstylist", color: "#14808a", flash: "#a6e6ea", walk: 872, act: 610, flip: false },
  { id: "content", name: "Reely", role: "Content creator", color: "#f26a1b", flash: "#ffc8a3", walk: 830, act: 545, flip: true },
  { id: "video", name: "Cutz", role: "Video editor", color: "#7b2cf0", flash: "#d2b8ff", walk: 780, act: 620, flip: false },
];

const WALK = 2.6; // seconds to walk from an end of the banner to the middle
const ACT = 1.9; // seconds spent performing in the middle
const STEP = 0.42; // seconds per step
const SPAWN = 3.6; // seconds between characters setting off, so the next is on its way while one performs

type Phase = "in" | "act1" | "act2" | "out";

function Actor({ c }: { c: (typeof cast)[number] }) {
  const [phase, setPhase] = useState<Phase>("in");

  useEffect(() => {
    const ms = WALK * 1000;
    const timers = [
      setTimeout(() => setPhase("act1"), ms),
      setTimeout(() => setPhase("act2"), ms + 900),
      setTimeout(() => setPhase("out"), ms + ACT * 1000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const acting = phase === "act1" || phase === "act2";
  const h = acting ? c.act : c.walk;

  return (
    <motion.div
      className="absolute bottom-0 left-1/2"
      initial={{ x: "-58vw" }}
      animate={{ x: phase === "out" ? "58vw" : "0vw" }}
      transition={{ duration: WALK, ease: "linear" }}
    >
      <motion.div
        className="relative -translate-x-1/2"
        style={{ transformOrigin: "50% 100%" }}
        animate={
          acting
            ? { y: 0, rotate: phase === "act1" ? -6 : 6, scaleY: 1 }
            : // a step: rise, plant the foot with a tiny squash, sway the body side to side
              { y: [0, -3, 0, -3, 0], rotate: [-1.5, 0, 1.5, 0, -1.5], scaleY: [1, 1, 0.985, 1, 0.985] }
        }
        transition={
          acting ? { type: "spring", stiffness: 300, damping: 14 } : { duration: STEP * 2, repeat: Infinity, ease: "easeInOut" }
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/characters/${c.id}-${acting ? "act" : "walk"}.webp?v=4`}
          alt=""
          className="block w-auto max-w-none drop-shadow-[0_6px_8px_rgba(6,6,8,0.22)]"
          style={{ height: `calc(var(--u) * ${h / 880})`, transform: !acting && c.flip ? "scaleX(-1)" : undefined }}
        />

        {/* the beat: a flash on each of the two moves */}
        <AnimatePresence>
          {acting && (
            <motion.span
              key={phase}
              className="absolute left-1/2 top-1/3 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: `radial-gradient(circle, ${c.flash} 0%, ${c.flash}00 70%)` }}
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 2.4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default function BannerCast() {
  const [actors, setActors] = useState([{ key: 0, c: 0 }]);

  // From page load, send the next character off every SPAWN seconds (whether or not the banner is on screen);
  // keep only the few that can still be on screen.
  useEffect(() => {
    const t = setInterval(() => {
      setActors((list) => {
        const last = list[list.length - 1];
        return [...list, { key: last.key + 1, c: (last.c + 1) % cast.length }].slice(-3);
      });
    }, SPAWN * 1000);
    return () => clearInterval(t);
  }, []);

  return (
    // A zero-height line on the banner's top edge; characters stand on it.
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 [--u:7rem] md:[--u:10rem]">
      {actors.map((a) => (
        <Actor key={a.key} c={cast[a.c]} />
      ))}
    </div>
  );
}
