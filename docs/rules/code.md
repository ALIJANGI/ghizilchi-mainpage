# Code Rules

## Layout

```
src/
  app/(fa)/            Persian routes, served at /   (layout fixes locale=fa)
  app/en/              English routes, served at /en (layout fixes locale=en)
  app/                 sitemap.ts, robots.ts, manifest.ts, globals.css
  components/layout/   Header, Footer, LanguageSwitcher
  components/landing/  one file per landing section
  components/seo/      JsonLd
  components/ui/       shared primitives (Container, Section, ButtonLink)
  i18n/                routing, request, navigation
  messages/            fa.json, en.json
  lib/                 seo.ts, site.ts

```

## Style

- TypeScript strict, no `any`. Alias `@/*` → `src/*`.
- Named exports; file names `kebab-case.tsx`.
- Server Components by default; `"use client"` only for state/effects/events.
- Tailwind utilities only; extract repeated patterns into `components/ui`.
- Site constants (links, handles) live in `src/lib/site.ts`.
- Comments explain _why_, not _what_.

## New page recipe

1. Put the page body in a shared component, then add `src/app/(fa)/<route>/page.tsx` AND `src/app/en/<route>/page.tsx` that render it with their locale and export `generateMetadata` (see seo.md). Copy `components/home.tsx`.
2. Texts in both message files.
3. Add the route to `sitemap.ts`.
4. Check RTL + LTR + mobile.
