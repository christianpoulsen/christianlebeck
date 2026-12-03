import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is a single page. Send links to retired pages to it.
  async redirects() {
    return [
      "/contact",
      "/about",
      "/dashboard",
      "/articles",
      "/articles/:uid",
      "/projects/:uid",
    ].map((source) => ({ source, destination: "/", permanent: true }));
  },
};

export default nextConfig;
