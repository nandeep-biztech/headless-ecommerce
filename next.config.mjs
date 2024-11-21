/** @type {import('next').NextConfig} */

import { config } from "dotenv-safe";
config({
  allowEmptyValues: true,
});

const nextConfig = {
  output: "standalone",
  images: {
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
