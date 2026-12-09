import Image from "next/image";
import { useTranslations } from "next-intl";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { galleryPhotos } from "@/lib/gallery";

export function Campus() {
  const t = useTranslations("Gallery");
  if (galleryPhotos.length === 0) return null;

  return (
    <Section id="gallery" labelledBy="gallery-title">
      <SectionHeading id="gallery-title" title={t("title")} subtitle={t("subtitle")} />
      <ul className="grid gap-5 md:grid-cols-2">
        {galleryPhotos.map((p) => (
          <li
            key={p.key}
            className={`gallery-card group relative overflow-hidden rounded-3xl shadow-card ${p.wide ? "md:col-span-2" : ""}`}
          >
            <Image
              src={p.src}
              alt={t(`photos.${p.key}.alt`)}
              width={1400}
              height={800}
              sizes="(min-width: 1024px) 1152px, 100vw"
              className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${p.wide ? "h-64 md:h-[26rem]" : "h-64 md:h-80"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-brand-900/10 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-5 text-lg font-bold text-white">
              {t(`photos.${p.key}.caption`)}
            </p>
          </li>
        ))}
      </ul>
      {galleryPhotos.some((p) => p.credit) && (
        <p className="mt-4 text-center text-xs leading-6 text-brand-800/70">
          {t("credits")}{" "}
          {galleryPhotos
            .filter((p) => p.credit)
            .map((p) => (
              <span key={p.key} className="me-2">
                <a
                  href={p.credit!.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  {p.credit!.author}
                </a>{" "}
                <span dir="ltr">({p.credit!.license})</span>
              </span>
            ))}
        </p>
      )}
    </Section>
  );
}
