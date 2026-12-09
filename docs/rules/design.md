# Design Rules (theme from the CEA poster)

Look: **light theme** — white/pink-tinted background, white rounded cards with soft brand-colored shadows, deep magenta (`brand-700`) accents and headings in `brand-950`. The dark plum footer band and the phone mock keep the poster's dark magenta feel. Logo: `public/cea-mark.png` (purple, on light) and `cea-mark-white.png` (on dark) — never use thin-line originals below 100px.

## Tokens (in `src/app/globals.css` via `@theme`)

| Token          | Value                        | Use               |
| -------------- | ---------------------------- | ----------------- |
| `brand-50…950` | magenta scale, 700 ≈ #8f1470 | primary           |
| `plum-900/950` | `#3a0630` / `#26031f`        | dark backgrounds  |
| `surface`      | `#fbeef6`                    | light cards       |
| `accent`       | `#e83ea6`                    | highlights, glows |

Use tokens only — no raw hex in components.

## Components

- Cards: `rounded-3xl`, `surface`/white bg, soft shadow, 1px brand border.
- Buttons/pills: `rounded-full`, gradient `from-brand-600 to-brand-800`, white text, min height 44px.
- Sections: `py-16 md:py-24`, container `max-w-6xl px-4 sm:px-6` (use `<Container>` / `<Section>`).
- Persian text: no letter-spacing, line-height ≥ 1.7 for body.

## Responsive

Mobile-first. Breakpoints: base (360) → `sm` 640 → `md` 768 → `lg` 1024 → `xl` 1280. Check 360, 768, 1280. Navigation collapses to a menu below `md`.

## Accessibility

AA contrast; visible `:focus-visible`; respect `prefers-reduced-motion`; accessible names on all controls; language switcher has `hrefLang` and `lang`.
