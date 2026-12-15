/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // /studio was renamed to /about; Ventures now live on /work.
    return [
      { source: "/studio", destination: "/about", permanent: true },
      { source: "/ventures", destination: "/work#products", permanent: false },
    ];
  },
};

export default nextConfig;
