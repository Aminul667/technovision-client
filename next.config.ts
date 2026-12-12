import type { NextConfig } from "next";

// Public domain of the Cloudflare R2 bucket (e.g. "media.example.com"), so
// next/image can optimise uploaded media.
const r2Hostname = process.env.R2_PUBLIC_HOSTNAME;

const nextConfig: NextConfig = {
  // No large serverActions bodySizeLimit needed: files upload straight from
  // the browser to R2; server actions only carry small JSON.
  experimental: {
    // The optimizer gives up on an upstream image after 7s by default. Many
    // uploaded images are 1.5–2.5 MB PNGs, and a cold page load fetches a
    // dozen at once from R2, which can exceed that ("upstream image response
    // timed out" / 504). Optimised results are cached, so this only affects
    // the first request for each image size.
    imgOptTimeoutInSeconds: 30,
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
        hostname: "plus.unsplash.com",
      },
      // Legacy media uploaded before the move to R2.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      ...(r2Hostname
        ? [{ protocol: "https" as const, hostname: r2Hostname }]
        : []),
      {
        protocol: "https",
        hostname: "www.startech.com.bd",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/auth/:path*",
        destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/:path*`,
      },
      // The shopping assistant chat is called from the browser (not a server
      // action) so the backend's per-IP rate limit sees each customer's IP
      // instead of every request sharing the Next server's.
      {
        source: "/api/v1/assistant/:path*",
        destination: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/assistant/:path*`,
      },
    ];
  },
};

export default nextConfig;
