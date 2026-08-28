# Surya Kiran Challagulla — Portfolio

A single-page portfolio built with **Next.js 14 (App Router)**, **TypeScript**, and **Framer Motion**.
Statically exported, so it deploys to GitHub Pages (or Vercel, Netlify, S3 — anything that serves files).

---

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build a static site

```bash
npm run build        # writes the site to ./out
```

---

## Deploy to GitHub Pages

### Option A — automatic (recommended)

1. Create a repo named `portfolio` and push this project to it.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. The included workflow (`.github/workflows/deploy.yml`) builds and publishes.

Your site lands at `https://<your-username>.github.io/portfolio/`.

> The workflow sets `NEXT_PUBLIC_BASE_PATH=/portfolio` automatically from the repo name.
> If you name the repo `<your-username>.github.io` instead, delete the `NEXT_PUBLIC_BASE_PATH`
> line from the workflow so the site is served from the domain root.

### Option B — manual

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
# then publish the ./out folder to the gh-pages branch
```

### Deploying to Vercel

Import the repo, accept the defaults, and **remove** `NEXT_PUBLIC_BASE_PATH`. Nothing else to configure.

---

## Editing your content

Almost everything lives in one file: **`lib/content.ts`**.

| What                         | Where                                        |
| ---------------------------- | -------------------------------------------- |
| Name, role, email, socials   | `PROFILE`                                    |
| Hero statements              | `STATEMENTS`                                 |
| Stats under "The philosophy" | `STATS`                                      |
| Degrees                      | `EDUCATION`                                  |
| "Currently" list             | `CURRENTLY`                                  |
| Jobs                         | `EXPERIENCE`                                 |
| Projects                     | `PROJECTS`                                   |
| Scrolling skills ticker      | `MARQUEE`                                    |
| Skills tabs                  | `SKILLS`                                     |

Prose that is baked into components (the philosophy paragraph, section intros) lives in
`components/Identity.tsx`, `components/Experience.tsx`, `components/Projects.tsx`, and
`components/Skills.tsx`.

### Replace the photo

Drop a square image at `public/portrait.jpg` (1000×1000 works well).

### Replace the résumé

Drop a PDF at `public/Surya-Kiran-Challagulla-Resume.pdf`, or rename it and update the
`asset(...)` path in `components/Identity.tsx`.

### Project links

Each project in `PROJECTS` currently points at your GitHub profile. Swap `href` for the
individual repository URLs when you're ready.

### Change the accent colour

One line in `app/globals.css`:

```css
--accent: #22d3ee;        /* electric cyan */
```

Update `--accent-soft` and `--accent-line` to match (they're the same hue at 14% and 35% alpha).

---

## Project structure

```
app/
  layout.tsx        fonts, metadata
  page.tsx          section order
  globals.css       the entire design system
components/
  Ambient.tsx       grid, glow, and grain layers
  Nav.tsx           sticky header
  Hud.tsx           coordinates + live clock corners
  Hero.tsx          name, role, portrait
  Statements.tsx    the two opening statements
  Identity.tsx      philosophy, stats, education, "currently"
  Experience.tsx    job timeline
  Projects.tsx      project cards
  Marquee.tsx       scrolling skills ticker
  Skills.tsx        tabbed "technical orbit"
  Contact.tsx       closing call to action
  Reveal.tsx        scroll-into-view animation wrapper
lib/
  content.ts        all of your data
  asset.ts          basePath-aware public/ paths
```

---

## Note on the current role

Your résumé lists Oct 2024 – Present without a company, so `Mr. Cooper` is used in
`lib/content.ts` → `EXPERIENCE[0].company`. Change it there if it should read differently.
