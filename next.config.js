/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // The contact form was removed; send old links to the home page.
  async redirects() {
    return [{ source: "/contact", destination: "/", permanent: true }];
  },
  // async rewrites() {
  //   return [
  //     {
  //       source: "/articles",
  //       destination: "/",
  //     },
  //   ];
  // },
};

module.exports = nextConfig;
