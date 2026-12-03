import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us | Artist Now",
  description: "Contact Artist Now in Hyderabad about early access, bookings or joining as a professional.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const email = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <LegalPage title="Contact us">
      <p>Artist Now is getting ready to launch from {SITE.city}, India.</p>
      <h2>Email</h2>
      <p>{email}</p>
      <h2>What to write to us about</h2>
      <ul>
        <li>Early access for customers</li>
        <li>Joining as a creative professional</li>
        <li>Correcting or deleting your details</li>
      </ul>
    </LegalPage>
  );
}
