import Image from "next/image";
import { useTranslations } from "next-intl";
import { Section, SectionHeading } from "@/components/ui/primitives";
import { CapIcon, MicIcon, NewsIcon, UsersIcon } from "@/components/ui/icons";

// Bento layout: sizes and fills follow importance instead of repeating one card.
const items = [
  {
    key: "webinars",
    Icon: MicIcon,
    className:
      "md:col-span-2 md:row-span-2 bg-gradient-to-br from-brand-600 to-brand-900 text-white min-h-72",
    title: "text-3xl md:text-4xl",
    body: "text-brand-100 md:text-lg",
    icon: "bg-white/15",
    mark: true,
  },
  {
    key: "courses",
    Icon: CapIcon,
    className: "bg-white text-brand-950 ring-1 ring-brand-100",
    title: "text-xl",
    body: "text-brand-800/80",
    icon: "bg-brand-700 text-white",
  },
  {
    key: "news",
    Icon: NewsIcon,
    className: "bg-brand-100 text-brand-950",
    title: "text-xl",
    body: "text-brand-800/80",
    icon: "bg-white text-brand-700",
  },
  {
    key: "community",
    Icon: UsersIcon,
    className: "md:col-span-2 bg-plum-950 text-white",
    title: "text-xl",
    body: "text-brand-200",
    icon: "bg-accent text-white",
  },
] as const;

export function Activities() {
  const t = useTranslations("Activities");

  return (
    <Section id="activities" labelledBy="activities-title">
      <SectionHeading id="activities-title" title={t("title")} subtitle={t("subtitle")} />
      <ul className="grid gap-4 md:grid-cols-4 md:auto-rows-[minmax(11rem,auto)]">
        {items.map(({ key, Icon, className, title, body, icon, ...rest }) => (
          <li
            key={key}
            className={`activity-card reveal-up relative flex flex-col justify-end overflow-hidden rounded-[2rem] p-7 md:p-8 ${className}`}
          >
            {"mark" in rest && (
              <Image
                src="/cea-mark-white.png"
                alt=""
                width={320}
                height={320}
                className="pointer-events-none absolute -end-16 -top-16 size-72 opacity-15"
              />
            )}
            <span
              className={`relative mb-auto flex size-12 items-center justify-center rounded-2xl ${icon}`}
            >
              <Icon className="size-6" />
            </span>
            <h3 className={`relative mt-8 font-black ${title}`}>{t(`items.${key}.title`)}</h3>
            <p className={`relative mt-2 max-w-md leading-7 ${body}`}>{t(`items.${key}.text`)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
