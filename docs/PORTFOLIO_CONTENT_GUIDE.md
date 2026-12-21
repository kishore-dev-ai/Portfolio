# Portfolio content and project maintenance

This guide explains where visible portfolio content lives and how to edit it without changing the visual system accidentally. The primary content file is `components/portfolio-client.tsx`. Most page copy is written directly in its JSX; projects, skills, experience, field notes, and command-center metrics are stored in arrays near the top of that file.

## Files and commands

| Path | Purpose |
| --- | --- |
| `components/portfolio-client.tsx` | Hero, About/Bento cards, projects, skills, experience, field notes, assistant answers, contact links, and footer content. |
| `app/globals.css` | Theme variables, layout, typography, responsive rules, and visual treatments. |
| `app/layout.tsx` | Browser title, descriptions, Open Graph metadata, viewport theme color, and document language. |
| `app/page.tsx` | Home page entry point; it renders `PortfolioClient`. |
| `public/images/` | Images referenced by the page. Use a path beginning with `/images/` in `Image` or `img` source properties. |
| `public/resume.pdf` | Downloadable résumé. |
| `package.json` | Local development, typecheck, production build, and InstaBox start commands. |

From PowerShell at `C:\AI\Portfolio`, use the repository's portable Node runtime when it is present:

```powershell
$nodeHome = Join-Path $PWD '.tools\nodejs\v26.14.0\node-v26.14.0-win-x64'
$env:PATH = "$nodeHome;$env:PATH"
$env:npm_config_cache = Join-Path $PWD '.node-setup\npm-cache'
npm install
npm run dev
```

Open `http://127.0.0.1:3000`. Before sharing content changes, run:

```powershell
npm run typecheck
npm run build
```

`package.json` also defines `npm start` for a local production server and `npm run start:instabox` for the configured InstaBox port. Follow `README.md` for deployment details. Do not deploy unless a deployment is requested.

## Update the hero

The hero is the `<section id="home" className="hero page-width">` block in `components/portfolio-client.tsx`. Its status line, heading, short pitch, buttons, location, and years text are JSX rather than a content object.

Edit these elements:

- `.status-line`: role label above the heading.
- `<h1>`: title lines and positioning words.
- `.hero-lede`: one-sentence introduction.
- `.hero-actions`: project anchor and résumé download link.
- `.hero-meta`: location and experience line.
- `.profile-panel-bottom`: focus text on the visual profile card.

Before:

```tsx
<p className="hero-lede">Building intelligent data platforms, AI agents, and next-generation business solutions.</p>
```

After:

```tsx
<p className="hero-lede">Designing dependable lakehouse platforms and grounded AI workflows for enterprise teams.</p>
```

Keep the `<h1>` hierarchy and the `id="home"` anchor. If changing the résumé filename, update every résumé link described under Contact and Images.

## Update the About and Bento content

The About area begins at `<section id="about">`. The section eyebrow, heading, and intro are passed to `SectionIntro`. The narrative card text is inside `.about-card`; the data platform and graph artwork captions are in `.image-card-content` and `.graph-card-copy`. The platform list is rendered by `.stack-card`.

Before:

```tsx
<p>9+ years designing and delivering enterprise data solutions. Today, the work stretches from cloud-native platforms and business intelligence into AI agents and knowledge graphs.</p>
```

After:

```tsx
<p>I build governed cloud data products, then connect them to analytics and AI workflows that teams can operate.</p>
```

To add a Bento card, add a new `<article className="bento-card ...">` inside `.bento-grid` and choose an existing card class or create a new class in `app/globals.css`. The grid is 12 columns on desktop and changes at the mobile breakpoints. Check both layouts when adding cards. Keep images decorative unless their `alt` text conveys information a reader needs.

## Update Experience

Experience records are in the `roles` array in `components/portfolio-client.tsx`. Each entry currently requires `company`, `role`, `date`, `place`, `mark`, `summary`, `wins`, and `stack`. The page maps these entries to expandable journey cards.

Before:

```tsx
{
  company: "Transcentra FTS (Exela Technologies)", role: "Software Engineer", date: "NOV 2017 — NOV 2019", place: "India", mark: "TX",
  summary: "Early-career software and data engineering experience in billing and payments technology.",
  wins: ["Progressed into big-data engineering and enterprise pipeline delivery.", "Built a foundation across data integration, reporting and production support."],
  stack: ["Data Engineering", "ETL", "SQL", "Reporting"]
}
```

After changing a role, preserve the property names and array syntax. Add the newest role as the first entry if it should appear first. The open role is initially the first item (`openRole` is initialized to `0`). Update the fixed current-employer label in `.journey-current` separately when the current company changes.

For a new role, copy an object, change all eight values, and insert it in the desired position in `roles`. Use concise, verifiable achievements. Keep metrics and outcomes consistent with the résumé.

## Update Certifications

The certification card is a JSX placeholder inside `.credentials-card` under `<section id="about">`. It currently says that the supplied résumé does not name certifications. No certification data array exists.

When verified credentials become available, replace the placeholder content in that article. For example:

```tsx
<div className="credential-number">02</div>
<h3>Verified credentials</h3>
<p>Microsoft Certified: Azure Data Engineer Associate<br />Databricks Certified Data Engineer Professional</p>
```

Use only credential names and status that are confirmed. For a maintainable list, create a `certifications` array near `metrics` and render it with `.map()`. That is a source refactor; update the displayed card structure and test it after editing.

## Update Recognition

Recognition is also JSX, not an array. In the `.recognition-card` article, edit `.recognition-kicker`, the `<h3>`, supporting `<p>`, and `.recognition-foot`. The current content is H2R Star Performer of the Quarter, Q4 2022, Société Générale.

Before:

```tsx
<span className="recognition-kicker">H2R · Q4 2022</span>
<h3>Star Performer<br/>of the Quarter</h3>
<p>Recognition listed in the supplied résumé.</p>
<span className="recognition-foot">SOCIÉTÉ GÉNÉRALE</span>
```

After, using another confirmed award:

```tsx
<span className="recognition-kicker">ENGINEERING AWARD · 2025</span>
<h3>Platform Impact<br/>Award</h3>
<p>Recognized for a verified platform delivery outcome.</p>
<span className="recognition-foot">ORGANIZATION NAME</span>
```

Replace the example values with accurate details. If displaying multiple awards, add another card or migrate the card to an array and render it; do not overwrite unrelated recognition.

## Update Contact and résumé links

Contact content is in the `<section id="contact">` JSX in `components/portfolio-client.tsx`. Update the matching contact-card CTA and the EMAIL, LINKEDIN, GITHUB, and RÉSUMÉ rows. The project-detail modal also contains a `mailto:` link near the bottom of the file. Search the repository for the old email address before changing it so all destinations remain consistent.

Before:

```tsx
<a className="contact-link" href="mailto:vkrishorekumar@gmail.com">
  ...<b>vkrishorekumar@gmail.com</b>...
</a>
```

After:

```tsx
<a className="contact-link" href="mailto:hello@example.com">
  ...<b>hello@example.com</b>...
</a>
```

For external profiles, update both the `href` and the visible label. The current GitHub destination is a GitHub user-search URL, not a personal profile. Set `target="_blank"` and `rel="noreferrer"` on external links. Keep the résumé anchor pointed at `/resume.pdf` unless the file name changes.

## Replace images and the résumé

Images are in `public/images/`. Current files include `ai-agents.jpg`, `data-platform.jpg`, `hero-orbit-optimized.webp`, and `knowledge-graph.jpg` (the full-size hero original is kept in `assets/originals/` so it is not shipped with the site). Replace an image by copying the new asset into this folder and updating its source path in `components/portfolio-client.tsx`. The hero uses `/images/hero-orbit-optimized.webp`; About cards use `/images/data-platform.jpg` and `/images/knowledge-graph.jpg`; project data uses an image path on each record.

Example:

```tsx
image: "/images/new-case-study.webp",
```

The page uses Next.js `Image` with `fill`, so keep the existing containing element with `position: relative` and an explicit height. Use a descriptive `alt` for informative images; the project thumbnails currently use `alt=""` because they are decorative. Use appropriately sized, compressed WebP or JPEG assets, and verify the crop in desktop and mobile views.

To replace the résumé, overwrite `public/resume.pdf` with the updated PDF. Keep the same name so existing download links continue to work. If you rename it, update all `href="/resume.pdf"` references in the hero, credentials card, and contact section.

## Add or replace other page content

Field notes are stored in `notes` near the top of `components/portfolio-client.tsx`. Each record requires `tag`, `title`, `excerpt`, and `body`. The journal displays the first three visual slots with index-based artwork classes, so check the layout after adding more notes. The article is opened in a modal.

Command-center figures live in `metrics`. Each record requires `value`, `suffix`, `label`, and `detail`. `MetricCard` animates `value` and appends `suffix`; the current special case prefixes `€` when `value === 110`. If changing or removing that savings figure, update that rendering logic as well as the record. Keep each metric supported by a source résumé or project fact.

The assistant is a local scripted guide. Its answer branches are in `assistantReply()` and its initial greeting and quick prompts are in the assistant JSX. Update both the curated answers and prompts when project, experience, or credential details change. It does not call a remote AI service.

For metadata, edit `metadata.title`, `metadata.description`, Open Graph values, or `viewport.themeColor` in `app/layout.tsx`. The root page is `app/page.tsx`; it should continue to render `PortfolioClient`.

## Maintain selected projects

The project content is the `projects` array near the top of `components/portfolio-client.tsx`. The `Project` type immediately above it currently requires all of these fields:

| Field | Required now | Purpose |
| --- | --- | --- |
| `title` | Yes | Card heading, modal heading, and React key. Keep titles unique. |
| `category` | Yes | One of `"AI"`, `"DATA"`, or `"GRAPH"`; controls filter and displayed category label. |
| `image` | Yes | Public asset path such as `/images/ai-agents.jpg`. |
| `summary` | Yes | Short description shown on card and detail modal. |
| `impact` | Yes | Outcome sentence shown in the card and modal. |
| `stack` | Yes | Technology strings. The card shows up to four; the modal shows all. |
| `accent` | Yes | Added to the card class as `accent-${project.accent}`. No `.accent-*` color rules currently exist in `app/globals.css`, so this field has no distinct styling effect unless matching CSS is added. |

There are no optional project fields in the current TypeScript type. Omitting any field causes a type error. If a future field should be optional, mark it with `?` in `type Project` and make every corresponding render safe when its value is absent.

### Add a project

1. Copy an object inside `projects` and edit every required property.
2. Place the new object at the position where it should appear. The array is rendered in order when the filter is `ALL`; category filters preserve that relative order.
3. Choose a unique `title`. It is used as both the card key and modal selection identity.
4. Use exactly one category token: `AI`, `DATA`, or `GRAPH`. The UI labels them AI Engineering, Data Engineering, or Knowledge Graph. The filter buttons use the same tokens.
5. Put the image file in `public/images/`; set `image` to a leading-slash public path. `Image` reads this source in both card and detail modal.
6. Write a concise `summary`, a separate `impact`, and a `stack` array of strings. The card shows `stack.slice(0, 4)`; modal shows the full stack.
7. Set `accent` to a simple suffix string. At present it is a class hook only; add CSS for `.accent-<value>` in `app/globals.css` if it should change appearance.
8. Run `npm run typecheck`, then inspect the `ALL` and matching category filters and open the project modal.

Complete example (insert after a project object, with commas as shown):

```tsx
{
  title: "Lakehouse Data Quality Monitor",
  category: "DATA",
  image: "/images/data-platform.jpg",
  summary: "A monitoring layer that checks freshness, schema expectations and pipeline outcomes across curated lakehouse data.",
  impact: "Earlier visibility into data issues and more consistent operational follow-up.",
  stack: ["Databricks", "PySpark", "Delta Lake", "Azure Data Factory", "SQL"],
  accent: "blue"
},
```

For a project with a unique artwork, add its image to `public/images/` and use that filename. Do not use a local filesystem path such as `C:\\...` in `image`.

### Edit a project

Find the object by its `title` in `projects` and edit the property in place:

```tsx
{ title: "Old title", category: "DATA", image: "/images/data-platform.jpg", summary: "Old description.", impact: "Old outcome.", stack: ["SQL"], accent: "cyan" }
```

Change `title` to update the card and modal titles. Change `summary` to update the description on both surfaces. Change `impact` to update the impact block in both places. Replace or reorder entries in `stack` to update the technology chips; only the first four display on the card, but every value displays in the modal. Change `image` to switch both card and modal artwork. Keep a matching image file in `public/images/`.

`category` is also the filter key. Changing `DATA` to `AI` moves the project into the AI filter and changes its displayed label. Do not invent a new category token without updating the `Project` union, filter button list, and category-label expression in the project card.

### Remove a project

Delete only the complete object from the `projects` array, including its surrounding comma as appropriate. Do not delete `Project`, the `projects.map()` rendering, the filter controls, modal rendering, or shared images that another project or section still uses. Search the entire component for the title before removal because the assistant's curated `assistantReply()` can also mention project names. Update that answer if it has become inaccurate.

The card number is calculated from the object's current index in `projects`, so removing or reordering entries renumbers the visible cases automatically. The project toolbar currently contains the static text `CASES / 10`; update `10` near the project toolbar JSX when the intended total changes, or replace it with a dynamic count if projects will change often. Search skill-node `projects` descriptions separately if a removed project is mentioned there.

## Final content checks

After edits, run `npm run typecheck` and `npm run build`. In the running page, inspect the changed content in both dark and light themes, check narrow mobile width, and verify image paths, filter buttons, modal text, external URLs, and résumé downloads. Keep quantitative claims aligned with the résumé and the attribution or context shown next to them.
