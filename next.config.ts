import type { NextConfig } from "next";
import serviceRedirects from "./redirects.json";
const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }] },
  turbopack: { root: process.cwd() },
  async redirects() { return serviceRedirects; },
};
export default nextConfig;
