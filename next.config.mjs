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
      // The first sample card. Real cards live on tap.geegee.co.ke.
      { source: "/c/:code", has: [{ type: "host", value: "nfly\\..*" }], destination: "/demo#card", permanent: false },
      { source: "/solutions", has: [{ type: "host", value: "nfly\\..*" }], destination: "/smart-sales", permanent: false },
      { source: "/nfly/solutions", destination: "/nfly/smart-sales", permanent: false },
      { source: "/nfly/c/:code", destination: "/nfly/demo#card", permanent: false },
    ];
  },
  async rewrites() {
    // nfly.geegee.co.ke/demo: a single static page with made-up data.
    return [{ source: "/nfly/demo", destination: "/nfly/demo.html" }];
  },
};

export default nextConfig;
