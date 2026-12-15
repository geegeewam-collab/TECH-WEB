/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Work and Ventures are sections on /about; /studio was renamed to /about.
    return [
      { source: "/studio", destination: "/about", permanent: true },
      { source: "/work", destination: "/about#work", permanent: false },
      {
        source: "/ventures",
        destination: "/about#ventures",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
