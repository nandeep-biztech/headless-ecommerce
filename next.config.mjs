/** @type {import('next').NextConfig} */

import { config } from "dotenv-safe";
config({
  allowEmptyValues: true,
});

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: (
      process.env.NEXT_PUBLIC_CONTENT_SECURITY_POLICY || "default-src 'self'"
    ).replace(/\s{2,}/g, " "),
  },
  {
    key: "X-Frame-Options",
    value: process.env.NEXT_PUBLIC_X_FRAME_OPTIONS || "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: process.env.NEXT_PUBLIC_X_CONTENT_TYPE_OPTIONS || "nosniff",
  },
  {
    key: "Referrer-Policy",
    value:
      process.env.NEXT_PUBLIC_REFERRER_POLICY ||
      "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value:
      process.env.NEXT_PUBLIC_PERMISSIONS_POLICY ||
      "geolocation=(), microphone=()",
  },
];

const nextConfig = {
  output: "standalone",
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  async headers() {
    return process.env.ENABLE_SECURITY_HEADERS === "true"
      ? [{ source: "/(.*)", headers: securityHeaders }]
      : [];
  },
  allowedDevOrigins: process.env.NEXT_ALLOWED_DEV_ORIGINS.split(","),
};

export default nextConfig;
