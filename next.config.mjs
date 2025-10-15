/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/api/auth/:path*",
        destination: "http://localhost:4001/api/auth/:path*",
      },
      {
        source: "/api/tickets/:path*",
        destination: "http://localhost:4002/api/tickets/:path*",
      },
      {
        source: "/api/orders/:path*",
        destination: "http://localhost:4003/api/orders/:path*",
      },
      {
        source: "/api/payments/:path*",
        destination: "http://localhost:4004/api/payments/:path*",
      },
    ];
  },
};

export default nextConfig;
