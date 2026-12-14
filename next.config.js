const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: ["aishyp.com", "*.aishyp.com", "localhost:7878", "127.0.0.1:7878"],
  onDemandEntries: {
    maxInactiveAge: 10 * 1000,
    pagesBufferLength: 1,
  },
  experimental: {
    optimizePackageImports: ["framer-motion", "gsap"],
  },
  serverExternalPackages: ["@prisma/client", "minio", "mongoose", "nodemailer"],
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.youtube.com",
      },
      {
        protocol: "https",
        hostname: "s3.vizta.in",
      },
      {
        protocol: "http",
        hostname: "s3.vizta.in",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.aishyp.com",
          },
        ],
        destination: "https://aishyp.com/:path*",
        permanent: true,
      },
      {
        source: "/app-integration",
        destination: "/mobile-app",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      {
        source: "/refund",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      {
        source: "/culture-at-aishyp",
        destination: "/culture",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
