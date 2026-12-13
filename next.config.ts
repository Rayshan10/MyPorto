import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Supabase di jaringan ini di-resolve ke alamat NAT64 yang dianggap
    // "private IP" oleh Next, sehingga optimizer menolak gambarnya saat dev.
    // Di produksi hostname publik, jadi cukup diaktifkan di luar production.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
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
