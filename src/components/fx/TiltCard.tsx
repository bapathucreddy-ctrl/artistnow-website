"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode, type CSSProperties } from "react";

/**
 * Glass card with 3D tilt + mouse spotlight + border glow.
 * Tilt is mouse-only; touch devices get the plain card.
 */
export default function TiltCard({
  children,
  className = "",
  max = 10,
  glass = true,
  style,
  cursor,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glass?: boolean;
  style?: CSSProperties;
  cursor?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 18 });

  return (
    <motion.div
      ref={ref}
      data-cursor={cursor}
      onClick={onClick}
      className={`spotlight ${glass ? "glass" : ""} rounded-3xl [transform-style:preserve-3d] ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, ...style }}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const fx = (e.clientX - r.left) / r.width;
        const fy = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${fx * 100}%`);
        el.style.setProperty("--my", `${fy * 100}%`);
        if (e.pointerType === "mouse") {
          px.set(fx);
          py.set(fy);
        }
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}
