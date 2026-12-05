import type { NextConfig } from "next";

// PREVIEW_EXPORT=1 builds a static copy into out/ for previewing; Vercel ignores it.
const staticExport = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Safe, static-site security headers. A script CSP is left out on purpose: Next.js inlines
  // scripts, so it needs per-request nonces to be meaningful and could break the hero.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
    ];
  },
  ...(staticExport ? { output: "export", distDir: ".next-export" } : {}),
};

export default nextConfig;
