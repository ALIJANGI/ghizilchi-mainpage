import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { siteUrl } from "./site";

/** Absolute URL for a path in a locale (fa has no prefix). */
export function localizedUrl(locale: Locale, path = ""): string {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${siteUrl}${prefix}${path}` || siteUrl;
}

const ogLocale: Record<Locale, string> = { fa: "fa_IR", en: "en_US" };

type BuildMetadataInput = {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  noindex?: boolean;
};

/** The only way pages should produce metadata — see docs/rules/seo.md. */
export function buildMetadata({
  locale,
  path = "",
  title,
  description,
  noindex,
}: BuildMetadataInput): Metadata {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(l, path)]));
  const url = localizedUrl(locale, path);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": localizedUrl("fa", path) },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: locale === "fa" ? "انجمن علمی مهندسی کامپیوتر دانشگاه تبریز" : "CEA Tabriz",
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title, description },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
