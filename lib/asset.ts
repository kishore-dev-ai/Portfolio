/**
 * Prefix a file in /public with the GitHub Pages base path.
 * next/image and plain <a href> do not add basePath on their own.
 *   asset("/resume.pdf") -> "/Portfolio/resume.pdf" on GitHub Pages
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (path: string) => `${basePath}${path}`;
