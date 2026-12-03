import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and conditions | Artist Now",
  description: "The terms for using the Artist Now app and website to find, book and pay creative professionals in India.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  const email = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <LegalPage title="Terms and conditions" updated="1 December 2026">
      <p>
        These terms apply to the Artist Now mobile app and the website artistnow.in (together, &ldquo;Artist Now&rdquo;), run by{" "}
        {SITE.legalName} in {SITE.city}, India. By creating an account, making a booking or offering your services on Artist Now,
        you agree to these terms, our <Link href="/privacy">privacy policy</Link> and our <Link href="/cookies">cookie policy</Link>.
      </p>

      <h2>1. Who can use Artist Now</h2>
      <p>You must be at least 18 years old and able to enter a binding contract under Indian law.</p>

      <h2>2. What Artist Now does</h2>
      <p>
        Artist Now is a marketplace. It helps customers find and book independent professionals: photographers, makeup artists,
        hairstylists, costume stylists, video editors and content creators. The professional, not Artist Now, provides the service.
        Professionals are independent and are not our employees or agents.
      </p>

      <h2>3. Your account</h2>
      <ul>
        <li>Give accurate details and keep them up to date.</li>
        <li>Keep your login and one-time passwords private. You are responsible for activity on your account.</li>
        <li>Tell us straight away if you think someone else has used your account.</li>
      </ul>

      <h2>4. Verification</h2>
      <p>
        We check professionals&apos; identity and sample work before showing the verified badge. Verification lowers risk but is
        not a guarantee of quality, safety or results.
      </p>

      <h2>5. Bookings</h2>
      <ul>
        <li>A booking request becomes a confirmed booking once the professional accepts it and payment succeeds.</li>
        <li>The service, date, time, place and total price are shown before you pay. Check them carefully.</li>
        <li>Customers must give a correct address and a safe place to work. Professionals must arrive on time and deliver the service described.</li>
      </ul>

      <h2>6. Prices, fees and payment</h2>
      <ul>
        <li>Professionals set their own prices. Any platform fee and taxes are shown before you pay.</li>
        <li>
          Payments are processed by Cashfree Payments India Private Limited. We do not see or store your full card, UPI PIN or
          bank login details.
        </li>
        <li>Pay only through Artist Now. Payments made outside the app are not covered by our refund or support process.</li>
      </ul>

      <h2>7. Cancellations and refunds</h2>
      <ul>
        <li>You can cancel free of charge before the professional accepts your request.</li>
        <li>After acceptance, the cancellation window and any charge are shown in the app at the time of booking.</li>
        <li>If a professional cancels or does not turn up, you get a full refund.</li>
        <li>
          Approved refunds go back to the original payment method, usually within 5–7 working days, depending on your bank or
          payment provider.
        </li>
        <li>To raise a problem with a completed booking, contact us within 48 hours of the booking time.</li>
      </ul>

      <h2>8. Professionals</h2>
      <ul>
        <li>You are responsible for your work, your conduct, any licences you need and your own taxes.</li>
        <li>Only upload work you created or have the right to share.</li>
        <li>Payouts are made through Cashfree Payments to the bank account you provide, after our fees are deducted.</li>
      </ul>

      <h2>9. Reviews and content</h2>
      <p>
        Reviews must be honest and based on a real booking. You keep ownership of the photos, videos and text you upload, and you
        allow us to show them on Artist Now and in our promotion of the service. We may remove content that breaks these terms.
      </p>

      <h2>10. What you must not do</h2>
      <ul>
        <li>Harass, threaten or discriminate against anyone.</li>
        <li>Post false, misleading or unlawful content, or use someone else&apos;s identity or work.</li>
        <li>Disrupt, scrape or reverse-engineer the app or website, or create accounts automatically.</li>
      </ul>

      <h2>11. Suspension</h2>
      <p>We may suspend or close accounts that break these terms or put other people at risk. You can close your account at any time.</p>

      <h2>12. Liability</h2>
      <p>
        The service a professional provides is their responsibility. To the extent the law allows, Artist Now is not liable for
        indirect or consequential losses, and our total liability for any booking is limited to the fees you paid to Artist Now for
        that booking. Nothing here limits rights you have under the Consumer Protection Act, 2019.
      </p>

      <h2>13. Changes to these terms</h2>
      <p>We may update these terms. We will show the new date above and tell you in the app if a change is significant.</p>

      <h2>14. Law and disputes</h2>
      <p>These terms are governed by the laws of India. Courts in {SITE.city}, Telangana have jurisdiction.</p>

      <h2>15. Grievance officer and contact</h2>
      <p>
        For questions, complaints or grievances, contact our Grievance Officer at {email}. We acknowledge complaints within 24 hours
        and aim to resolve them within 15 days.
      </p>

      <h2>16. Credits</h2>
      <p>
        The India map is based on{" "}
        <a href="https://github.com/VictorCazanave/svg-maps" target="_blank" rel="noopener noreferrer">
          svg-maps
        </a>{" "}
        by Victor Cazanave, licensed under CC BY 4.0.
      </p>
    </LegalPage>
  );
}
