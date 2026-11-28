import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  basePath: "/MYSTRO--INTERNET",
  images: { unoptimized: true }
};

export default nextConfig;
