# Commit Rules — Conventional Commits

Enforced by **commitlint** (`commitlint.config.mjs`) via the husky `commit-msg` hook. `pre-commit` runs lint-staged (eslint + prettier).

## Format

```
<type>(<scope>): <subject>

[optional body — what & why, wrapped at 100 cols]

[optional footer — BREAKING CHANGE: …, Closes #12]
```

- Subject: imperative, lowercase, no trailing period, ≤ 72 chars. English only.
- Types: `feat` `fix` `docs` `style` `refactor` `perf` `test` `build` `ci` `chore` `revert` `i18n` `seo`
- Scopes (recommended): `landing` `layout` `i18n` `seo` `ui` `config` `deps` `rules` `content`

## Examples

```
feat(landing): add hero section with registration qr
fix(i18n): flip arrow icon in rtl
seo(metadata): add hreflang alternates to sitemap
chore(deps): bump next-intl
```

## Pre-commit: Prettier (mandatory)

- The husky `pre-commit` hook runs `lint-staged` (eslint --fix + `prettier --write` on staged files), then `prettier --check .` and **blocks the commit** if anything is unformatted.
- Before committing, run `npm run format` yourself; never commit unformatted code and never edit `.prettierrc.json` just to make a commit pass.
- Re-stage files after formatting (`git add -u`).

## Workflow

- Branches: `feat/<slug>`, `fix/<slug>`, `chore/<slug>`. Don't commit features straight to `main`.
- One logical change per commit; don't mix i18n key additions with unrelated refactors.
- Never use `--no-verify`. Fix the hook failure instead.
- AI agents: keep the header conventional, then add any co-author trailer your tool requires.
