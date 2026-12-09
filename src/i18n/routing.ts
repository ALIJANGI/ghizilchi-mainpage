import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fa", "en"],
  defaultLocale: "fa",
  localePrefix: "as-needed",
  // Persian must always be the default; URLs stay stable for SEO.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
