import { useFormatter, useTranslations } from "next-intl";
import { Section } from "@/components/ui/primitives";

const stats = [
  { key: "events", value: 93 },
  { key: "members", value: 2483 },
  { key: "courses", value: 20 },
] as const;

export function About() {
  const t = useTranslations("About");
  const format = useFormatter();

  return (
    <Section id="about" labelledBy="about-title">
      <div className="reveal-grid grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2
            id="about-title"
            className="text-3xl font-black leading-snug text-brand-950 md:text-5xl md:leading-snug"
          >
            {t("title")}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-9 text-brand-900/80">{t("text")}</p>
        </div>

        <dl className="stat-panel divide-y divide-brand-200 rounded-[2rem] bg-white px-6 shadow-card ring-1 ring-brand-100 sm:px-8">
          {stats.map(({ key, value }) => (
            <div key={key} className="stat-row flex items-baseline justify-between gap-6 py-6">
              <dt className="text-base font-bold text-brand-800">{t(`stats.${key}`)}</dt>
              <dd className="text-5xl font-black tabular-nums text-brand-700 md:text-6xl">
                {format.number(value)}
                <span className="text-accent">+</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
