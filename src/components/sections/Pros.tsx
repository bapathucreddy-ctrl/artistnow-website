"use client";

import { Eyebrow, SplitText, FadeUp, Bolt } from "../fx/Reveal";
import TiltCard from "../fx/TiltCard";
import Magnetic from "../fx/Magnetic";
import { Images, MapPin, ClipboardList, Wallet } from "lucide-react";

const perks = [
  { icon: Images, t: "Show your work", d: "A visual portfolio" },
  { icon: MapPin, t: "Get found nearby", d: "On skill, not followers" },
  { icon: ClipboardList, t: "Clear requests", d: "Service, time, place, plan" },
  { icon: Wallet, t: "Clear earnings", d: "Fees shown up front" },
];

/** For professionals: why join, then a button down to the signup. */
export default function Pros() {
  return (
    <section id="pros" className="relative mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className="glass relative overflow-hidden rounded-[2.5rem] p-6 md:p-12">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/20 blur-[100px]" />
        <div className="relative">
          <Eyebrow>For professionals</Eyebrow>
          <SplitText as="h2" text="Turn your craft into steady bookings." className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl" />
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {perks.map((p, i) => (
              <FadeUp key={p.t} delay={i * 0.08} y={24}>
                <TiltCard max={12} className="h-full p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white">
                    <p.icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="mt-3 font-medium">{p.t}</div>
                  <div className="text-xs text-ink/50">{p.d}</div>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.3}>
            <Magnetic className="mt-8">
              <a href="#cta" className="shimmer inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white">
                <span className="shimmer-bar" />
                Join as a pro <Bolt className="h-4 w-4" />
              </a>
            </Magnetic>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
