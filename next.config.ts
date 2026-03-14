/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ tell Turbopack the correct project root
  turbopack: {
    root: __dirname,
  },

  // Fix E: This configuration allows Next.js to load images from the Sanity CDN.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};

module.exports = nextConfig;