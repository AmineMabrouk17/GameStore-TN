import { useLocale, useTranslations } from "next-intl";
import Brand from "@/components/Brand";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/types";

interface FooterProps {
  categories?: { slug: string; name_ar: string; name_fr: string }[];
}

export default function Footer({ categories = [] }: FooterProps) {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const currentLocale = (useLocale() as Locale) ?? "ar";

  return (
    <footer className="mt-24 bg-card">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-display mx-auto max-w-5xl text-center text-[clamp(2.4rem,5vw,4.6rem)] uppercase leading-[0.98] text-white/20">
          {t("bigLine1")}
          <br />
          {t("bigLine2")}
        </p>

        <div className="mt-12 flex flex-col items-center gap-8">
          <Brand size="lg" />

          <nav
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45"
            aria-label={t("links")}
          >
            <Link href="/" className="transition-colors hover:text-white">
              {tn("home")}
            </Link>
            <Link href="/catalog" className="transition-colors hover:text-white">
              {tn("catalog")}
            </Link>
            <a
              href={`/${currentLocale}#how-it-works`}
              className="transition-colors hover:text-white"
            >
              {tn("howItWorks")}
            </a>
            <Link
              href="/admin/dashboard"
              className="transition-colors hover:text-white"
            >
              {tn("admin")}
            </Link>
          </nav>

          {categories.length > 0 && (
            <nav
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.12em] text-white/60"
              aria-label={t("categories")}
            >
              {categories.slice(0, 6).map((category) => (
                <Link
                  key={category.slug}
                  href={{ pathname: "/catalog", query: { category: category.slug } }}
                  className="transition-colors hover:text-white/70"
                >
                  {currentLocale === "ar" ? category.name_ar : category.name_fr}
                </Link>
              ))}
            </nav>
          )}

          <div className="flex flex-col items-center gap-2 text-center text-[11px] uppercase tracking-[0.12em] text-white/55">
            <p>
              © {new Date().getFullYear()} GameStore TN — {t("rights")} ·{" "}
              {t("madeIn")}
            </p>
            <p className="text-white/45">Tunisia · الدفع بالدينار · Paiement en dinars</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
