/** @type {import('next').NextConfig} */

import { config } from "dotenv-safe";
config({
  allowEmptyValues: true,
});

const nextConfig = {
  output: "standalone",
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: process.env.API_URL.split("://")[0],
        hostname: new URL(process.env.API_URL).hostname,
      },
    ],
  },
};

export default nextConfig;
