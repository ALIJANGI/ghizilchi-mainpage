import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/primitives";
import { InstagramIcon, TelegramIcon, GlobeIcon } from "@/components/ui/icons";
import { social } from "@/lib/site";

export function Footer() {
  const t = useTranslations();
  const items = [
    { href: social.telegram, label: "Telegram", Icon: TelegramIcon },
    { href: social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: social.website, label: social.websiteHost, Icon: GlobeIcon },
  ];

  return (
    <footer className="border-t border-white/10 bg-plum-950 py-10 text-white">
      <Container className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-start">
        <div className="flex items-center gap-3">
          <Image src="/cea-mark-white.png" alt="" width={48} height={48} />
          <div>
            <p className="font-bold">{t("Common.brand")}</p>
            <p className="text-sm text-brand-200">{t("Common.university")}</p>
          </div>
        </div>
        <nav aria-label={t("Footer.followUs")} className="flex gap-3">
          {items.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex size-11 items-center justify-center rounded-full bg-white/10 hover:bg-accent"
            >
              <Icon />
            </a>
          ))}
        </nav>
        <p className="text-xs leading-6 text-brand-200">{t("Footer.rights")}</p>
      </Container>
    </footer>
  );
}
