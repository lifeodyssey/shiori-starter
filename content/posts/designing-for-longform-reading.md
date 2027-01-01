---
title: Designing for Calm Long-Form Reading
published: 2026-06-01
tags:
  - Typography
  - Design
  - Dark Mode
  - Pagefind
  - i18n
  - Markdown
categories:
  - Design
slug: designing-for-longform-reading
lang: en
toc: true
---

A good reading interface borrows its proportions from printed books: generous margins, comfortable line length, restrained color contrast, and predictable navigation that never competes with the prose.

## OKLCH Light and Dark Palettes

Shiori (栞) defines its color system in OKLCH so both light and dark modes maintain warm paper-and-ink balance without harsh pure-black or pure-white glare. Switching themes uses the View Transitions API while respecting `prefers-reduced-motion`.

```yaml
color:
  mode: light
  light:
    primary: oklch(0.21191607 0.00247065 145.48758214)
    secondary: oklch(0.31179271 0.00224400 145.52146227)
    muted: oklch(0.49105105 0.00336889 128.53699206)
    background: oklch(0.99051425 0.00263329 106.44734969)
    highlight: oklch(0.75495524 0.14713397 28.49015736 / 0.55)
  dark:
    primary: oklch(0.95402629 0.00531169 106.49974433)
    secondary: oklch(0.87753285 0.00420232 121.56968352)
    muted: oklch(0.74191438 0.00479598 134.85881955)
    background: oklch(0.21710894 0.00248997 247.94110117)
    highlight: oklch(0.75495524 0.14713397 28.49015736 / 0.36)
```

## CJK and Latin Harmony

Mixing English, Chinese, and Japanese on the same site requires careful vertical rhythm and punctuation spacing. The theme combines `heti`-inspired CJK styling with clean web fonts (`Snell Roundhand` display accents, balanced serif/sans body choices, and crisp monospace code blocks).

## Instant Static Search

Click the magnifying glass icon in the sidebar to search across posts using Pagefind — indexed at build time with zero third-party API keys or runtime servers required.
