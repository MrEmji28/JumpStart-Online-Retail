/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  webpack: (config) => {
    // Handle paths with special characters
    config.resolve.symlinks = false;
    return config;
  },
};

module.exports = nextConfig;
