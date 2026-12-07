/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Work and Ventures are now sections on /studio rather than standalone pages.
    return [
      { source: "/work", destination: "/studio#work", permanent: false },
      {
        source: "/ventures",
        destination: "/studio#ventures",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
