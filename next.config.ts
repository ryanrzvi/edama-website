import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Disable Next.js telemetry as per project preference
  telemetry: false,
  turbopack: {
    // Use an absolute path for Turbopack. __dirname is the directory containing this
    // config file, which works both locally and on Vercel (no Windows‑specific path).
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
