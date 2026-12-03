import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie policy | Artist Now",
  description: "The cookies and similar storage the Artist Now app and website use, and how to control them.",
  alternates: { canonical: "/cookies" },
};

export default function Cookies() {
  const email = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <LegalPage title="Cookie policy" updated="1 December 2026">
      <p>
        Cookies are small files a website saves in your browser. Apps use similar storage on your phone. This page explains what
        Artist Now saves and why. For how we handle personal data in general, see our <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>What we use</h2>
      <ul>
        <li>
          <strong>Essential:</strong> keeps you signed in, protects your account and remembers settings such as light or dark mode.
          Artist Now does not work without these.
        </li>
        <li><strong>Firebase (Google):</strong> stores sign-in tokens and app data on your device so you stay logged in.</li>
        <li><strong>Cashfree Payments:</strong> sets cookies during checkout to process your payment and prevent fraud.</li>
        <li><strong>Mapbox:</strong> stores map data on your device so maps load faster.</li>
      </ul>

      <h2>Analytics (only if you accept)</h2>
      <p>
        If you choose &ldquo;Accept all&rdquo; on this website, we use Google Analytics to count visits, see which pages are used and
        count early-access signups. It sets cookies such as <strong>_ga</strong>. We do not send your email address or phone number to Google Analytics.
        If you choose &ldquo;Essential only&rdquo;, Google Analytics is not loaded.
      </p>

      <h2>What we do not use</h2>
      <p>
        We do not currently use advertising cookies. If we add advertising measurement, we will update this page and ask for your
        consent where the law requires it.
      </p>

      <h2>How to control them</h2>
      <ul>
        <li>To change your analytics choice, clear this website&apos;s data in your browser. The cookie notice will appear again.</li>
        <li>On the website, you can block or delete cookies in your browser settings. Blocking essential cookies may stop parts of the site from working.</li>
        <li>In the app, you can clear stored data in your phone&apos;s settings or by uninstalling the app.</li>
      </ul>

      <h2>Contact</h2>
      <p>Questions about cookies can be sent to {email}.</p>
    </LegalPage>
  );
}
