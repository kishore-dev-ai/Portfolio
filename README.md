# Krishore Kumar Vasudevan — Portfolio

A responsive Next.js portfolio for a senior data and AI engineer: a near-black glass interface with cyan/violet data motifs, an interactive skills map, project case studies, a curated local assistant and a light theme.

**Live site:** https://kishore-dev-ai.github.io/Portfolio/

## Project structure

```
.
├── app/                     # Next.js App Router
│   ├── layout.tsx           # <html>, metadata, theme colour
│   ├── page.tsx             # Home page (renders the client component)
│   └── globals.css          # All styles (Tailwind v4 + custom CSS)
├── components/
│   └── portfolio-client.tsx # Every section + all content (projects, skills, experience)
├── lib/
│   └── asset.ts             # Adds the GitHub Pages base path to /public files
├── public/                  # Shipped as-is
│   ├── images/
│   └── resume.pdf
├── assets/originals/        # Full-size source images (not deployed)
├── docs/                    # Content and skills-map editing guides
├── scripts/run-next.cjs     # Next.js launcher (WASM compiler fallback on Windows)
└── .github/workflows/
    └── deploy.yml           # Builds and publishes to GitHub Pages
```

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://127.0.0.1:3000
npm run typecheck  # TypeScript check
npm run build      # static export to ./out
npm run preview    # serve ./out locally
```

## Deploy to GitHub Pages

Deployment is automatic: every push to `main` runs `.github/workflows/deploy.yml`, which builds a static export and publishes it.

One-time setup in the repository:

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. Push to `main` (or run the workflow from the **Actions** tab).

The site is served from `https://<user>.github.io/<repo>/`, so the workflow sets `NEXT_PUBLIC_BASE_PATH=/<repo>` at build time. When adding an image or file from `public/`, wrap its path in `asset()` so it gets that prefix:

```tsx
import { asset } from "@/lib/asset";
<Image src={asset("/images/new-project.jpg")} ... />
```

To use a custom domain or a `<user>.github.io` repository (served from the root), set `NEXT_PUBLIC_BASE_PATH` to an empty string in the workflow.

## Editing content

Projects, notes, skills, experience and profile details live in `components/portfolio-client.tsx`. See `docs/PORTFOLIO_CONTENT_GUIDE.md` and `docs/SKILLS_MAP_GUIDE.md` for a walkthrough. The assistant answers a curated set of local FAQ prompts; it does not call a remote LLM.

### Windows note

`scripts/run-next.cjs` switches to Next.js's WebAssembly compiler on Windows, for machines where application-control policy blocks the native SWC addon. On Linux and macOS (including GitHub Actions) it uses the native compiler.
