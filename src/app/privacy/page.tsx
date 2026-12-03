import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy | Artist Now",
  description: "What personal data the Artist Now app and website collect, why, who we share it with and your rights.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  const email = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <LegalPage title="Privacy policy" updated="1 December 2026">
      <p>
        This policy explains how {SITE.legalName} (&ldquo;Artist Now&rdquo;, &ldquo;we&rdquo;), based in {SITE.city}, India, handles
        personal data in the Artist Now app and on artistnow.in. We follow the Digital Personal Data Protection Act, 2023 and the
        Information Technology Act, 2000.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Account details:</strong> your name, phone number, email address and profile photo.</li>
        <li>
          <strong>Location:</strong> your precise location, only when you allow it, to show professionals near you, set the
          service address and show an artist&apos;s route to you. You can turn this off in your phone settings.
        </li>
        <li><strong>Bookings:</strong> the service, date, time, address, price and messages related to each booking.</li>
        <li>
          <strong>Payments:</strong> the payment status, amount and transaction reference from Cashfree Payments. We do not
          receive your full card number, UPI PIN or bank login.
        </li>
        <li>
          <strong>Professionals:</strong> identity documents for verification, your portfolio, services, prices, ratings and the
          bank details used for payouts.
        </li>
        <li><strong>Device and usage:</strong> device model, operating system, app version, IP address, crash reports and notification tokens.</li>
        <li><strong>Early access:</strong> your email, phone number and whether you are looking for a service or are a professional, if you sign up on the website.</li>
        <li>
          <strong>Website analytics:</strong> only if you accept analytics cookies, the pages you visit, your device and browser,
          approximate location and whether you completed an early-access signup.
        </li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To run your account and show you professionals near you.</li>
        <li>To create, manage and pay for bookings, including refunds.</li>
        <li>To verify professionals and keep customers and professionals safe.</li>
        <li>To send booking updates, support replies and, if you agree, news about Artist Now.</li>
        <li>To fix problems, prevent fraud and improve the app.</li>
        <li>To meet our legal and tax obligations.</li>
      </ul>

      <h2>Who we share it with</h2>
      <ul>
        <li>
          <strong>The other side of your booking:</strong> customers and professionals see each other&apos;s name, profile and
          the details needed for the booking, such as the service address.
        </li>
        <li><strong>Google Firebase:</strong> hosting, database, sign-in and notifications.</li>
        <li><strong>Google Analytics:</strong> website visit statistics, only if you accept analytics cookies.</li>
        <li><strong>Cashfree Payments:</strong> payments, refunds and payouts.</li>
        <li><strong>Mapbox:</strong> maps, address search and routes.</li>
        <li><strong>Authorities:</strong> when the law requires it.</li>
      </ul>
      <p>We do not sell your personal data.</p>

      <h2>Where it is stored and how long we keep it</h2>
      <p>
        Our providers may store data on servers in India or other countries, with security safeguards. We keep your data while your
        account is active and afterwards only as long as we need it for bookings, disputes, tax and legal requirements.
      </p>

      <h2>Your rights</h2>
      <ul>
        <li>See a summary of the personal data we hold about you.</li>
        <li>Correct or update it.</li>
        <li>Delete your account and data, except what we must keep by law.</li>
        <li>Withdraw consent, for example to location or marketing messages.</li>
        <li>Nominate someone to exercise these rights if you cannot.</li>
        <li>Raise a grievance with us, and then with the Data Protection Board of India.</li>
      </ul>
      <p>To use any of these rights, email {email}.</p>

      <h2>Children</h2>
      <p>Artist Now is for people aged 18 and over. We do not knowingly collect data from children.</p>

      <h2>Cookies</h2>
      <p>See our <Link href="/cookies">cookie policy</Link> for the cookies and similar storage we use.</p>

      <h2>Grievance officer</h2>
      <p>Contact our Grievance Officer at {email}. We acknowledge complaints within 24 hours and aim to resolve them within 15 days.</p>

      <h2>Changes</h2>
      <p>We will update this page and the date above if our practices change, and tell you in the app if a change is significant.</p>
    </LegalPage>
  );
}
