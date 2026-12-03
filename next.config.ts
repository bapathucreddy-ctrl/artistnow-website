import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to ./out for Firebase Hosting.
  output: "export",
  // Static hosting has no image optimisation server; serve the images as-is.
  images: { unoptimized: true },
};

export default nextConfig;
