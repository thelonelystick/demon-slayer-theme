/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep the live dev server's artifacts isolated from production build output.
  distDir: process.env.NEXT_BUILD_DIR || '.next',
};
export default nextConfig;
