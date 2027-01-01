---
title: Getting Started with Shiori (栞)
published: 2026-06-15
tags:
  - Astro
  - Typography
  - i18n
  - Markdown
  - MDX
  - Design
categories:
  - Guide
slug: getting-started-with-shiori
lang: en
pin: 1
toc: true
---

Shiori (栞) is a typography-first editorial Astro blog theme built for calm, long-form reading across English, Chinese, and Japanese. Rather than asking you to fork an entire theme repository and merge upstream layout changes by hand, `astro-theme-shiori` ships as a single installable npm package.

Your repository stays focused on writing: a two-dependency `package.json`, a minimal `astro.config.ts`, one `shiori.config.yaml` file, and a `content/` folder of plain Markdown or MDX documents.

## Minimal Project Layout

Every page you see in this starter — posts, notes, journal entries, tags, categories, timeline, search, RSS/Atom feeds, `1200×630` editorial Open Graph images, and `/llms.txt` — is injected automatically by the `shiori()` integration.

```text
shiori-starter/
├── package.json            # astro + astro-theme-shiori
├── astro.config.ts         # integrations: [shiori()]
├── shiori.config.yaml      # site title, locales, OG card, footer, collections
└── content/
    ├── posts/              # slug.md, slug.ja.md, slug.zh.md
    ├── notes/              # short references
    ├── journals/           # release notes & logs
    └── about/              # localized About pages
```

## Key Features Included

- **Trilingual i18n**: First-class routing for `en`, `ja`, and `zh` (plus 8 more built-in UI locales), with a single-click language switcher in the sidebar.
- **Technical writing ready**: Built-in KaTeX math rendering, Shiki syntax highlighting, and build-time Mermaid SVG diagrams.
- **Editorial Open Graph cards**: Build-time `1200×630` CanvasKit cards with serif headlines, monospace metadata, and optional per-post `ogImage` overrides.
- **Static full-text search**: Powered by Pagefind with zero runtime server dependencies.
- **Folder-based collections**: Drop any new folder under `content/` to automatically publish a dedicated list and detail route.
- **Agent-ready outputs**: Generates `/llms.txt` and `/llms-full.txt` at build time alongside an `AI_USAGE.md` configuration handbook and bundled agent skill.

> Good typography gets out of the way so ideas can breathe. Adjust `shiori.config.yaml` to set your title, palette, and locales, then replace these sample posts with your own writing.
