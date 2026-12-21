/**
 * Static export for GitHub Pages.
 * The site is served from https://<user>.github.io/<repo>/, so every route and
 * asset needs the repo name as a prefix. The deploy workflow sets
 * NEXT_PUBLIC_BASE_PATH (e.g. "/Portfolio"); locally it stays empty.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }
};

export default nextConfig;
