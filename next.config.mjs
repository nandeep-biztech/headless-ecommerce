/** @type {import('next').NextConfig} */

import { config } from 'dotenv-safe';
config({
  allowEmptyValues: true,
});

const nextConfig = {
    output: 'standalone',
};

export default nextConfig;
