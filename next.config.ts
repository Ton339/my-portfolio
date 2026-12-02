import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Lets a phone open the dev server through a Cloudflare quick tunnel
  allowedDevOrigins: ["*.trycloudflare.com"],
};

export default nextConfig;
