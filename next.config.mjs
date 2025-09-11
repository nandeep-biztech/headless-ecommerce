/** @type {import('next').NextConfig} */

import { config } from "dotenv-safe";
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
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
    optimizePackageImports: ["@radix-ui/react-icons", "lodash"],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  // Webpack configuration (only for production builds)
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      // Optimize chunk splitting for better performance
      config.optimization.splitChunks = {
        chunks: "all",
        cacheGroups: {
          default: {
            minChunks: 2,
            priority: -20,
            reuseExistingChunk: true,
          },
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: "vendors",
            priority: -10,
            chunks: "all",
            maxSize: 244000, // 244KB
          },
          common: {
            name: "common",
            minChunks: 2,
            priority: -5,
            reuseExistingChunk: true,
            maxSize: 244000, // 244KB
          },
          // Separate analytics chunks
          analytics: {
            test: /[\\/]node_modules[\\/](headless-analytics-scripts|@radix-ui)[\\/]/,
            name: "analytics",
            priority: 10,
            chunks: "all",
            maxSize: 100000, // 100KB
          },
          // Separate UI component chunks
          ui: {
            test: /[\\/]src[\\/]components[\\/]/,
            name: "ui-components",
            priority: 5,
            chunks: "all",
            maxSize: 200000, // 200KB
          },
        },
      };
    }
    return config;
  },
  // Turbopack configuration (for development)
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
  images: {
    dangerouslyAllowSVG: true,
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year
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

export default nextConfig;
