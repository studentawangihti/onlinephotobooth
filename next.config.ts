import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  allowedDevOrigins: [
    'photobooth.awgverse.site',
    '*.awgverse.site',
  ],
};

export default nextConfig;
