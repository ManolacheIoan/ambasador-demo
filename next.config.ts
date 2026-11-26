import type { NextConfig } from "next";

// BASE_PATH="/ambasador-demo" pe GitHub Pages; gol local.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
