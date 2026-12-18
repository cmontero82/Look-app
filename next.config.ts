import type { NextConfig } from "next";

/**
 * STATIC_DEMO=1 genera una demo estática (sin API) para GitHub Pages.
 * BASE_PATH es la subruta donde se publica (p. ej. /looks-app).
 */
const demoEstatica = process.env.STATIC_DEMO === "1";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(demoEstatica
    ? { output: "export", basePath, trailingSlash: true, images: { unoptimized: true } }
    : {
        images: { remotePatterns: [{ protocol: "https", hostname: "**.r2.cloudflarestorage.com" }] },
        // Las fotos del usuario nunca deben cachearse en CDNs públicas.
        async headers() {
          return [{ source: "/api/:path*", headers: [{ key: "Cache-Control", value: "private, no-store" }] }];
        },
      }),
};

export default nextConfig;
