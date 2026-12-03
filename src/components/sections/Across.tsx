"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MapPin } from "lucide-react";
import { Eyebrow, SplitText, FadeUp } from "../fx/Reveal";
import { services } from "@/lib/data";
import { ServiceIcon } from "@/lib/icons";

type Place = { name: string; state: string; st: string; lat: number; lon: number; svc: string };

// Real places across India, each offering one service. Each pin is one place, so the pins spread over the whole map.
const places: Place[] = [
  { name: "Delhi NCR", state: "Delhi", st: "dl", lat: 28.61, lon: 77.21, svc: "photography" },
  { name: "Mumbai", state: "Maharashtra", st: "mh", lat: 19.08, lon: 72.88, svc: "makeup" },
  { name: "Bengaluru", state: "Karnataka", st: "ka", lat: 12.97, lon: 77.59, svc: "hair" },
  { name: "Hyderabad", state: "Telangana", st: "tg", lat: 17.39, lon: 78.49, svc: "costume" },
  { name: "Chennai", state: "Tamil Nadu", st: "tn", lat: 13.08, lon: 80.27, svc: "video" },
  { name: "Kolkata", state: "West Bengal", st: "wb", lat: 22.57, lon: 88.36, svc: "content" },
  { name: "Pune", state: "Maharashtra", st: "mh", lat: 18.52, lon: 73.86, svc: "photography" },
  { name: "Ahmedabad", state: "Gujarat", st: "gj", lat: 23.02, lon: 72.57, svc: "makeup" },
  { name: "Jaipur", state: "Rajasthan", st: "rj", lat: 26.91, lon: 75.79, svc: "hair" },
  { name: "Lucknow", state: "Uttar Pradesh", st: "up", lat: 26.85, lon: 80.95, svc: "costume" },
  { name: "Chandigarh", state: "Chandigarh", st: "ch", lat: 30.73, lon: 76.78, svc: "video" },
  { name: "Goa", state: "Goa", st: "ga", lat: 15.5, lon: 73.83, svc: "content" },
  { name: "Kochi", state: "Kerala", st: "kl", lat: 9.93, lon: 76.27, svc: "photography" },
  { name: "Guwahati", state: "Assam", st: "as", lat: 26.14, lon: 91.74, svc: "makeup" },
  { name: "Surat", state: "Gujarat", st: "gj", lat: 21.17, lon: 72.83, svc: "hair" },
  { name: "Nagpur", state: "Maharashtra", st: "mh", lat: 21.15, lon: 79.09, svc: "costume" },
  { name: "Indore", state: "Madhya Pradesh", st: "mp", lat: 22.72, lon: 75.86, svc: "video" },
  { name: "Bhopal", state: "Madhya Pradesh", st: "mp", lat: 23.26, lon: 77.41, svc: "content" },
  { name: "Patna", state: "Bihar", st: "br", lat: 25.61, lon: 85.14, svc: "photography" },
  { name: "Ranchi", state: "Jharkhand", st: "jh", lat: 23.34, lon: 85.31, svc: "makeup" },
  { name: "Bhubaneswar", state: "Odisha", st: "od", lat: 20.3, lon: 85.82, svc: "hair" },
  { name: "Visakhapatnam", state: "Andhra Pradesh", st: "ap", lat: 17.69, lon: 83.22, svc: "costume" },
  { name: "Vijayawada", state: "Andhra Pradesh", st: "ap", lat: 16.51, lon: 80.65, svc: "video" },
  { name: "Coimbatore", state: "Tamil Nadu", st: "tn", lat: 11.02, lon: 76.96, svc: "content" },
  { name: "Madurai", state: "Tamil Nadu", st: "tn", lat: 9.93, lon: 78.12, svc: "photography" },
  { name: "Mysuru", state: "Karnataka", st: "ka", lat: 12.3, lon: 76.64, svc: "makeup" },
  { name: "Mangaluru", state: "Karnataka", st: "ka", lat: 12.87, lon: 74.86, svc: "hair" },
  { name: "Thiruvananthapuram", state: "Kerala", st: "kl", lat: 8.52, lon: 76.94, svc: "costume" },
  { name: "Dehradun", state: "Uttarakhand", st: "uk", lat: 30.32, lon: 78.03, svc: "video" },
  { name: "Shimla", state: "Himachal Pradesh", st: "hp", lat: 31.1, lon: 77.17, svc: "content" },
  { name: "Srinagar", state: "Jammu & Kashmir", st: "jk", lat: 34.08, lon: 74.8, svc: "photography" },
  { name: "Jammu", state: "Jammu & Kashmir", st: "jk", lat: 32.73, lon: 74.87, svc: "makeup" },
  { name: "Amritsar", state: "Punjab", st: "pb", lat: 31.63, lon: 74.87, svc: "hair" },
  { name: "Ludhiana", state: "Punjab", st: "pb", lat: 30.9, lon: 75.86, svc: "costume" },
  { name: "Raipur", state: "Chhattisgarh", st: "cg", lat: 21.25, lon: 81.63, svc: "video" },
  { name: "Agartala", state: "Tripura", st: "tr", lat: 23.83, lon: 91.28, svc: "content" },
  { name: "Shillong", state: "Meghalaya", st: "ml", lat: 25.57, lon: 91.88, svc: "photography" },
  { name: "Gangtok", state: "Sikkim", st: "sk", lat: 27.33, lon: 88.61, svc: "makeup" },
  { name: "Vadodara", state: "Gujarat", st: "gj", lat: 22.31, lon: 73.18, svc: "hair" },
  { name: "Rajkot", state: "Gujarat", st: "gj", lat: 22.3, lon: 70.8, svc: "costume" },
  { name: "Jodhpur", state: "Rajasthan", st: "rj", lat: 26.24, lon: 73.02, svc: "video" },
  { name: "Varanasi", state: "Uttar Pradesh", st: "up", lat: 25.32, lon: 83.01, svc: "content" },
  { name: "Kanpur", state: "Uttar Pradesh", st: "up", lat: 26.45, lon: 80.33, svc: "photography" },
];

// Fitted to the map's own geometry (612×696 viewBox): x follows longitude, y follows latitude.
const W = 612;
const H = 696;
const project = (lat: number, lon: number) => ({
  x: 100 + (lon - 72.88) * 20.1,
  y: 210 - (lat - 28.61) * 22.86,
});
const pins = places.map((p) => ({ ...p, ...project(p.lat, p.lon) }));
const POP_STAGGER = 0.07; // seconds between pins popping up

/** "Across India": a pin per place on the map. Hover a pin to see its details. */
export default function Across({ map }: { map: ReactNode }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const shown = useInView(mapRef, { once: true, amount: 0.3 });
  const inView = useInView(mapRef, { amount: 0.1 });
  const [pulse, setPulse] = useState(-1);

  // After every pin has popped in, keep popping them one at a time in a loop while the map is on screen.
  useEffect(() => {
    if (!shown || !inView) return;
    let t: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      t = setInterval(() => setPulse((p) => (p + 1) % pins.length), 700);
    }, POP_STAGGER * pins.length * 1000 + 500);
    return () => {
      clearTimeout(start);
      clearInterval(t);
    };
  }, [shown, inView]);
  const hp = hovered === null ? null : pins[hovered];
  const hoverService = hp ? services.find((s) => s.id === hp.svc) : null;

  return (
    <section className="relative mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className="grid gap-10">
        <div className="text-center">
          <Eyebrow>Across India</Eyebrow>
          <SplitText as="h2" text="Talent in every corner of India." className="mt-5 text-center text-4xl font-semibold tracking-tight md:whitespace-nowrap md:text-6xl" />
          <FadeUp delay={0.15}>
            <p className="mt-4 text-ink/55">One app for all six services, wherever the occasion is.</p>
          </FadeUp>
        </div>

        {/* map */}
        <FadeUp>
          <div className="glass relative mx-auto w-full max-w-[32.5rem] rounded-[2rem] p-6">
            <style>{`
              .india-map path { fill: var(--map-fill, #ece7dc); stroke: var(--map-stroke, #ffffff); stroke-width: 1.2; transition: fill .4s ease; }
              .india-map path:hover { fill: var(--map-hover, #e0d9ca); }
              .india-map path[data-id="${hp ? hp.st : "none"}"] { fill: rgba(244,194,91,.55); stroke: var(--map-stroke, #ffffff); }
            `}</style>
            <div ref={mapRef} className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
              {map}
              {pins.map((p, i) => {
                const on = i === hovered;
                const name = services.find((s) => s.id === p.svc)?.name ?? p.svc;
                return (
                  <motion.button
                    key={`${p.name}-${i}`}
                    type="button"
                    aria-label={`${p.name}: ${name}`}
                    onPointerEnter={() => setHovered(i)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setHovered(i)}
                    onBlur={() => setHovered(null)}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${(p.x / W) * 100}%`,
                      top: `${(p.y / H) * 100}%`,
                      zIndex: on ? 20 : pulse === i ? 15 : 10,
                    }}
                    initial={{ scale: 0, opacity: 0, y: -14 }}
                    animate={shown ? { scale: 1, opacity: 1, y: 0 } : { scale: 0, opacity: 0, y: -14 }}
                    transition={{ type: "spring", stiffness: 420, damping: 16, delay: i * POP_STAGGER }}
                  >
                    <motion.span
                      className="block"
                      animate={pulse === i && !on ? { scale: [1, 1.5, 1], y: [0, -5, 0] } : { scale: 1, y: 0 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                    >
                    <span
                      className={`keep-light relative flex items-center justify-center rounded-full border-2 border-white shadow-md transition-all duration-300 ${
                        on ? "h-7 w-7 bg-white text-ink" : "h-5 w-5 bg-gold text-ink"
                      }`}
                    >
                      {on && (
                        <span
                          className="absolute inset-0 rounded-full bg-gold/60"
                          style={{ animation: "ping-soft 1.4s ease-out infinite" }}
                        />
                      )}
                      <span className="relative flex">
                        <ServiceIcon id={p.svc} className={on ? "h-3.5 w-3.5" : "h-2.5 w-2.5"} />
                      </span>
                    </span>
                    </motion.span>
                  </motion.button>
                );
              })}
              <AnimatePresence>
                {hp && hovered !== null && (
                  <motion.div
                    key={hovered}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute z-30 -translate-x-1/2"
                    style={{ left: `${(hp.x / W) * 100}%`, top: `${(hp.y / H) * 100}%`, marginTop: -64 }}
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap rounded-2xl bg-ink px-3 py-2 text-[11px] text-white shadow-lg">
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      <span>
                        <span className="block font-semibold">{hp.name}</span>
                        <span className="block text-white/60">
                          {hp.state} · {hoverService?.name}
                        </span>
                      </span>
                      <span className="text-gold">
                        <ServiceIcon id={hp.svc} className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4 text-xs text-ink/50">
              <span>
                <span className="font-semibold text-ink">6</span> professions
              </span>
              <span>
                <span className="font-semibold text-ink">{places.length}</span> launch cities
              </span>
              <span>
                <span className="font-semibold text-ink">1</span> app
              </span>
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-ink/35">Cities shown are planned launch locations.</p>
        </FadeUp>
      </div>
    </section>
  );
}
