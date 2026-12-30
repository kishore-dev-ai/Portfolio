# Release Notes

## Unreleased — Hero Portrait & Outer Halo Refresh (2026-12-30)

**Base commit:** `de76bc5` (`feat: refresh portfolio with premium themes`)  
**Package version:** `1.0.0` (unchanged)  
**Scope:** Hero visual replacement, image optimization, and outer-halo animation fix.

### Summary

Replaced the abstract glass-orbit hero artwork with an optimized cutout portrait of Krishore Kumar Vasudevan using the **Clean Aperture + Outer Halo** layout—keeping the portrait completely unobstructed while preserving live orbital motion around the glass frame in both Emerald Luxe (dark) and Ivory Editorial (light) themes.

### What Changed

- **Hero portrait swap** (`components/portfolio-client.tsx`)
  - Replaced `asset("/images/hero-orbit-optimized.webp")` with `asset("/images/Krishore_prof_BGRM-optimized.webp")`.
  - Updated image `alt` text to `"Portrait of Krishore Kumar Vasudevan wearing a navy blazer and white shirt"`.
  - Removed the `KV.` monogram overlay (`.profile-monogram`) so the face and attire remain unobstructed.
  - Retained the existing `SYSTEMS PROFILE` / `KV — 001` card chrome, `BUILDING IN PROGRESS` chip, orbit tags (`DATA SYSTEMS`, `APPLIED AI`), and `FOCUS: Data platforms · AI systems` footer.
- **Image optimization** (`public/images/Krishore_prof_BGRM-optimized.webp`)
  - Generated from `public/images/Krishore_prof_BGRM.png` using `sharp`: cropped empty top headroom (`y=0..250`) and lower legs including the bottom-right sparkle watermark (`y=1850..2688`), resized from `1512 × 2688` to `1040 × 1100` (2× Retina for the `520px` max card width), and encoded as transparent WebP (`quality: 90`, `alphaQuality: 95`, `effort: 6`).
  - **File size:** `6,285,440 bytes` (`5.99 MB`) → `101,666 bytes` (`99.3 KB`), a **98.4% reduction** versus the raw PNG master.
  - **Trade-off note:** Compared with the previous abstract `hero-orbit-optimized.webp` (`27.1 KB`), the real portrait adds ~`72.2 KB` to the LCP image payload (acceptable for a photorealistic transparent portrait, still unoptimized by Next.js static export since `images: { unoptimized: true }`).
- **Studio framing, themes & outer halo** (`app/globals.css`)
  - Added theme-aware radial studio backdrops and subtle masked dot-grid texture behind the cutout in Emerald Luxe (dark) and Ivory Editorial (light) so the dark navy blazer separates cleanly from the card surface.
  - Set portrait `opacity: 1`, `object-position: 50% 6%`, and subtle `drop-shadow` for depth; limited `.profile-art-shade` to the bottom edge so skin tones and shirt contrast stay clean while keeping the status chip legible.
  - Adjusted responsive `.profile-art` heights (`440px` ≥1200px, `390px` desktop, `340px` tablet, `clamp(300px, 78vw, 390px)` mobile, `310px` ≤420px) and corresponding `.hero-visual` min-heights.
  - Removed unused `.profile-monogram` CSS rules.
  - Enhanced the rotating conic-gradient border beam on `.profile-panel::before` (`1.5px`, `8s` spin).
  - Fixed off-center transform drift on `.hero-ring-one` and `.hero-ring-two` (`top: 50%; left: 50%` with matching `translate(-50%, -50%)` keyframes), increased outer-ring contrast for dark and light themes, added glowing orbiting spark nodes, adjusted speeds from `68s`/`82s` to `16s`/`22s`, and re-enabled gentle float on `.orbit-tag` pills.
  - Preserved `prefers-reduced-motion` handling.

### Diff Summary

- **Tracked files modified:** `2` (`components/portfolio-client.tsx`: +1/-1, `app/globals.css`: +38/-23)
- **Total tracked delta:** `39 insertions(+), 24 deletions(-)`
- **New runtime asset:** `public/images/Krishore_prof_BGRM-optimized.webp` (`99.3 KB`)

### Verification Status

| Check | Status | Evidence / Gap |
| :--- | :--- | :--- |
| TypeScript (`npm.cmd run typecheck`) | **Passed** | `tsc --noEmit` exited with code `0` |
| Dev server (`npm.cmd run dev`) | **Running** | Ready on `http://127.0.0.1:3000` (Next.js `16.5.1`, webpack) |
| Production static export (`npm.cmd run build`) | **Not run** | Pending before release/deploy |
| Automated browser visual check | **Not run** | Chrome remote debugging was unavailable (`DevToolsActivePort` not found) |
| Manual dark/light & mobile viewport QA | **Pending** | Recommended prior to tagging release |

### Pre-Commit / Release Risks & Gaps

1. **Large untracked source PNGs:** `public/images/Krishore_prof.png` (~`7.0 MB`) and `public/images/Krishore_prof_BGRM.png` (`5.99 MB`) are untracked in `public/images/`. If committed and deployed with `output: "export"`, GitHub Pages will copy both into `out/images/` even though only `Krishore_prof_BGRM-optimized.webp` is referenced. Move originals outside `public/` (e.g., `assets/`) or gitignore them before committing.
2. **Untracked `.agents/` directory:** Contains local BMad skill files (including custom agent renames); decide intentionally whether to commit separately or exclude from this release.
3. **Unused legacy hero asset:** `public/images/hero-orbit-optimized.webp` and `public/images/hero-orbit.jpg` remain in `public/images/` and are no longer referenced in `components/portfolio-client.tsx`; remove or archive once confident you won't revert.
4. **Release metadata:** No git tag or `package.json` version bump has been applied yet.

### Rollback Plan

Restore `components/portfolio-client.tsx` and `app/globals.css` to `de76bc5` (`git checkout de76bc5 -- components/portfolio-client.tsx app/globals.css`) and remove `public/images/Krishore_prof_BGRM-optimized.webp`.
