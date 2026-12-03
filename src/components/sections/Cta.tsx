"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import Magnetic from "../fx/Magnetic";
import { Bolt } from "../fx/Reveal";
import { saveSignup, type Role } from "@/lib/earlyAccess";
import { trackSignup } from "@/lib/analytics";
import { SITE, brand } from "@/lib/site";

/** Returns the number as digits with an optional leading +, adding +91 to a 10-digit Indian mobile. Null if invalid. */
function normalisePhone(input: string) {
  const n = input.replace(/[\s\-().]/g, "");
  if (/^[6-9]\d{9}$/.test(n)) return `+91${n}`;
  return /^\+?\d{10,15}$/.test(n) ? n : null;
}

export default function Cta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [80, 40]);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [role, setRole] = useState<Role | null>(null);
  const [needRole, setNeedRole] = useState(false);
  const [badPhone, setBadPhone] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    if (!role) {
      setNeedRole(true);
      return;
    }
    const data = new FormData(e.currentTarget);
    // Hidden field that people never see; bots tend to fill it in.
    if (data.get("website")) return;
    const phone = normalisePhone(String(data.get("phone")));
    if (!phone) {
      setBadPhone(true);
      return;
    }
    setBadPhone(false);
    setStatus("sending");
    saveSignup(String(data.get("email")), phone, role).then(
      () => {
        setStatus("done");
        trackSignup(role);
      },
      () => setStatus("error"),
    );
  }

  return (
    <section id="cta" ref={ref} className="relative px-3 pb-6 pt-12 md:px-5">
      <motion.div
        style={{ scale, borderRadius: radius }}
        className="dark-scope relative mx-auto max-w-6xl overflow-hidden bg-ink px-6 py-20 text-center shadow-[0_40px_120px_-40px_rgba(6,6,8,.6)] md:py-28"
      >
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/artistnow-symbol-dark.svg" alt="" className="mx-auto h-14 w-auto" style={{ animation: "float-y 4s ease-in-out infinite" }} />
          <h2 className="mt-8 text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-8xl">
            Your artist.{" "}
            <br />
            <span className="text-gold-grad font-serif font-normal italic">Right now.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-white/60">Join the early list and be first to book when we launch.</p>

          <p id="role-label" className="mt-8 text-xs uppercase tracking-[0.2em] text-white/50">I am joining as</p>
          <div
            role="group"
            aria-labelledby="role-label"
            className={`glass relative mx-auto mt-3 inline-grid grid-cols-2 rounded-full p-1 ${needRole ? "ring-2 ring-gold" : ""}`}
          >
            {role && (
              <motion.span
                className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white/20"
                initial={false}
                animate={{ x: role === "customer" ? 0 : "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
              />
            )}
            {(["customer", "pro"] as const).map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={role === r}
                disabled={status === "sending" || status === "done"}
                onClick={() => {
                  setRole(r);
                  setNeedRole(false);
                }}
                className="relative px-3 py-2 text-xs sm:px-5 sm:text-sm"
              >
                {r === "customer" ? "I'm looking for a service" : "I'm a professional"}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {status !== "done" ? (
              <motion.form
                key="form"
                exit={{ opacity: 0, scale: 0.9 }}
                onSubmit={submit}
                className="glass mx-auto mt-5 flex max-w-md flex-col gap-2 rounded-3xl p-2 text-left"
              >
                <input
                  type="tel"
                  name="phone"
                  required
                  maxLength={20}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Phone number"
                  aria-label="Phone number"
                  aria-invalid={badPhone}
                  onChange={() => setBadPhone(false)}
                  className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/35 focus:bg-white/10"
                />
                <input
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="you@email.com"
                  aria-label="Email"
                  className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/35 focus:bg-white/10"
                />
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                <Magnetic strength={0.2}>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="shimmer flex w-full items-center justify-center gap-1.5 rounded-2xl bg-gold px-5 py-3 text-sm font-semibold text-black disabled:opacity-60"
                  >
                    <span className="shimmer-bar" />
                    {status === "sending" ? "Saving…" : "Join"} <Bolt className="h-3.5 w-3.5" />
                  </button>
                </Magnetic>
              </motion.form>
            ) : (
              <motion.div
                key="ok"
                role="status"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-black"
              >
                <Bolt className="h-4 w-4" /> You&apos;re on the list as {role === "pro" ? "a professional" : "a customer"}.
              </motion.div>
            )}
          </AnimatePresence>
          <div aria-live="polite" className="mt-3 text-sm text-gold">
            {badPhone && <p>Please enter a valid phone number, for example 98765 43210.</p>}
            {needRole && <p>Please choose &ldquo;I&apos;m looking for a service&rdquo; or &ldquo;I&apos;m a professional&rdquo;.</p>}
            {status === "error" && (
              <p>
                We couldn&apos;t save that. Please try again or email {SITE.email}.
              </p>
            )}
          </div>
          <p className="mt-2 text-[11px] text-white/40">
            By joining, you agree that we may email or call you about Artist Now.{" "}
            <Link href="/privacy" className="underline">Privacy policy</Link>
          </p>
        </div>
      </motion.div>

      <footer className="mx-auto mt-16 max-w-6xl px-3 text-sm">
        <div className="grid grid-cols-2 gap-10 border-t border-ink/10 pt-12 sm:grid-cols-3 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brand("logo-horizontal")} alt="Artist Now" className="h-6 w-auto" />
            <p className="mt-4 max-w-xs text-ink/55">
              Discover and book verified creative professionals for your occasions and projects.
            </p>
          </div>
          {[
            {
              h: "Services",
              l: ["Photography", "Makeup", "Hairstyling", "Costume styling", "Video editing", "Content creation"].map((t) => [t, "#services"]),
            },
            {
              h: "Product",
              l: [
                ["How it works", "#how"],
                ["Verification", "#trust"],
                ["Early access", "#cta"],
              ],
            },
            {
              h: "Professionals",
              l: [
                ["Why join", "#pros"],
                ["Apply to join", "#cta"],
              ],
            },
          ].map((c) => (
            <div key={c.h}>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">{c.h}</div>
              <ul className="mt-4 space-y-2.5">
                {c.l.map(([t, h]) => (
                  <li key={t}>
                    <a href={h} className="text-ink/55 transition-colors hover:text-ink">
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/10 py-6 text-xs text-ink/45 md:flex-row">
          <span className="flex flex-wrap justify-center gap-x-3 gap-y-1">
            <span>
              © {new Date().getFullYear()}{" "}
              <a href="https://thevivahastories.com" target="_blank" rel="noopener noreferrer" className="font-medium text-ink/70 underline-offset-4 hover:text-ink hover:underline">Vivaha Stories</a>
              . All rights reserved.
            </span>
            <span>
              Powered by{" "}
              <a href="https://cclabs.space" target="_blank" rel="noopener noreferrer" className="font-medium text-ink/70 underline-offset-4 hover:text-ink hover:underline">CC Creative Labs</a>
            </span>
          </span>
          <span className="flex flex-wrap justify-center gap-x-3">
            <Link href="/terms" className="hover:text-ink">Terms</Link>
            <Link href="/privacy" className="hover:text-ink">Privacy</Link>
            <Link href="/cookies" className="hover:text-ink">Cookies</Link>
            <Link href="/contact" className="hover:text-ink">Contact</Link>          </span>
        </div>
      </footer>
    </section>
  );
}
