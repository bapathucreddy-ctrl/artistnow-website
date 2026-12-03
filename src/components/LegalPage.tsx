import Link from "next/link";
import type { ReactNode } from "react";
import { brand } from "@/lib/site";

/** Plain, readable layout for the privacy, terms and contact pages. */
export default function LegalPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12">
      <Link href="/" aria-label="Artist Now home" className="inline-block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={brand("logo-horizontal")} alt="Artist Now" className="h-7 w-auto" />
      </Link>
      <h1 className="mt-10 text-4xl font-semibold tracking-tight">{title}</h1>
      {updated && <p className="mt-2 text-sm text-ink/50">Last updated: {updated}</p>}
      <div className="mt-8 space-y-4 leading-relaxed text-ink/75 [&_a]:underline [&_h2]:pt-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
      <nav className="mt-12 flex gap-4 border-t border-ink/10 pt-6 text-sm text-ink/55">
        <Link href="/">Home</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/cookies">Cookies</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </main>
  );
}
