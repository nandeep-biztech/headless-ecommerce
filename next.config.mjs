/** @type {import('next').NextConfig} */

import { config } from "dotenv-safe";
import withBundleAnalyzer from "@next/bundle-analyzer";

config({
  allowEmptyValues: true,
});

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: (
      process.env.CONTENT_SECURITY_POLICY || "default-src 'self'"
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
    cssChunking: "strict",
  },
  webpack(config) {
    config.optimization.splitChunks = {
      chunks: "all",
      minSize: 20000,
      maxSize: 70000,
    };
    return config;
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
    const performanceHeaders = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
    ];

    const imageHeaders = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
    ];

    const fontHeaders = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
    ];

    const headers = [
      {
        source: "/_next/static/(.*)",
        headers: performanceHeaders,
      },
      {
        source: "/_next/image(.*)",
        headers: imageHeaders,
      },
      {
        source: "/(.*\\.woff2?)",
        headers: fontHeaders,
      },
      {
        source: "/(.*\\.ttf)",
        headers: fontHeaders,
      },
      {
        source: "/(.*\\.eot)",
        headers: fontHeaders,
      },
    ];

    if (process.env.ENABLE_SECURITY_HEADERS === "true") {
      headers.push({ source: "/(.*)", headers: securityHeaders });
    }

    return headers;
  },
  allowedDevOrigins: process.env.NEXT_PUBLIC_ALLOWED_DEV_ORIGINS.split(","),
};

// Wrap with bundle analyzer - enabled by default
export default withBundleAnalyzer({
  enabled: process.env.NEXT_PUBLIC_ANALYZE === "true",
})(nextConfig);
