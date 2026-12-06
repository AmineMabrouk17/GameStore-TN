"use client";

import { Suspense, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const LOCALE_LABELS: Record<(typeof routing.locales)[number], string> = {
  ar: "العربية",
  fr: "Français",
};

function Switcher() {
  const t = useTranslations("common");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = useLocale();
  const [pending, startTransition] = useTransition();

  function switchTo(next: (typeof routing.locales)[number]) {
    if (next === active || pending) return;
    startTransition(() => {
      const query = Object.fromEntries(searchParams.entries());
      const hasQuery = searchParams.size > 0;
      router.replace(hasQuery ? { pathname, query } : pathname, {
        locale: next,
      });
    });
  }

  return (
    <div
      role="group"
      aria-label={t("language")}
      className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
    >
      {routing.locales.map((loc) => {
        const isActive = loc === active;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => switchTo(loc)}
            disabled={pending}
            aria-label={LOCALE_LABELS[loc]}
            aria-pressed={isActive}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 sm:px-2.5 ${
              isActive
                ? "bg-white text-[#000312]"
                : "text-white/45 hover:text-white"
            } ${pending ? "opacity-60" : ""}`}
          >
            <span className="hidden sm:inline">{loc.toUpperCase()}</span>
            <span className="sm:hidden">{loc.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function LocaleSwitcher() {
  return (
    <Suspense
      fallback={
        <div className="h-8 w-28 animate-pulse rounded-full border border-white/10 bg-white/5" />
      }
    >
      <Switcher />
    </Suspense>
  );
}
