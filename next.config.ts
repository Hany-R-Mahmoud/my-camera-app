import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  assetPrefix: "./",
  reactStrictMode: false, // Disable for Ionic compatibility

  // ❌ REMOVE THIS LINE - Not supported by Turbopack:
  // experimental: {
  //   esmExternals: "loose",
  // },
  basePath: "",
};

export default nextConfig;
