import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Nav from "@/components/Nav";
import Backdrop from "@/components/fx/Backdrop";
import Cursor from "@/components/fx/Cursor";
import ScrollProgress from "@/components/fx/ScrollProgress";
import SmoothScroll from "@/components/fx/SmoothScroll";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import Trust from "@/components/sections/Trust";
import Across from "@/components/sections/Across";
import IndiaMapSvg from "@/components/sections/IndiaMapSvg";
import Pros from "@/components/sections/Pros";
import Cta from "@/components/sections/Cta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    locale: "en_IN",
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage],
  },
};

/** Structured data: who runs the site. Only facts that are visible on the page. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: `${SITE.url}/`,
      logo: `${SITE.url}/brand/apple-icon.png`,
      email: SITE.email,
      address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: "IN" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: `${SITE.url}/`,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SmoothScroll />
      <Backdrop />
      <ScrollProgress />
      <Cursor />
      <Nav />
      <main className="relative overflow-x-clip">
        <Hero />
        <Marquee />
        <Services />
        <HowItWorks />
        <Trust />
        <Across map={<IndiaMapSvg />} />
        <Pros />
        <Cta />
      </main>
    </>
  );
}
