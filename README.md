# Shiori Starter

A minimal Astro 7 blog starter powered by **[Shiori (栞)](https://github.com/lifeodyssey/astro-theme-shiori)** (`astro-theme-shiori`) — a quiet, typography-first editorial blog theme with trilingual i18n (`en` / `ja` / `zh`), MDX, KaTeX, Mermaid, `1200×630` CanvasKit Open Graph cards, Pagefind full-text search, and build-time `/llms.txt` generation.

- **Starter Repository**: [lifeodyssey/shiori-starter](https://github.com/lifeodyssey/shiori-starter)
- **Theme Package**: [lifeodyssey/astro-theme-shiori](https://github.com/lifeodyssey/astro-theme-shiori) ([npm](https://www.npmjs.com/package/astro-theme-shiori))

## Quick Start

1. Click **Use this template** on GitHub (or clone `https://github.com/lifeodyssey/shiori-starter.git`)
2. Install dependencies and start the dev server (requires Node.js `>=22.18.0` and `pnpm`):

```bash
pnpm install
pnpm dev
```

3. Open <http://localhost:4321>

## Project Structure

```text
shiori-starter/
├── shiori.config.yaml        # Site title, author, locales, OG card, footer, collections
├── astro.config.ts           # Minimal Astro config calling shiori()
├── src/content.config.ts     # Re-exports content collections from astro-theme-shiori
├── content/
│   ├── posts/                # Blog posts (slug.md, slug.ja.md, slug.zh.md)
│   ├── notes/                # Short notes (optional)
│   ├── journals/             # Journal entries (optional)
│   └── about/                # Localized About pages (about-{en,ja,zh}.md)
├── package.json              # Only astro + astro-theme-shiori
└── .npmrc                    # pnpm hoist rules for UnoCSS & CanvasKit
```

## Configuration

All site settings live in `shiori.config.yaml`, which also drives Astro's `site`, `base`, and `i18n` options automatically. Override only the keys you need; everything else falls back to [`default-config.yaml`](https://github.com/lifeodyssey/astro-theme-shiori/blob/master/default-config.yaml) (full reference in [`AI_USAGE.md`](https://github.com/lifeodyssey/astro-theme-shiori/blob/master/AI_USAGE.md)):

```yaml
site:
  title: Your Blog Title
  subtitle:
    en: Your English tagline
    zh: 你的中文副标题
    ja: あなたの日本語サブタイトル
  i18nTitle: false
  author: Your Name
  url: https://your-domain.example.com

global:
  locale: en
  moreLocales: [ja, zh]
  fontStyle: serif

og:
  # Optional transparent wordmark PNG; empty renders `site.title` on the card spine
  brandImage: ''
```

## Writing Multilingual Posts

Drop Markdown or MDX files into `content/posts/`. Translations share a single `slug` and live side by side using filename suffixes:

- `content/posts/hello.md` (`lang: en`) → `/posts/hello`
- `content/posts/hello.ja.md` (`lang: ja`) → `/ja/posts/hello`
- `content/posts/hello.zh.md` (`lang: zh`) → `/zh/posts/hello`

Example frontmatter:

```yaml
---
title: My Post Title
published: 2026-06-15
tags:
  - Astro
  - Typography
categories:
  - Guide
slug: my-post
lang: en
toc: true
---
```

Every post automatically gets a `1200×630` editorial Open Graph card under `/og/...` unless overridden via `ogImage` in frontmatter.

## Deployment

### Cloudflare Pages

- **Build command**: `pnpm install --frozen-lockfile && pnpm build`
- **Build output directory**: `dist`
- **Environment variable**: `NODE_VERSION=22`

Netlify, Vercel, and GitHub Pages also work with standard Astro static output (`dist/`).

## License

MIT. Powered by [Shiori (栞) · `astro-theme-shiori`](https://github.com/lifeodyssey/astro-theme-shiori) under the MIT License (originally forked from [astro-theme-retypeset](https://github.com/radishzzz/astro-theme-retypeset) by [@radishzzz](https://github.com/radishzzz)).
