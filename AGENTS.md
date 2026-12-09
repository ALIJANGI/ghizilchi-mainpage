# AGENTS.md — CEA Tabriz Website

Single source of truth for every AI agent (Claude Code, Cursor, Copilot, Codex…) working in this repo.
Read this file first, then the rule file that matches your task. **Rules in `docs/rules/` are mandatory.**

## Project

Website of the **Computer Engineering Association (انجمن علمی مهندسی کامپیوتر), University of Tabriz** (`CEA`).

- Stack: Next.js (App Router) · React · TypeScript (strict) · Tailwind CSS v4 · next-intl · static export hosted on Cloudflare Pages
- Locales: `fa` (**default**, RTL) and `en` (LTR). Persian is served at `/`, English at `/en`.
- Brand: deep magenta/plum gradient, white rounded cards, gear + chip logo (see `docs/rules/design.md`).
- Public links: site `tabrizcea.ir` · external association website `ceatabriz.ir` · Telegram `@CEA_TBZ` · Instagram `cea_tbz`.

## Commands

```bash
npm run dev        # dev server
npm run build      # static export into out/ (must pass before a PR)
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm run format     # prettier
```

## Rule index (read before acting)

| Task                                    | Rule file                                      |
| --------------------------------------- | ---------------------------------------------- |
| Any user-visible text, routing, RTL/LTR | [docs/rules/i18n.md](docs/rules/i18n.md)       |
| Any page, metadata, structured data     | [docs/rules/seo.md](docs/rules/seo.md)         |
| Any commit or PR                        | [docs/rules/commits.md](docs/rules/commits.md) |
| Any UI, colors, spacing, responsiveness | [docs/rules/design.md](docs/rules/design.md)   |
| File layout, components, code style     | [docs/rules/code.md](docs/rules/code.md)       |

## Non-negotiables (summary)

1. **No hardcoded user-facing strings.** Add keys to BOTH `src/messages/fa.json` and `src/messages/en.json`.
2. **Persian is the default locale.** Never change `defaultLocale`; design RTL-first.
3. **Use logical CSS properties** (`ms-*`, `pe-*`, `start-*`, `text-start`) — never `ml/mr/left/right` for layout.
4. **Every page exports `generateMetadata`** via `buildMetadata()` (title, description, canonical, hreflang, OG).
5. **Mobile-first and responsive** at 360px → 1440px; no horizontal scroll.
6. **Conventional Commits** are enforced by commitlint and **Prettier runs as a pre-commit hook** (husky). Run `npm run format` before committing. Never bypass with `--no-verify`.
7. Server Components by default; add `"use client"` only when needed and keep it at the leaf.
8. Before finishing: `npm run lint && npm run typecheck && npm run build`.

## Definition of done

- [ ] fa + en both complete and visually checked (RTL and LTR)
- [ ] SEO checklist in `docs/rules/seo.md` satisfied
- [ ] Responsive at mobile / tablet / desktop
- [ ] lint, typecheck, build pass
- [ ] Commit message follows Conventional Commits
