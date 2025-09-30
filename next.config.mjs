/**
 * Next.js Configuration
 *
 * This configuration file sets up:
 * - Environment variable loading with dotenv-safe
 * - Bundle analysis with @next/bundle-analyzer
 * - Security headers for production
 * - Performance optimizations
 * - Image handling and caching
 * - Package transpilation for custom modules
 * - Experimental features for better performance
 */

/** @type {import('next').NextConfig} */

import { config } from "dotenv-safe";
import withBundleAnalyzer from "@next/bundle-analyzer";

// Load environment variables with safety checks
config({
  allowEmptyValues: true,
});

// ============================================================================
// SECURITY HEADERS CONFIGURATION
// ============================================================================
/**
 * Security headers to protect against common web vulnerabilities
 * These headers are applied when ENABLE_SECURITY_HEADERS=true
 *
 * Note: 'unsafe-inline' is added for Next.js compatibility.
 * For production, consider implementing nonce-based CSP for better security.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; img-src 'self' staging-headless-backend.printxpand.tech data: https://www.facebook.com; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.gstatic.com https://www.google.com https://connect.facebook.net https://googleads.g.doubleclick.net; style-src 'self' 'unsafe-inline'; font-src 'self' data:; frame-src 'self' https://dev-headless-backend.printxpand.net https://staging-headless-backend.printxpand.tech https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://www.googletagmanager.com; connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://www.google.com https://connect.facebook.net https://googleads.g.doubleclick.net https://www.googleadservices.com;",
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

// ============================================================================
// CACHE HEADERS CONFIGURATION
// ============================================================================
/**
 * Cache control headers for different asset types
 * - Static assets: 1 year cache (immutable)
 * - HTML/API: No cache (must revalidate)
 * - Fonts: 1 year cache
 * - Images: 1 year cache
 */
const CACHE_HEADERS = {
  // Static assets that rarely change (JS, CSS, images)
  STATIC_ASSETS: {
    key: "Cache-Control",
    value: "public, max-age=31536000, immutable",
  },
  // HTML and API responses that need fresh content
  DYNAMIC_CONTENT: {
    key: "Cache-Control",
    value: "public, max-age=0, must-revalidate",
  },
  // Content type headers for proper MIME handling
  CSS_CONTENT_TYPE: {
    key: "Content-Type",
    value: "text/css",
  },
  JS_CONTENT_TYPE: {
    key: "Content-Type",
    value: "application/javascript",
  },
};

// ============================================================================
// PACKAGE CONFIGURATION
// ============================================================================
/**
 * Packages that need transpilation for compatibility
 * Organized by category for better maintainability
 */
const TRANSPILE_PACKAGES = [
  // Custom internal packages
  "headless-ui-components",
  "headless-api-wrapper",
  "headless-analytics-scripts",
  "headless-api-wrapper-types",

  // External packages that may need transpilation
  "nextjs-toploader",
  "swiper",
  "lodash",
];

/**
 * Packages to optimize for better tree-shaking and bundle size
 * These packages have many exports and benefit from import optimization
 */
const OPTIMIZE_PACKAGES = [
  // UI Component Libraries
  "@radix-ui/react-accordion",
  "@radix-ui/react-alert-dialog",
  "@radix-ui/react-checkbox",
  "@radix-ui/react-dialog",
  "@radix-ui/react-dropdown-menu",
  "@radix-ui/react-icons",
  "@radix-ui/react-menubar",
  "@radix-ui/react-radio-group",
  "@radix-ui/react-slider",
  "@radix-ui/react-tabs",

  // Utility Libraries
  "lodash",
  "swiper",

  // Form Libraries
  "react-hook-form",
  "@hookform/resolvers",
  "zod",

  // Next.js and React packages
  "nextjs-toploader",
  "hoist-non-react-statics",

  // Database and caching
  "redis",

  // Custom internal packages
  "headless-ui-components",
  "headless-api-wrapper",
  "headless-analytics-scripts",
  "headless-api-wrapper-types",
];

// ============================================================================
// MAIN NEXT.JS CONFIGURATION
// ============================================================================
const nextConfig = {
  // ============================================================================
  // BUILD CONFIGURATION
  // ============================================================================
  output: "standalone", // Enable standalone output for Docker deployments
  compress: true, // Enable gzip compression for better performance
  poweredByHeader: false, // Remove X-Powered-By header for security

  // ============================================================================
  // PACKAGE CONFIGURATION
  // ============================================================================
  serverExternalPackages: ["sharp"], // External packages for server components
  transpilePackages: TRANSPILE_PACKAGES,

  // ============================================================================
  // EXPERIMENTAL FEATURES
  // ============================================================================
  experimental: {
    // Server Actions configuration
    serverActions: {
      bodySizeLimit: "10mb", // Allow larger payloads for file uploads
    },

    // CSS optimization
    cssChunking: "strict", // Better CSS code splitting

    // Package import optimization for better tree-shaking
    optimizePackageImports: OPTIMIZE_PACKAGES,

    // React Compiler for automatic optimizations
    reactCompiler: true,

    // Use Lightning CSS for faster CSS processing
    useLightningcss: true,

    // Web Vitals attribution for performance monitoring
    webVitalsAttribution: ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"],

    // Use cache for faster development
    useCache: true,
  },

  // ============================================================================
  // IMAGE CONFIGURATION
  // ============================================================================
  images: {
    formats: ["image/webp", "image/avif"], // Add AVIF support for better compression
    dangerouslyAllowSVG: true, // Allow SVG images (use with caution)
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840], // Optimized device sizes for mobile
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384], // Common image sizes
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // Allow all HTTPS domains
      },
      {
        protocol: "http",
        hostname: "**", // Allow all HTTP domains (development only)
      },
    ],
  },

  // ============================================================================
  // HEADERS CONFIGURATION
  // ============================================================================
  async headers() {
    const headers = [
      // Static assets - long-term caching
      {
        source: "/_next/static/(.*)",
        headers: [CACHE_HEADERS.STATIC_ASSETS],
      },
      {
        source: "/_next/image(.*)",
        headers: [CACHE_HEADERS.STATIC_ASSETS],
      },

      // Font files - long-term caching
      {
        source: "/(.*\\.woff2?)",
        headers: [CACHE_HEADERS.STATIC_ASSETS],
      },
      {
        source: "/(.*\\.ttf)",
        headers: [CACHE_HEADERS.STATIC_ASSETS],
      },
      {
        source: "/(.*\\.eot)",
        headers: [CACHE_HEADERS.STATIC_ASSETS],
      },

      // CSS files - long-term caching with proper content type
      {
        source: "/(.*\\.css)",
        headers: [CACHE_HEADERS.STATIC_ASSETS, CACHE_HEADERS.CSS_CONTENT_TYPE],
      },

      // JavaScript files - long-term caching with proper content type
      {
        source: "/(.*\\.js)",
        headers: [CACHE_HEADERS.STATIC_ASSETS, CACHE_HEADERS.JS_CONTENT_TYPE],
      },

      // HTML and API responses - no caching
      {
        source: "/(.*)",
        headers: [
          CACHE_HEADERS.DYNAMIC_CONTENT,
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];

    // Add security headers if enabled
    if (process.env.ENABLE_SECURITY_HEADERS === "true") {
      headers.push({
        source: "/(.*)",
        headers: securityHeaders,
      });
    }

    return headers;
  },

  // ============================================================================
  // DEVELOPMENT CONFIGURATION
  // ============================================================================
  allowedDevOrigins:
    process.env.NEXT_PUBLIC_ALLOWED_DEV_ORIGINS?.split(",") || [],
};

// ============================================================================
// BUNDLE ANALYZER CONFIGURATION
// ============================================================================
/**
 * Bundle analyzer integration
 * Enable with NEXT_PUBLIC_ANALYZE=true environment variable
 */
export default withBundleAnalyzer({
  enabled: process.env.NEXT_PUBLIC_ANALYZE === "true",
})(nextConfig);
