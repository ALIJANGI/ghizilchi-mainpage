"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { InstagramIcon, TelegramIcon } from "@/components/ui/icons";
import { social } from "@/lib/site";
import { LanguageSwitcher } from "./language-switcher";

const links = ["about", "activities", "join"] as const;

/**
 * Full-screen sheet for phones. Rendered in a portal because the header uses
 * backdrop-filter, which would otherwise trap a `fixed` child inside the header box.
 */
export function MobileMenu() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  // false on the server / first render, true on the client: lets the portal target document.body.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-sheet"
        aria-label={open ? t("Common.closeMenu") : t("Common.menu")}
        onClick={() => setOpen((v) => !v)}
        className="relative flex size-11 items-center justify-center rounded-full bg-brand-700 text-white"
      >
        <span className="relative block h-3.5 w-5">
          <span
            className={`absolute inset-x-0 h-0.5 rounded bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute inset-x-0 top-1.5 h-0.5 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`absolute inset-x-0 h-0.5 rounded bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
          />
        </span>
      </button>

      {mounted &&
        createPortal(
          <div
            id="mobile-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={t("Common.menu")}
            inert={!open}
            className={`fixed inset-0 z-[35] flex flex-col overflow-y-auto bg-plum-950 px-6 pb-8 pt-24 text-white transition-[clip-path,opacity] duration-500 ease-out ${
              open
                ? "pointer-events-auto opacity-100 [clip-path:circle(150%_at_90%_2rem)] rtl:[clip-path:circle(150%_at_10%_2rem)]"
                : "pointer-events-none opacity-0 [clip-path:circle(0%_at_90%_2rem)] rtl:[clip-path:circle(0%_at_10%_2rem)]"
            }`}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -end-24 size-96 opacity-20"
            >
              <Image src="/cea-mark-white.png" alt="" fill sizes="384px" />
            </div>

            <nav aria-label="Mobile" className="relative flex flex-1 flex-col justify-center gap-2">
              {links.map((key) => (
                <Link
                  key={key}
                  href={`/#${key}`}
                  onClick={() => setOpen(false)}
                  className="mobile-nav-link border-b border-white/15 py-4 text-4xl font-black leading-tight transition-colors hover:text-brand-300"
                >
                  {t(`Nav.${key}`)}
                </Link>
              ))}
              <Link
                href="/events"
                onClick={() => setOpen(false)}
                className="mobile-nav-link flex items-center gap-3 border-b border-white/15 py-4 text-4xl font-black leading-tight transition-colors hover:text-brand-300"
              >
                <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                {t("Nav.events")}
              </Link>
            </nav>

            <div className="relative mt-8 flex items-center justify-between gap-4">
              <div className="flex gap-3">
                <a
                  href={social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="flex size-12 items-center justify-center rounded-full bg-white/10"
                >
                  <TelegramIcon />
                </a>
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex size-12 items-center justify-center rounded-full bg-white/10"
                >
                  <InstagramIcon />
                </a>
              </div>
              <LanguageSwitcher tone="dark" />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
