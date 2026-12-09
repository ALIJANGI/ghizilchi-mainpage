import Image from "next/image";
import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/primitives";
import { ExternalButton } from "@/components/ui/button-link";
import { ArrowIcon, InstagramIcon, TelegramIcon } from "@/components/ui/icons";
import { registerUrl, social } from "@/lib/site";

const channels = [
  { key: "telegram", href: social.telegram, Icon: TelegramIcon },
  { key: "instagram", href: social.instagram, Icon: InstagramIcon },
] as const;

/** One dark panel (as on the poster): registration is the primary action, channels are secondary. */
export function Join() {
  const t = useTranslations("Join");

  return (
    <Section id="join" labelledBy="join-title">
      <div className="join-panel relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-800 via-brand-900 to-plum-950 p-8 text-white md:p-14">
        <Image
          src="/cea-mark-white.png"
          alt=""
          width={640}
          height={640}
          className="pointer-events-none absolute -bottom-32 -start-24 size-[26rem] opacity-10"
        />

        <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2
              id="join-title"
              className="text-3xl font-black leading-snug md:text-5xl md:leading-snug"
            >
              {t("title")}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-brand-100">{t("register.text")}</p>
            <ExternalButton href={registerUrl} variant="light" className="mt-8">
              <span dir="ltr">{t("register.cta")}</span>
              <ArrowIcon className="size-5 rtl:-scale-x-100" />
            </ExternalButton>
          </div>

          <ul className="divide-y divide-white/15 rounded-3xl bg-white/10 px-6 ring-1 ring-white/15 backdrop-blur">
            {channels.map(({ key, href, Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="join-channel group flex items-center gap-4 py-5"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-brand-700">
                    <Icon className="size-6" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-extrabold">{t(`${key}.title`)}</span>
                    <span dir="ltr" className="block text-start text-sm text-brand-200">
                      {t(`${key}.cta`)}
                    </span>
                  </span>
                  <ArrowIcon className="size-5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
