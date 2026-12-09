import type { ReactNode } from "react";
import { Space_Grotesk, Vazirmatn } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "@/app/globals.css";

const inter = Space_Grotesk({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const viewport = { themeColor: "#8f1470" };

/**
 * <html> shell shared by the two locale route groups: `app/(fa)` serves `/`, `app/en` serves `/en`.
 * The site is a static export, so there is no proxy/middleware; each group fixes its locale.
 */
export async function LocaleShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Common" });

  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={`${vazirmatn.variable} ${inter.variable}`}
    >
      <body>
        <NextIntlClientProvider locale={locale}>
          <a
            href="#main"
            className="sr-only z-50 rounded-full bg-white px-4 py-2 font-bold text-brand-800 focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
          >
            {t("skipToContent")}
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
