"use client";

import { useEffect, useRef } from "react";

/** Gold spark particles that drift upward and scatter away from the pointer. */
export default function Sparks({
  density = 0.00009,
  className = "",
  tone = "dark",
}: {
  density?: number;
  className?: string;
  /** "dark" = deep amber sparks for light backgrounds, "light" = pale gold for dark ones */
  tone?: "dark" | "light";
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0,
      h = 0,
      raf = 0,
      visible = true;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const mouse = { x: -999, y: -999 };
    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number };
    let ps: P[] = [];

    const resize = () => {
      const r = c.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(140, Math.round(w * h * density));
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -0.15 - Math.random() * 0.45,
        r: 0.6 + Math.random() * 1.8,
        a: 0.2 + Math.random() * 0.7,
      }));
    };

    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        const dx = p.x - mouse.x,
          dy = p.y - mouse.y,
          d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140) {
          const f = (1 - Math.sqrt(d2) / 140) * 0.6;
          p.vx += (dx / 140) * f;
          p.vy += (dy / 140) * f;
        }
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + -0.02;
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, tone === "light" ? `rgba(255,223,142,${p.a})` : `rgba(214,150,20,${p.a * 0.9})`);
        g.addColorStop(1, tone === "light" ? "rgba(244,194,91,0)" : "rgba(214,150,20,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(c);
    resize();
    draw();
    addEventListener("resize", resize);
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
    };
  }, [density, tone]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
