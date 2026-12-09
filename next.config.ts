import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static output — `next build` writes plain HTML/CSS/JS into `out/`,
  // which can be dropped on any host with no Node process running.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
