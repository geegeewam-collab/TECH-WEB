/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Work and Ventures are no longer separate pages — both live inside
    // Studio now. Individual case studies at /work/[slug] are untouched.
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
