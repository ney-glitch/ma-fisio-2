import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Banco provisório (Unsplash) na seção de recursos, até chegarem as fotos reais.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**", search: "?auto=format&fit=crop&w=1200&q=75" }],
  },
};

export default nextConfig;
