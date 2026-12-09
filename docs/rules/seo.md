# SEO Rules

## Every page MUST

1. Export `generateMetadata` that calls `buildMetadata({ locale, path, title, description })` from `@/lib/seo` — sets `title`, `description`, canonical, **hreflang** (`fa`, `en`, `x-default → fa`), OpenGraph, Twitter, `og:locale`.
2. Have exactly **one `<h1>`**, then an ordered h2/h3 hierarchy. No skipped levels.
3. Use semantic landmarks: `header`, `nav`, `main`, `section` (+ `aria-labelledby`), `footer`.
4. Unique `title` (≤ 60 chars) and `description` (120–160 chars) **per locale**, written in that language. They live in `messages/*.json` under `Meta.*`.
5. Use `next/image` with localized `alt` (decorative → `alt=""`), explicit dimensions or `fill` + `sizes`; hero image `priority`.
6. Use `next/font` (no render-blocking font CSS); keep CLS ≈ 0.
7. Internal links use the localized `Link` with descriptive anchor text (no "click here").

## Structured data (JSON-LD)

Render through `<JsonLd>` (`src/components/seo/json-ld.tsx`):

- Home: `EducationalOrganization` + `WebSite`, `inLanguage` matching locale, `sameAs` = Telegram/Instagram.
- Sub pages: `BreadcrumbList`; events → `Event`; articles → `Article`.

## Site-wide files

- `src/app/sitemap.ts` — every route in **both** locales with `alternates.languages`. Add new routes to the `routes` array.
- `src/app/robots.ts` — allow all, reference the sitemap.
- `src/app/manifest.ts` — web manifest (theme color from the brand token).
- Site URL comes from `NEXT_PUBLIC_SITE_URL` (default `https://tabrizcea.ir`) via `src/lib/site.ts`. Never hardcode the domain elsewhere.

## Content

- One primary topic per page; keyword in h1, first paragraph, title, description.
- Persian keywords: انجمن علمی مهندسی کامپیوتر، دانشگاه تبریز، وبینار، رویداد، دوره آموزشی.
- Translate, don't copy, between locales (avoid duplicate content).
- 404 pages return a real 404 status and are `noindex`.

## Performance targets

LCP < 2.5s · CLS < 0.1 · INP < 200ms. Prefer Server Components, lazy-load below-the-fold media, keep client bundles small.
