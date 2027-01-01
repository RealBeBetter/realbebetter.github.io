# RealBeBetter

Personal blog of RealBeBetter — Go / Java backend & microservices, AI
development and bringing large language models into real products.

Live at <https://realbebetter.github.io>.

## Stack

- [Astro](https://astro.build) with a custom editorial design
  (paper / ink / vermilion, serif typography, hairline rules)
- Markdown content collections in `src/content/posts/`
- [Pagefind](https://pagefind.app) for full-text search
- Deployed to GitHub Pages via GitHub Actions

## Local development

Requires Node.js 22+.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/ (includes search index)
npm run preview  # preview the production build
```

## Writing

Add a Markdown file under `src/content/posts/<category>/` with frontmatter:

```yaml
---
title: "Post title"
date: 2027-01-01
category: "Java"
tags: ["Java"]
description: "One-line summary."
---
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and deploys it to GitHub Pages. The repository's Pages source must be
set to **GitHub Actions** (Settings → Pages → Build and deployment).
