"use client";

import { AnimatePresence, motion, useInView, useMotionValue, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Home, MapPin, Pause, Play, RotateCcw, Star } from "lucide-react";
import { Eyebrow, SplitText, Bolt, FadeUp } from "../fx/Reveal";
import { artists, services, type Artist } from "@/lib/data";
import { ServiceIcon } from "@/lib/icons";
import VerifiedTick from "../fx/VerifiedTick";

const steps = [
  { t: "Choose a service", d: "Pick what you need" },
  { t: "Discover nearby", d: "Verified pros around you" },
  { t: "Review portfolio", d: "See their real work" },
  { t: "Pick a time", d: "Live availability" },
  { t: "Share the plan", d: "Occasion and place" },
  { t: "Review total", d: "Clear pricing" },
  { t: "Confirmed", d: "Booked in minutes" },
];
/** How long the demo stays on each step (ms). The script below spends exactly this per step. */
const DUR = [2000, 2300, 2600, 2400, 2300, 2200, 3600];
const occasions = ["Wedding", "Party", "Festival", "Shoot", "Content", "Event"];
const loopOrder = ["makeup", "photography", "hair", "costume", "video", "content"];
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function days() {
  const now = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const t = new Date(now);
    t.setDate(now.getDate() + i);
    return { d: i === 0 ? "Today" : t.toLocaleDateString("en-IN", { weekday: "short" }), n: t.getDate(), key: t.toDateString() };
  });
}

/** Ripple + fingertip shown where the demo "taps". */
function Tap({ on }: { on: boolean }) {
  return (
    <AnimatePresence>
      {on && (
        <>
          <motion.span
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] ring-2 ring-gold"
            initial={{ opacity: 0.9, scale: 0.96 }}
            animate={{ opacity: 0, scale: 1.06 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          />
          <motion.span
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 shadow-[0_0_0_6px_rgba(255,255,255,.18)]"
            initial={{ scale: 1.4, opacity: 0 }}
            animate={{ scale: 0.8, opacity: 1 }}
            exit={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        </>
      )}
    </AnimatePresence>
  );
}

function StepBar({ progress, active }: { progress: MotionValue<number>; active: boolean }) {
  const width = useTransform(progress, (v) => `${Math.min(100, v * 100)}%`);
  return (
    <span className="mt-2 block h-[2px] w-full overflow-hidden rounded-full bg-ink/10">
      {active && <motion.span className="block h-full bg-ink" style={{ width }} />}
    </span>
  );
}

export default function Booking() {
  const root = useRef<HTMLElement>(null);
  const inView = useInView(root, { amount: 0.35 });

  const [step, setStep] = useState(0);
  const [service, setService] = useState<string | null>(null);
  const [artist, setArtist] = useState<Artist | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [occasion, setOccasion] = useState<string | null>(null);
  const [where, setWhere] = useState<"home" | "studio">("home");
  const [tap, setTap] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [dayList, setDayList] = useState<ReturnType<typeof days>>([]);
  const [runKey, setRunKey] = useState(0);
  const startWith = useRef<string | null>(null);

  const progress = useMotionValue(0);
  const paused = useRef(false);
  useEffect(() => {
    paused.current = !playing || !inView;
  }, [playing, inView]);

  useEffect(() => setDayList(days()), []);

  /** Restart the demo (optionally starting with a given service). */
  const restart = useCallback((svc?: string) => {
    startWith.current = svc ?? null;
    setPlaying(true);
    setRunKey((k) => k + 1);
  }, []);

  // Other sections ("Find", "Try booking …") can start the demo on a chosen service.
  useEffect(() => {
    const pick = (e: Event) => restart((e as CustomEvent<string>).detail);
    addEventListener("an:pick", pick);
    return () => removeEventListener("an:pick", pick);
  }, [restart]);

  // The scripted demo. Pauses when off-screen or paused; cancels on restart/unmount.
  useEffect(() => {
    let alive = true;
    let elapsed = 0;
    let stepIndex = 0;
    const days7 = days();

    const wait = (ms: number) =>
      new Promise<void>((resolve, reject) => {
        let left = ms;
        let last = performance.now();
        const tick = () => {
          if (!alive) return reject(new Error("cancelled"));
          const now = performance.now();
          const dt = now - last;
          last = now;
          if (!paused.current && !document.hidden) {
            left -= dt;
            elapsed += dt;
            progress.set(elapsed / DUR[stepIndex]);
          }
          if (left <= 0) resolve();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });

    const press = async (key: string, ms = 450) => {
      setTap(key);
      await wait(ms);
      setTap(null);
    };
    const goTo = (n: number) => {
      stepIndex = n;
      elapsed = 0;
      progress.set(0);
      setStep(n);
    };

    const run = async () => {
      let loop = Math.max(0, loopOrder.indexOf(startWith.current ?? ""));
      for (;;) {
        const svc = loopOrder[loop % loopOrder.length];
        const pool = artists.filter((a) => a.serviceId === svc);
        const a = pool[loop % pool.length];
        const d = days7[loop % 3];
        const s = a.slots[Math.min(1, a.slots.length - 1)];
        const occ = occasions[loop % occasions.length];

        setService(null);
        setArtist(null);
        setDay(null);
        setSlot(null);
        setOccasion(null);
        setWhere("home");
        goTo(0);

        // 0 · service  (2000)
        await wait(900);
        await press(`svc-${svc}`);
        setService(svc);
        await wait(250);
        await press("next", 400);
        goTo(1);
        // 1 · discover (2300)
        await wait(1200);
        await press(`artist-${a.name}`);
        setArtist(a);
        await wait(250);
        await press("next", 400);
        goTo(2);
        // 2 · portfolio (2600)
        await wait(2200);
        await press("next", 400);
        goTo(3);
        // 3 · time (2400)
        await wait(600);
        await press(`day-${d.key}`, 400);
        setDay(d.key);
        await wait(250);
        await press(`slot-${s}`, 400);
        setSlot(s);
        await wait(350);
        await press("next", 400);
        goTo(4);
        // 4 · details (2300)
        await wait(600);
        await press(`occ-${occ}`, 400);
        setOccasion(occ);
        await wait(250);
        const w = loop % 2 ? "studio" : "home";
        await press(`where-${w}`, 400);
        setWhere(w);
        await wait(250);
        await press("next", 400);
        goTo(5);
        // 5 · review (2200)
        await wait(1700);
        await press("next", 500);
        goTo(6);
        // 6 · confirmed (3600)
        await wait(3600);
        loop++;
      }
    };
    run().catch(() => {});
    return () => {
      alive = false;
    };
  }, [runKey, progress]);

  const svc = services.find((s) => s.id === service);
  const list = artists.filter((a) => a.serviceId === service);
  const t = (k: string) => tap === k;

  return (
    <section id="how" ref={root} className="relative mx-auto overflow-x-clip max-w-6xl px-5 py-20 md:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div>
          <Eyebrow>How it works</Eyebrow>
          <SplitText as="h2" text="From search to booked, in minutes." className="mt-5 max-w-xl text-4xl font-semibold tracking-tight md:text-6xl" />
          <FadeUp delay={0.15}>
            <p className="mt-4 max-w-md text-ink/55">Watch a booking happen, step by step.</p>
          </FadeUp>

          <ol className="mt-10 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
            {steps.map((s, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <FadeUp key={s.t} delay={i * 0.05} y={20}>
                  <li
                    className={`flex items-center gap-4 rounded-2xl px-3 py-2.5 transition-all duration-500 ${active ? "glass" : ""}`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-all duration-500 ${
                        active
                          ? "scale-110 bg-ink text-gold shadow-[0_8px_24px_rgba(6,6,8,.3)]"
                          : done
                            ? "bg-ink/10 text-ink"
                            : "border border-ink/15 text-ink/40"
                      }`}
                    >
                      {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-medium transition-colors md:text-lg ${active ? "text-ink" : done ? "text-ink/70" : "text-ink/35"}`}>
                        {s.t}
                      </span>
                      <span className={`block text-xs transition-all duration-500 ${active ? "text-ink/50" : "text-ink/30"}`}>{s.d}</span>
                      <StepBar progress={progress} active={active} />
                    </span>
                  </li>
                </FadeUp>
              );
            })}
          </ol>

          <FadeUp delay={0.3}>
            <div className="mt-6 flex items-center gap-2">
              <button
                onClick={() => setPlaying((p) => !p)}
                className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm"
                aria-label={playing ? "Pause demo" : "Play demo"}
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? "Pause" : "Play"}
              </button>
              <button onClick={() => restart()} className="flex items-center gap-2 rounded-full px-4 py-2 text-sm text-ink/60 hover:text-ink">
                <RotateCcw className="h-3.5 w-3.5" /> Replay
              </button>
            </div>
          </FadeUp>
        </div>

        {/* Phone (auto-played, not interactive) */}
        <FadeUp delay={0.1} className="mx-auto">
          <div className="relative" aria-label="Animated booking demo" role="img">
            <div className="absolute -inset-10 -z-10 rounded-full bg-gold/25 blur-[90px]" />
            <div className="glass-strong pointer-events-none relative h-[40rem] w-[min(88vw,20.625rem)] select-none overflow-hidden rounded-[3rem] p-3 shadow-[0_40px_100px_-30px_rgba(6,6,8,.5)]">
              <div className="dark-scope relative flex h-full flex-col overflow-hidden rounded-[2.4rem] bg-[#0b0b10]">
                <div className="flex items-center justify-between px-6 pt-3 text-[11px] text-white/60">
                  <span>9:41</span>
                  <span className="h-5 w-20 rounded-full bg-black" />
                  <span>5G</span>
                </div>
                <div className="flex items-center justify-between px-5 pt-3 pb-2">
                  <span className={`text-sm text-white/60 ${step === 0 || step === 6 ? "invisible" : ""}`}>← Back</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/artistnow-logo-horizontal-dark.svg" alt="" className="h-4" />
                  <span className="text-xs text-white/40">{step + 1}/7</span>
                </div>
                <div className="mx-5 h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div className="h-full bg-gold" animate={{ width: `${((step + 1) / 7) * 100}%` }} />
                </div>

                <div className="relative flex-1 overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={step}
                      initial={{ x: 60, opacity: 0, filter: "blur(6px)" }}
                      animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
                      exit={{ x: -60, opacity: 0, filter: "blur(6px)" }}
                      transition={{ duration: 0.45, ease: [0.2, 0.75, 0.2, 1] }}
                      className="absolute inset-0 overflow-hidden px-5 pt-5 pb-28"
                    >
                      {step === 0 && (
                        <>
                          <h3 className="text-xl font-semibold">What do you need?</h3>
                          <div className="mt-4 grid grid-cols-2 gap-2.5">
                            {services.map((s) => (
                              <div
                                key={s.id}
                                className={`relative h-28 overflow-hidden rounded-2xl border transition-all duration-300 ${
                                  service === s.id ? "border-gold ring-2 ring-gold/40" : "border-white/10"
                                }`}
                              >
                                <Image src={s.cover} alt="" fill sizes="150px" className="object-cover opacity-70" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                                <span className="absolute bottom-2 left-2.5 flex items-center gap-1.5 text-sm font-medium">
                                  <ServiceIcon id={s.id} className="h-3.5 w-3.5" /> {s.name}
                                </span>
                                <Tap on={t(`svc-${s.id}`)} />
                              </div>
                            ))}
                          </div>
                        </>
                      )}

                      {step === 1 && svc && (
                        <>
                          <h3 className="text-xl font-semibold">{svc.name} near you</h3>
                          <div className="relative mt-4 h-28 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_50%,#1d1a26,#0b0b10)]">
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#fff2 1px,transparent 1px),linear-gradient(90deg,#fff2 1px,transparent 1px)", backgroundSize: "18px 18px" }} />
                            <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
                            <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" style={{ animation: "ping-soft 1.8s ease-out infinite" }} />
                            {list.map((a, i) => (
                              <motion.span
                                key={a.name}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2 + i * 0.15, type: "spring" }}
                                className="absolute h-7 w-7 overflow-hidden rounded-full border-2 border-white"
                                style={{ left: `${25 + i * 35}%`, top: `${25 + (i % 2) * 35}%` }}
                              >
                                <Image src={a.photo} alt="" fill sizes="28px" className="object-cover" />
                              </motion.span>
                            ))}
                          </div>
                          <div className="mt-3 space-y-2.5">
                            {list.map((a, i) => (
                              <motion.div
                                key={a.name}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.08 }}
                                className={`relative flex w-full items-center gap-3 rounded-2xl border p-2.5 transition-all ${
                                  artist?.name === a.name ? "border-gold bg-gold/10" : "border-white/10 bg-white/[.03]"
                                }`}
                              >
                                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                                  <Image src={a.photo} alt="" fill sizes="48px" className="object-cover" />
                                </span>
                                <span className="flex-1">
                                  <span className="flex items-center gap-1.5 text-sm font-medium">
                                    {a.name}
                                    <VerifiedTick className="h-4 w-4" />
                                  </span>
                                  <span className="block text-xs text-white/50">
                                    {a.role} · {a.distance}
                                  </span>
                                </span>
                                <span className="text-right text-xs">
                                  <span className="flex items-center justify-end gap-0.5 text-gold">
                                    <Star className="h-3 w-3 fill-current" /> {a.rating}
                                  </span>
                                  <span className="text-white/50">from {inr(a.from)}</span>
                                </span>
                                <Tap on={t(`artist-${a.name}`)} />
                              </motion.div>
                            ))}
                          </div>
                        </>
                      )}

                      {step === 2 && artist && svc && (
                        <>
                          <div className="flex items-center gap-3">
                            <span className="relative h-16 w-16 overflow-hidden rounded-2xl">
                              <Image src={artist.photo} alt="" fill sizes="64px" className="object-cover" />
                            </span>
                            <div>
                              <div className="text-lg font-semibold">{artist.name}</div>
                              <div className="text-xs text-white/50">
                                {artist.role} · {artist.distance}
                              </div>
                              <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#1d9bf0]/15 px-2 py-0.5 text-[10px] text-[#5ab8f5]">
                                <VerifiedTick className="h-3.5 w-3.5" /> Verified profile
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 text-[11px] uppercase tracking-widest text-white/40">Portfolio</div>
                          <div className="-mx-5 mt-2 overflow-hidden px-5">
                            <motion.div
                              className="flex gap-2"
                              initial={{ x: 0 }}
                              animate={{ x: -110 }}
                              transition={{ delay: 0.5, duration: 1.6, ease: "easeInOut" }}
                            >
                              {[artist.photo, ...svc.gallery.filter((g) => g !== artist.photo), svc.cover].map((g, i) => (
                                <motion.div
                                  key={g + i}
                                  initial={{ opacity: 0, x: 30 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.08 }}
                                  className="relative h-44 w-36 shrink-0 overflow-hidden rounded-2xl"
                                >
                                  <Image src={g} alt="" fill sizes="144px" className="object-cover" />
                                </motion.div>
                              ))}
                            </motion.div>
                          </div>
                          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                            {[
                              [String(artist.rating), "Rating"],
                              ["from " + inr(artist.from), "Price"],
                              [artist.distance, "Distance"],
                            ].map(([a, b]) => (
                              <div key={b} className="rounded-xl bg-white/5 py-2.5">
                                <div className="text-sm font-semibold">{a}</div>
                                <div className="text-[10px] text-white/40">{b}</div>
                              </div>
                            ))}
                          </div>
                          <div className="mt-3 rounded-xl bg-white/5 p-3 text-xs text-white/60">
                            Includes the core session. Any extras are shown before you pay.
                          </div>
                        </>
                      )}

                      {step === 3 && artist && (
                        <>
                          <h3 className="text-xl font-semibold">Pick a time</h3>
                          <div className="-mx-5 mt-4 flex gap-2 overflow-hidden px-5">
                            {dayList.map((d) => (
                              <div
                                key={d.key}
                                className={`relative flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border transition-all ${
                                  day === d.key ? "border-gold bg-gold text-black" : "border-white/10"
                                }`}
                              >
                                <span className="text-[10px] opacity-70">{d.d}</span>
                                <span className="text-lg font-semibold">{d.n}</span>
                                <Tap on={t(`day-${d.key}`)} />
                              </div>
                            ))}
                          </div>
                          <div className="mt-5 text-[11px] uppercase tracking-widest text-white/40">Available slots</div>
                          <div className="mt-2 grid grid-cols-3 gap-2">
                            {artist.slots.map((s, i) => (
                              <motion.div
                                key={s}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.06 }}
                                className={`relative rounded-xl border py-2.5 text-center text-sm transition-all ${
                                  slot === s ? "border-gold bg-gold/15 text-gold" : "border-white/10"
                                }`}
                              >
                                {s}
                                <Tap on={t(`slot-${s}`)} />
                              </motion.div>
                            ))}
                          </div>
                          <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-400/10 p-3 text-xs text-emerald-300">
                            <Bolt className="h-3.5 w-3.5" /> Same-day slots appear when available.
                          </div>
                        </>
                      )}

                      {step === 4 && (
                        <>
                          <h3 className="text-xl font-semibold">Tell them the plan</h3>
                          <div className="mt-4 text-[11px] uppercase tracking-widest text-white/40">Occasion</div>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {occasions.map((o) => (
                              <span
                                key={o}
                                className={`relative rounded-full border px-3.5 py-2 text-sm transition-all ${
                                  occasion === o ? "border-gold bg-gold text-black" : "border-white/10"
                                }`}
                              >
                                {o}
                                <Tap on={t(`occ-${o}`)} />
                              </span>
                            ))}
                          </div>
                          <div className="mt-5 text-[11px] uppercase tracking-widest text-white/40">Where</div>
                          <div className="relative mt-2 grid grid-cols-2 rounded-2xl bg-white/5 p-1">
                            <motion.span
                              className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-xl bg-white/15"
                              animate={{ x: where === "home" ? 0 : "100%" }}
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                            {(["home", "studio"] as const).map((w) => (
                              <span key={w} className="relative flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm">
                                {w === "home" ? <Home className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
                                {w === "home" ? "My place" : "Their studio"}
                                <Tap on={t(`where-${w}`)} />
                              </span>
                            ))}
                          </div>
                          <div className="mt-5 text-[11px] uppercase tracking-widest text-white/40">Notes</div>
                          <div className="mt-2 rounded-2xl border border-white/10 p-3 text-sm text-white/40">
                            Reference looks, colours, number of people…
                          </div>
                        </>
                      )}

                      {step === 5 && artist && svc && (
                        <>
                          <h3 className="text-xl font-semibold">Review</h3>
                          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/5 p-3">
                            <span className="relative h-12 w-12 overflow-hidden rounded-xl">
                              <Image src={artist.photo} alt="" fill sizes="48px" className="object-cover" />
                            </span>
                            <div className="text-sm">
                              <div className="font-medium">{artist.name}</div>
                              <div className="text-xs text-white/50">
                                {svc.name} · {occasion} · {slot}
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 space-y-2.5 text-sm">
                            {[
                              ["Service", inr(artist.from)],
                              ["Travel", where === "home" ? "If applicable" : "—"],
                              ["Platform fee", "Shown at launch"],
                            ].map(([a, b], i) => (
                              <motion.div
                                key={a}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + i * 0.08 }}
                                className="flex justify-between border-b border-white/5 pb-2.5"
                              >
                                <span className="text-white/50">{a}</span>
                                <span>{b}</span>
                              </motion.div>
                            ))}
                            <div className="flex justify-between pt-1 text-base font-semibold">
                              <span>Total</span>
                              <span className="text-gold">{inr(artist.from)}+</span>
                            </div>
                          </div>
                          <p className="mt-3 text-[11px] text-white/35">The full total is always shown before you pay.</p>
                        </>
                      )}

                      {step === 6 && artist && (
                        <div className="flex h-full flex-col items-center justify-center pt-10 text-center">
                          <div className="relative">
                            <motion.div
                              className="absolute inset-0 rounded-full bg-gold"
                              initial={{ scale: 0.5, opacity: 0.8 }}
                              animate={{ scale: 3, opacity: 0 }}
                              transition={{ duration: 1.2, repeat: Infinity }}
                            />
                            <motion.div
                              className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gold text-black"
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: "spring", stiffness: 200, damping: 12 }}
                            >
                              <Bolt className="h-12 w-12" />
                            </motion.div>
                          </div>
                          {Array.from({ length: 14 }).map((_, i) => (
                            <motion.span
                              key={i}
                              className="absolute left-1/2 top-[40%] h-2 w-2 rounded-sm"
                              style={{ background: ["#f4c25b", "#ff5c8a", "#8b6cff", "#fff"][i % 4] }}
                              initial={{ x: 0, y: 0, opacity: 1 }}
                              animate={{
                                x: Math.cos((i / 14) * Math.PI * 2) * 130,
                                y: Math.sin((i / 14) * Math.PI * 2) * 130 + 40,
                                opacity: 0,
                                rotate: 360,
                              }}
                              transition={{ duration: 1.1, ease: "easeOut" }}
                            />
                          ))}
                          <motion.h3 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-8 text-2xl font-semibold">
                            You&apos;re booked
                          </motion.h3>
                          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-2 text-sm text-white/55">
                            {artist.name} · {slot}
                            <br />
                            Confirmation sent.
                          </motion.p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {step < 6 && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0b10] via-[#0b0b10] to-transparent px-5 pb-6 pt-8">
                    <div
                      className={`relative flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold transition-all duration-300 ${
                        [!!service, !!artist, true, !!slot, !!occasion, true][step] ? "bg-gold text-black" : "bg-white/10 text-white/30"
                      }`}
                    >
                      {step === 5 ? "Pay & confirm" : "Continue"} {step === 5 && <Bolt className="h-4 w-4" />}
                      <Tap on={t("next")} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-ink/40">Demo with sample profiles</p>
        </FadeUp>
      </div>
    </section>
  );
}
