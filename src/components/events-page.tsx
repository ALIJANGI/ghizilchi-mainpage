import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/primitives";

export async function eventsMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildMetadata({
    locale,
    path: "/events",
    title: t("eventsTitle"),
    description: t("eventsDescription"),
  });
}

export async function EventsPage({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Nav" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const pageUrl = localizedUrl(locale, "/events");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: common("brand"), item: localizedUrl(locale) },
            { "@type": "ListItem", position: 2, name: t("events"), item: pageUrl },
          ],
        }}
      />
      <section aria-labelledby="events-title" className="events-page relative isolate overflow-hidden py-24 md:py-36">
        <Container className="relative">
          <div className="events-placeholder mx-auto max-w-4xl rounded-[2.5rem] border border-brand-100 bg-white/80 px-6 py-20 text-center shadow-card backdrop-blur-xl sm:px-12 md:py-28">
            <span aria-hidden="true" className="events-orb mx-auto mb-8 block size-16 rounded-[1.35rem] bg-gradient-to-br from-brand-500 to-brand-800 shadow-lg shadow-brand-700/25" />
            <h1 id="events-title" className="text-4xl font-black text-brand-950 md:text-6xl">{t("events")}</h1>
          </div>
        </Container>
      </section>
    </>
  );
}
