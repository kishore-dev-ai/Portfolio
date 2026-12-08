# Krishore Kumar Vasudevan — Portfolio

A responsive Next.js portfolio for a senior data and AI engineer. The command-center design pairs a near-black glass interface with cyan/violet data motifs, an interactive skills map, project case studies, a curated local assistant, and a light theme.

## Run locally on Windows

The approved portable Node.js runtime is stored in `.tools/` in this Windows checkout and excluded from the source ZIP. If extracting the ZIP elsewhere, use a Node.js v26.14.0 LTS installation on `PATH` or supply a compatible runtime at the path below. From PowerShell at this project root:

```powershell
$nodeHome = Join-Path $PWD '.tools\nodejs\v26.14.0\node-v26.14.0-win-x64'
$env:PATH = "$nodeHome;$env:PATH"
$env:npm_config_cache = Join-Path $PWD '.node-setup\npm-cache'
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). Run `npm run typecheck` for TypeScript validation, `npm run build` for a production build, and `npm start` to serve the build locally.

### Build note

In this device session, Next.js returned `EPERM` while creating directories in its `.next` build output, including after a clean retry. TypeScript validation passes, and the dev server reports ready, but the production build and local HTTP response could not be verified here. The launcher does not change Windows permissions; retry `npm run build` on the target machine.

### Windows compiler fallback

This computer's Windows application-control policy blocks the native Next.js SWC addon. `scripts/run-next.cjs` selects the matching project-local WebAssembly compiler before invoking the Webpack bundler. It does not change security settings.

The portable runtime is Node.js v26.14.0; its [official release notes](https://nodejs.org/blog/release/v26.14.0) are available at nodejs.org. The Windows x64 archive's SHA-256 was verified as `3a86e25cddbf8d669289f91130c59ba6b0d4a0f4726a5a1d85f26ea50806920c`.

## Portfolio content

Update projects, engineering notes, skills, experience, and profile details in `components/portfolio-client.tsx`. The source résumé is served from `public/resume.pdf`. The assistant answers a curated set of local FAQ prompts; it does not call a remote LLM. No certification names are asserted because none were named in the résumé. Review the GitHub contact destination in the component and replace it with a personal profile URL if desired.


## Deploy to InstaBox

On the Linux VM, run `npm install` and `npm run build`, then start the production server with `npm run start:instabox`. That script binds Next.js to `0.0.0.0:1030`. Publish it with `instabox-port publish 1030 --name "Portfolio"` (or publish port 1030 in the machine's Ports tab). InstaBox ports are public by default, so anyone with the URL can access the portfolio; unpublish the port to remove the URL. If `instabox-port` is unavailable, use the official `instabox port setup <machine>` workflow. See InstaBox's [SSH guide](https://instabox.sh/docs/access/ssh), [public/private ports guide](https://instabox.sh/docs/access/ports), and [background command guide](https://instabox.sh/docs/machines/run-commands).
