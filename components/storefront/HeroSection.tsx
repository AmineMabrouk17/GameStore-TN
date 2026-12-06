import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui";
import { FadeIn } from "@/components/animations/FadeIn";
import { buildGenericWhatsappUrl, buildWhatsappUrl } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/format";
import type { CategoryWithCount, Locale, ProductWithCategory } from "@/types";

interface HeroSectionProps {
  stats: { available: number; categories: number; sold: number };
  product?: ProductWithCategory | null;
  categories?: CategoryWithCount[];
}

export default async function HeroSection({
  stats,
  product,
  categories = [],
}: HeroSectionProps) {
  const t = await getTranslations("hero");
  const tc = await getTranslations("common");
  const tCatalog = await getTranslations("catalog");
  const locale = ((await getLocale()) as Locale) ?? "ar";
  const whatsappHref = buildGenericWhatsappUrl(locale);
  const buyHref = product ? buildWhatsappUrl(product, locale) : null;

  const title = product
    ? locale === "ar"
      ? product.title_ar
      : product.title_fr
    : null;
  const categoryName = product?.category
    ? locale === "ar"
      ? product.category.name_ar
      : product.category.name_fr
    : null;

  const lineup = categories.slice(0, 5);
  const centerIndex = Math.floor(lineup.length / 2);

  return (
    <section className="relative overflow-hidden pb-2 pt-14 sm:pt-20">
      <div
        className="pointer-events-none absolute inset-0 grid-background opacity-70"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(55%_55%_at_50%_20%,rgb(79_90_240/0.28),transparent_72%)]"
        aria-hidden
      />

      <div className="section-shell relative text-center">
        <FadeIn instant y={12} duration={0.5}>
          <p className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-success" />
            </span>
            {t("liveStock")}
            <span className="h-3 w-px bg-white/15" aria-hidden />
            <span className="text-white/80">{t("stockNote")}</span>
          </p>
        </FadeIn>

        <FadeIn instant delay={0.08} y={28} duration={0.7}>
          <h1 className="font-display mx-auto mt-7 max-w-[16ch] text-[clamp(2.8rem,6vw,5rem)] uppercase leading-[0.96] tracking-[-0.01em] text-white">
            {t("titleLine1")}
            <br />
            <span className="text-primary">{t("titleLine2")}</span>
          </h1>
        </FadeIn>

        <FadeIn instant delay={0.16} y={20}>
          <p className="mx-auto mt-6 max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("subtitle")}
          </p>
        </FadeIn>

        <FadeIn instant delay={0.22} y={16}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/catalog">
              <Button size="lg">
                {t("ctaBrowse")}
                <ArrowUpRight className="size-4 rtl:rotate-90" aria-hidden />
              </Button>
            </Link>
            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary">
                  <MessageCircle className="size-4" aria-hidden />
                  {tc("whatsapp")}
                </Button>
              </a>
            )}
          </div>
        </FadeIn>

        <FadeIn instant delay={0.28} y={14}>
          <p className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-white/55">
            <span>
              <span className="font-display text-lg text-white">{stats.available}</span>{" "}
              {t("statsAvailable")}
            </span>
            <span className="size-1 rounded-full bg-white/20" aria-hidden />
            <span>
              <span className="font-display text-lg text-white">{stats.categories}</span>{" "}
              {t("statsCategories")}
            </span>
            <span className="size-1 rounded-full bg-white/20" aria-hidden />
            <span>
              <span className="font-display text-lg text-white">{stats.sold}</span>{" "}
              {t("statsSold")}
            </span>
          </p>
        </FadeIn>

        <FadeIn instant delay={0.18} y={26} duration={0.85}>
          <div className="relative mx-auto mt-12 h-[260px] w-full max-w-[980px] sm:mt-16 sm:h-[330px]">
            <div
              className="absolute inset-x-[6%] bottom-0 top-10 rounded-t-[999px] border border-white/10 bg-[linear-gradient(180deg,rgb(24_27_58/0.9),rgb(0_3_18/0.2))]"
              aria-hidden
            />
            <div
              className="absolute inset-x-[14%] bottom-0 top-24 rounded-t-[999px] bg-[radial-gradient(60%_60%_at_50%_65%,rgb(79_90_240/0.28),transparent_75%)]"
              aria-hidden
            />

            {lineup.length > 0 ? (
              <div className="absolute inset-x-0 bottom-24 flex items-end justify-center gap-2 sm:gap-5">
                {lineup.map((category, index) => {
                  const isCenter = index === centerIndex;
                  const distance = Math.abs(index - centerIndex);
                  const size = isCenter
                    ? "size-[104px] sm:size-[168px]"
                    : distance === 1
                      ? "size-[76px] sm:size-[118px]"
                      : "size-[56px] sm:size-[92px]";
                  const label =
                    locale === "ar" ? category.name_ar : category.name_fr;
                  return (
                    <Link
                      key={category.slug}
                      href={{
                        pathname: "/catalog",
                        query: { category: category.slug },
                      }}
                      aria-label={label}
                      className={`group relative grid ${size} shrink-0 place-items-center rounded-full border border-white/12 bg-[#0b0d1c] shadow-[0_30px_80px_-30px_#000] transition-transform duration-300 hover:-translate-y-2 ${
                        isCenter
                          ? "z-10 ring-1 ring-primary/60 shadow-[0_0_80px_rgb(79_90_240/0.35)]"
                          : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      {category.icon_url ? (
                        <img
                          src={category.icon_url}
                          alt=""
                          aria-hidden
                          className={`object-contain transition-transform duration-300 group-hover:scale-105 ${
                            isCenter ? "size-[62%]" : "size-[58%]"
                          }`}
                        />
                      ) : (
                        <span className="font-display text-lg text-white/40">
                          {label.slice(0, 2)}
                        </span>
                      )}
                      {isCenter && (
                        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-white">
                          {label}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="absolute inset-x-0 bottom-10 text-center font-display text-6xl uppercase text-white/10">
                GameStore
              </div>
            )}

            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/70 to-transparent"
              aria-hidden
            />

            {product && title && (
              <Link
                href={`/product/${product.id}`}
                className="group absolute bottom-2 inset-x-0 z-20 mx-auto flex w-[min(92%,440px)] items-center justify-between gap-4 rounded-[16px] border border-white/10 bg-[#111320]/95 p-3 ps-4 text-start backdrop-blur-md transition-colors hover:border-primary/50"
              >
                <div className="min-w-0">
                  <p className="eyebrow text-[9px]">{categoryName ?? tCatalog("category")}</p>
                  <p className="mt-1 line-clamp-1 text-sm font-semibold text-white">
                    {title}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-display text-xl text-primary">
                    {formatPrice(product.price, product.currency, locale)}
                  </span>
                  <span className="grid size-9 place-items-center rounded-[10px] bg-primary text-white transition-transform group-hover:-translate-y-0.5">
                    <ArrowUpRight className="size-4 rtl:rotate-90" aria-hidden />
                  </span>
                </div>
              </Link>
            )}
          </div>
        </FadeIn>

        {product && buyHref && (
          <p className="sr-only">
            <a href={buyHref}>{tc("whatsapp")}</a>
          </p>
        )}
      </div>
    </section>
  );
}
