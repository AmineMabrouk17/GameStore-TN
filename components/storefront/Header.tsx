"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, MessageCircle, Menu, X } from "lucide-react";
import Brand from "@/components/Brand";
import { Link, usePathname } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { buildGenericWhatsappUrl } from "@/lib/whatsapp";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", key: "home" },
  { href: "/catalog", key: "catalog" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState(false);

  const whatsappHref = buildGenericWhatsappUrl(locale);
  const arrow = (
    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:rotate-90" />
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="GameStore TN" onClick={() => setOpen(false)}>
          <Brand />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label={t("menu")}>
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                  active ? "text-white" : "text-white/45 hover:text-white",
                )}
              >
                {t(item.key)}
                {active && (
                  <span className="absolute -bottom-2 start-0 h-px w-full bg-primary" />
                )}
              </Link>
            );
          })}
          <a
            href={`/${locale}#how-it-works`}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-white"
          >
            {t("howItWorks")}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LocaleSwitcher />
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 rounded-[10px] bg-primary px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#6370ff] sm:inline-flex"
            >
              <MessageCircle className="size-4" aria-hidden />
              <span className="hidden lg:inline">WhatsApp</span>
              {arrow}
            </a>
          )}
          <button
            type="button"
            className="grid size-10 place-items-center rounded-[10px] border border-white/10 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 md:hidden"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/[0.06] bg-background px-5 pb-8 pt-6 md:hidden">
          <nav className="flex flex-col" aria-label={t("menu")}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-display border-b border-white/[0.07] py-4 text-4xl uppercase text-white transition-colors hover:text-primary"
                onClick={() => setOpen(false)}
              >
                {t(item.key)}
              </Link>
            ))}
            <a
              href={`/${locale}#how-it-works`}
              className="font-display border-b border-white/[0.07] py-4 text-4xl uppercase text-white transition-colors hover:text-primary"
              onClick={() => setOpen(false)}
            >
              {t("howItWorks")}
            </a>
          </nav>
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-[10px] bg-primary px-5 py-3.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp
              {arrow}
            </a>
          )}
        </div>
      )}
    </header>
  );
}
