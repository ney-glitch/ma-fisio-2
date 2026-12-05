import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Banco provisório (Unsplash) na seção de recursos, até chegarem as fotos reais.
    remotePatterns: [new URL("https://images.unsplash.com/**")],
  },
};

export default nextConfig;
