"use client";

import { useEffect, useRef, useState } from "react";

const BOLT = "M13.5 2 4 14h6.5L9.5 22 20 9.5h-6.8L13.5 2Z";

/**
 * Custom cursor: a black lightning bolt that tilts with movement, plus a soft lagging halo.
 * - Bolt grows and turns gold over links/buttons
 * - Over elements with data-cursor="Label" it becomes a black pill showing the label
 * Only mounts on fine pointers (mouse / trackpad).
 */
export default function Cursor() {
  const bolt = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let x = innerWidth / 2,
      y = innerHeight / 2,
      tilt = 0,
      lastX = x,
      raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement;
      setLabel(t.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "");
      setHover(!!t.closest("a, button, [role=button], input, [data-hover]"));
    };
    const loop = () => {
      // tilt the bolt in the direction of horizontal travel
      tilt += ((x - lastX) * 1.6 - tilt) * 0.15;
      tilt = Math.max(-28, Math.min(28, tilt));
      lastX = x;
      if (bolt.current) bolt.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    const vis = (v: string) => () => {
      if (bolt.current) bolt.current.style.opacity = v;
    };
    const leave = vis("0");
    const enter = vis("1");

    addEventListener("pointermove", move);
    addEventListener("pointerdown", d);
    addEventListener("pointerup", u);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", d);
      removeEventListener("pointerup", u);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  const size = hover ? 38 : 30;

  return (
    <>
      {/* bolt pointer */}
      <div ref={bolt} className="pointer-events-none fixed left-0 top-0 z-[101] transition-opacity duration-300" aria-hidden>
        <svg
          viewBox="0 0 24 24"
          className="-translate-x-1/2 -translate-y-1/2 transition-[width,height,opacity,color] duration-200"
          style={{
            width: size,
            height: size,
            color: hover ? "#e0a526" : "var(--color-ink)",
            scale: down ? "0.8" : "1",
            filter: "drop-shadow(0 0 1.5px var(--color-paper)) drop-shadow(0 2px 4px rgba(0,0,0,.25))",
          }}
          fill="currentColor"
        >
          <path d={BOLT} />
        </svg>
        {label && (
          <span className="absolute left-3 top-3 whitespace-nowrap text-[11px] font-semibold uppercase tracking-widest text-ink">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
