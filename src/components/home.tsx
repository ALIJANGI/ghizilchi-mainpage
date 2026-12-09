import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import { social } from "@/lib/site";
import { JsonLd } from "@/components/seo/json-ld";
import { Hero } from "@/components/landing/hero";
import { About } from "@/components/landing/about";
import { Activities } from "@/components/landing/activities";
import { Campus } from "@/components/landing/campus";
import { Join } from "@/components/landing/join";

export async function homeMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildMetadata({ locale, title: t("homeTitle"), description: t("homeDescription") });
}

export async function Home({ locale }: { locale: Locale }) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Meta" });
  const url = localizedUrl(locale);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "EducationalOrganization",
              "@id": `${url}#org`,
              name: t("homeTitle"),
              url,
              logo: `${localizedUrl("fa")}/cea-mark.png`,
              description: t("homeDescription"),
              parentOrganization: { "@type": "CollegeOrUniversity", name: "University of Tabriz" },
              sameAs: [social.telegram, social.instagram],
            },
            {
              "@type": "WebSite",
              "@id": `${url}#site`,
              url,
              name: t("homeTitle"),
              inLanguage: locale,
            },
          ],
        }}
      />
      <Hero />
      <About />
      <Activities />
      <Campus />
      <Join />
    </>
  );
}
