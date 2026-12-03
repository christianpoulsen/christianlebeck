/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async redirects() {
    // Retired pages: send old links to the home page.
    return [
      "/contact",
      "/about",
      "/dashboard",
      "/articles",
      "/articles/:uid",
    ].map((source) => ({ source, destination: "/", permanent: true }));
  },
};

module.exports = nextConfig;
