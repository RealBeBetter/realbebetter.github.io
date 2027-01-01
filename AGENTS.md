# AGENTS.md — RealBeBetter Blog

Guide for AI agents (and humans) maintaining this repository. Read this before
changing anything. When this file and the code disagree, trust the code and fix
this file in the same commit.

## What this is

Personal blog of RealBeBetter (Real), live at https://realbebetter.github.io.
Migrated from VuePress 1.x to Astro in January 2027 with a custom
editorial / designer-style theme. Content is mostly Chinese technical notes
(Java, frameworks, databases, projects, daily journals) written since 2021.
The author mainly works with Go / Java backend and microservices and
specializes in AI development.

## Stack

- **Astro** (static output, no SSR adapter) + `@astrojs/sitemap`
- **Pagefind** for search (`npm run build` runs `astro build && pagefind --site dist`)
- Fonts via Fontsource: Newsreader Variable (serif display), Inter Variable
  (sans), IBM Plex Mono (labels/dates)
- Node 22 in CI; `npm ci` — always commit `package-lock.json` changes
- Deployment: GitHub Actions (`.github/workflows/deploy.yml`) →
  GitHub Pages. Push to `main` deploys. There is no `gh-pages` branch anymore.

## Commands

```bash
npm install        # first time
npm run dev        # local dev server
npm run build      # production build + search index (must pass before pushing)
npm run preview    # preview the built site
```

## Repository layout

```
src/
  content/posts/<dir>/<slug>.md   # all articles; URL = /posts/<dir>/<slug>/
  content.config.ts               # posts collection schema
  layouts/Base.astro              # page shell: header, footer, theme toggle
  components/                     # shared components (post rows, etc.)
  pages/                          # index, about, archive, search, 404,
                                  # categories/, tags/, posts/, rss.xml.ts
  styles/global.css               # design tokens + base styles
  lib.ts                          # helpers (slugify, date formatting)
public/
  docs/**                         # static redirect pages for legacy .html URLs
  favicon.svg, robots.txt
astro.config.mjs                  # site URL, sitemap, legacy redirects map
.github/workflows/deploy.yml      # Pages deployment (do not rename casually)
```

## Content rules

Frontmatter schema (see `src/content.config.ts`):

```yaml
---
title: "文章标题"
date: 2027-01-01
category: "Java"
tags: ["JVM", "GC"]
description: "One or two sentences, used in lists, RSS and meta tags."
---
```

- **Category** is a section, exactly one per post. Current sections:
  `Java`, `Framework`, `Database`, `Web`, `Project`, `Daily`,
  `Fundamentals`, `Cloud & Middleware`, `Tools & Misc`.
  Do not invent a new category for a single post; if a section would have
  fewer than ~3 posts, fold it into the closest existing one.
- **Tags** are fine-grained topics (e.g. `Spring Boot`, `Redis`, `JVM`),
  1–3 per post. Tags must not duplicate the category name. Prefer reusing an
  existing tag over creating a near-synonym (`Spring Boot` not `SpringBoot`).
  Tag names are English Title Case; well-known acronyms stay uppercase
  (JVM, GC, IO, ORM, HTML, CSS).
- The post's directory under `src/content/posts/` determines its URL and is
  historical; it does not have to match the category. **Never rename a post
  file or directory** without adding a redirect (see below) — old URLs are
  linked from search engines and other sites.
- Dates are the original writing dates. Do not bump a date for a typo fix.
- Article bodies are the author's own writing, including old posts that are
  dated or imperfect. Fix formatting/typos when asked; do not rewrite the
  author's voice or opinions unasked. Historical mentions inside article
  bodies (e.g. Gitee, old tools) stay as-is.
- Gitee is deprecated: never add it to navigation, About, or new content.

## Images and external links

- **No external image hotlinks.** Article images live in the separate
  `RealBeBetter/image` repository under `blog/` (WebP, max width 1600) and
  are referenced via jsDelivr:
  `https://cdn.jsdelivr.net/gh/RealBeBetter/image@master/blog/<name>.webp`
- To add an image: convert to WebP (quality ~82), commit it to
  `RealBeBetter/image` `blog/`, reference the jsDelivr URL. The migration
  script and manifest are in that repo under `blog/migration/`.
- Do not commit image binaries to this repository.
- External links: prefer https; strip tracking parameters
  (CSDN `spm=`, `utm_*`, `ops_request_misc`, etc.). Do not rewrite URLs
  inside code blocks, XML namespaces, or `localhost` examples.

## Legacy URLs and redirects

The VuePress-era URLs (`/docs/...`, `/timeline/`, old category/tag pages)
must keep working:

- Extensionless legacy paths are mapped in `redirects` in `astro.config.mjs`.
- Legacy `.html` paths are static redirect files under `public/docs/`.
- When renaming any page, category, or tag, add a redirect from the old path
  in the same commit. Never delete existing redirect entries.

## Design / style guide

Editorial, print-inspired. The reference mood is a well-set magazine index,
not a SaaS dashboard. Owner explicitly rejected generic dark-gradient +
card-grid blog themes — do not drift back toward them.

Tokens live in `src/styles/global.css` (`:root` and `html[data-theme="dark"]`):

- Paper `#faf7f1`, ink `#171410`, single vermilion accent `#bc3f16`
  (dark: paper `#131110`, accent `#e0653a`). One accent color only.
- Serif display (Newsreader, italic mixing) for headlines, one weight
  site-wide (`--serif-weight: 480`); do not introduce other serif weights; Chinese serif stack
  (Songti SC / Noto Serif SC) for Chinese headings; Inter/system Chinese sans
  for body; IBM Plex Mono for dates, numbers, and micro-labels.
- Hairline rules (`--hairline`) and numbered index rows instead of cards.
  No drop shadows, no gradient banners, no pill tags, no emoji icons,
  no wallpaper/hero images.
- Generous whitespace, asymmetric grid, left-aligned editorial layout.
  Vertical Chinese text (「有一分热 · 发一分光」) and the `R.` typographic
  monogram are signature elements — keep them.
- Light/dark follows the system with a manual toggle (`data-theme`).
  Every new component must work in both themes using the CSS variables;
  never hard-code colors outside the token definitions.
- Motion is subtle: short rise/fade on load (`--ease`), small hover shifts.
  No parallax, no carousels, no scroll-jacking.
- Responsive: single column under ~900px, tighter padding under 720px.
  Check mobile rendering for any layout change.

## Workflow conventions

- Default branch is `main`. Direct commits to `main` are OK for this repo.
- **Conventional Commits, English descriptions**:
  `feat(theme): ...`, `fix: ...`, `docs: ...`, `refactor(assets): ...`,
  `chore: ...`, `ci: ...`.
- Verify before pushing: `npm run build` passes, and spot-check the changed
  pages (home, one post, the page you touched) plus one legacy redirect.
- Pushing to `main` deploys to production via GitHub Actions. Treat every
  push as a release.
- Note for Muse's GitHub App: it lacks the `workflows` permission, so
  pushes containing `.github/workflows/*` are rejected with 403. Create or
  edit workflow files through the GitHub web UI instead, and push the rest
  separately.

## Do not

- Do not reintroduce VuePress, Valine/LeanCloud comments, or analytics
  without the owner asking.
- Do not delete posts, the Daily journals, or About-page personal content
  to "clean up" — the owner wants the personal material preserved.
- Do not add badges, visitor counters, or third-party widgets to pages.
- Do not commit `dist/`, `node_modules/`, or `.astro/`.
