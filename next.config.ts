import type { NextConfig } from "next";

// PREVIEW_EXPORT=1 builds a static copy into out/ for previewing; Vercel ignores it.
const staticExport = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(staticExport ? { output: "export", distDir: ".next-export" } : {}),
};

export default nextConfig;
