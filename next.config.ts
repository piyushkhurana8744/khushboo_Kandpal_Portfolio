import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  devIndicators: false, // the floating "N" badge covered the phone menu; errors still show
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 88] },
  turbopack: { root: path.resolve(".") },
};

export default config;
