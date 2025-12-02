import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  typescript: {
    ignoreBuildErrors: true,
  },

  reactStrictMode: false,

  eslint: {
    ignoreDuringBuilds: true,
  },

  webpack(config) {
    // Support importing .glb / .gltf files
    config.module.rules.push({
      test: /\.(glb|gltf)$/i,
      type: "asset/resource",
    });

    // Support images for lanyard texture
    config.module.rules.push({
      test: /\.(png|jpg|jpeg)$/i,
      type: "asset/resource",
    });

    return config;
  },
};

export default nextConfig;
