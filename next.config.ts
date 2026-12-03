import type { NextConfig } from "next";

/**
 * Nettstedet bygges som rene, statiske filer (mappen `out/`) og publiseres
 * på GitHub Pages. Ingen server trengs.
 *
 * NEXT_PUBLIC_BASE_PATH settes automatisk av publiseringsjobben når siden
 * ligger under en undermappe (f.eks. brukernavn.github.io/ivansoft). Med eget
 * domene er den tom.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
