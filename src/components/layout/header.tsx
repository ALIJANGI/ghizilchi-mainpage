import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";

const links = [
  { key: "about", href: "/#about" },
  { key: "activities", href: "/#activities" },
  { key: "join", href: "/#join" },
  { key: "events", href: "/events" },
] as const;

export function Header() {
  const t = useTranslations();

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6">
      <div className="header-glass mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-full border border-brand-100/90 bg-white/85 ps-4 pe-2 text-brand-950 shadow-[0_10px_30px_-12px_rgb(111_15_88/0.35)] backdrop-blur-xl sm:ps-5">
        <Link href="/" className="flex items-center gap-3 font-extrabold">
          <Image src="/cea-mark.png" alt="" width={44} height={44} priority />
          <span className="text-sm leading-tight sm:text-base">
            {t("Common.brand")}
            <span className="hidden text-xs font-medium text-brand-700 sm:block">
              {t("Common.university")}
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="nav-link rounded-full px-4 py-2 text-sm font-bold text-brand-800 transition-colors hover:bg-brand-50"
            >
              {t(`Nav.${key}`)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
