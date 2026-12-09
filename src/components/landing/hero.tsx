import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/primitives";
import { ExternalButton } from "@/components/ui/button-link";
import { ArrowIcon, TelegramIcon } from "@/components/ui/icons";
import { registerUrl, social } from "@/lib/site";

const orbit = [
  { key: "a", angle: -90 },
  { key: "b", angle: 0 },
  { key: "c", angle: 90 },
  { key: "d", angle: 180 },
] as const;

/**
 * The hero's one moment: the association's activities orbit the logo, like pins
 * around the chip in the mark. Decorative — the same words appear in "Activities".
 */
function Orbit() {
  const t = useTranslations("Hero.orbit");

  return (
    <div aria-hidden className="relative mx-auto aspect-square w-[min(80vw,30rem)]">
      <div className="absolute inset-0 rounded-full border border-dashed border-brand-300" />
      <div className="absolute inset-[14%] rounded-full border border-brand-200" />
      <div className="absolute inset-[28%] rounded-full bg-gradient-to-br from-brand-50 to-white shadow-[0_0_80px_rgb(232_62_166/0.25)]" />

      <Image
        src="/cea-mark.png"
        alt=""
        width={320}
        height={320}
        priority
        className="absolute inset-[33%] size-[34%]"
      />

      <div className="orbit-spin absolute inset-0">
        {orbit.map(({ key, angle }) => {
          const x = 50 + 50 * Math.cos((angle * Math.PI) / 180);
          const y = 50 + 50 * Math.sin((angle * Math.PI) / 180);
          return (
            <span
              key={key}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className="orbit-upright block whitespace-nowrap rounded-full bg-brand-700 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-brand-900/30">
                {t(key)}
              </span>
            </span>
          );
        })}
      </div>

      <span className="absolute start-[4%] top-[20%] size-3 rounded-full bg-accent" />
      <span className="absolute bottom-[14%] end-[8%] size-2 rounded-full bg-brand-500" />
      <span className="absolute bottom-[30%] start-[2%] size-2 rounded-full bg-brand-300" />
    </div>
  );
}

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      aria-labelledby="hero-title"
      className="hero-section relative overflow-hidden pb-20 pt-10 md:pb-28 md:pt-16"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="hero-copy text-center lg:text-start">
          <h1
            id="hero-title"
            className="hero-title text-[2.6rem] font-black leading-[1.25] tracking-tight text-brand-950 md:text-6xl md:leading-[1.2] lg:text-7xl lg:leading-[1.15]"
          >
            {t("title")}
          </h1>
          <p className="mt-3 text-2xl font-extrabold text-brand-600 md:text-3xl">{t("subtitle")}</p>
          <p className="mt-1 text-base font-medium text-brand-800/70">{t("badge")}</p>
          <p className="mx-auto mt-7 max-w-lg text-base leading-8 text-brand-900/80 md:text-lg lg:mx-0">
            {t("description")}
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:justify-start">
            <ExternalButton href={registerUrl}>
              {t("ctaJoin")}
              <ArrowIcon className="size-5 rtl:-scale-x-100" />
            </ExternalButton>
            <ExternalButton href={social.telegram} variant="ghost">
              <TelegramIcon className="size-5" />
              {t("ctaTelegram")}
            </ExternalButton>
          </div>
        </div>
        <div className="hero-orbit"><Orbit /></div>
      </Container>
    </section>
  );
}
