"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LanguageSwitcher({ tone = "light" }: { tone?: "light" | "dark" }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("Common");
  const target = routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;
  const colors =
    tone === "dark"
      ? "border-white/40 text-white hover:bg-white/10"
      : "border-brand-300 text-brand-800 hover:bg-brand-50";
  const route = pathname === "/events" ? "/events" : "/";
  // Static export has no middleware to redirect `/fa` to `/`.
  // Build the deployed locale URL directly instead of using next-intl's
  // locale prop, which may temporarily add the default-locale prefix.
  const href = target === "en" ? (route === "/" ? "/en" : `/en${route}`) : route;

  return (
    <a
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={`${t("language")}: ${t("switchTo")}`}
      className={`inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 ${colors}`}
    >
      {t("switchTo")}
    </a>
  );
}
