/** Brand artwork for the current theme ("-light" files are drawn for light backgrounds, "-dark" for dark ones). */
export function brand(name: "logo-horizontal" | "symbol") {
  return `/brand/artistnow-${name}-${SITE.theme === "dark" ? "dark" : "light"}.svg`;
}

export const SITE = {
  url: "https://artistnow.in",
  name: "Artist Now",
  // Business that runs Artist Now, as named in the legal pages. Confirm the exact registered name.
  legalName: "The Vivaha Stories",
  // "light" is the original design (what is live). "dark" previews the site on a black background.
  theme: "light" as "light" | "dark",
  email: "artistnow.app@gmail.com",
  city: "Hyderabad",
  // Google Analytics 4 Measurement ID. Used only after the visitor accepts analytics cookies.
  gaId: "G-L2H91VYGYL",
  title: "Artist Now: Book Photographers & Makeup Artists in India",
  description:
    "Launching soon in India: book verified photographers, makeup artists, hairstylists, costume stylists, video editors and content creators.",
  ogImage: {
    url: "/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "Artist Now: verified creative professionals, near you",
  },
};
