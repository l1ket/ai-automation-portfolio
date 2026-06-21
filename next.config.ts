import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repoBasePath = "/ai-automation-portfolio";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isGitHubPages
    ? {
        output: "export",
        basePath: repoBasePath,
        images: {
          unoptimized: true,
        },
      }
    : {}),
};

export default nextConfig;
