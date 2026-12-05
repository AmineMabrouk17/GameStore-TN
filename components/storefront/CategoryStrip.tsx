import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, MessageCircle, ShieldCheck, Wallet } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerGroup } from "@/components/animations/StaggerGroup";
import { StaggerItem } from "@/components/animations/StaggerItem";
import type { CategoryWithCount, Locale } from "@/types";

interface CategoryStripProps {
  categories: CategoryWithCount[];
}

export default async function CategoryStrip({ categories }: CategoryStripProps) {
  const t = await getTranslations("landing");
  const tCatalog = await getTranslations("catalog");
  const locale = ((await getLocale()) as Locale) ?? "ar";

  if (categories.length === 0) return null;

  const names = categories.map((category) =>
    locale === "ar" ? category.name_ar : category.name_fr,
  );
  const ticker = [...names, ...names, ...names, ...names];

  return (
    <section className="section-shell mt-24 sm:mt-32">
      <FadeIn className="mx-auto max-w-[800px] text-center">
        <p className="eyebrow">{t("bentoEyebrow")}</p>
        <h2 className="font-display mt-4 text-[clamp(2.2rem,4.8vw,3.8rem)] uppercase leading-[1.02] text-white">
          {t("bentoTitleLine1")}{" "}
          <span className="text-primary">{t("bentoTitleLine2")}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[560px] text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("bentoSubtitle")}
        </p>
      </FadeIn>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <StaggerItem className="lg:col-span-6">
          <div className="group relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-[26px] bg-card p-7 sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -end-16 -top-16 size-56 rounded-full bg-primary/10 blur-3xl"
            />
            <h3 className="font-display text-[clamp(1.5rem,2.2vw,1.85rem)] uppercase text-white">
              {t("bentoOwnTitle")}
            </h3>
            <p className="mt-2 max-w-[36ch] text-sm text-white/55">
              {t("bentoOwnDesc")}
            </p>

            <div className="mt-auto flex flex-wrap items-end justify-center gap-3 pt-10 sm:gap-4">
              {categories.slice(0, 5).map((category) => {
                const name = locale === "ar" ? category.name_ar : category.name_fr;
                return (
                  <Link
                    key={category.slug}
                    href={{
                      pathname: "/catalog",
                      query: { category: category.slug },
                    }}
                    className="group/game flex w-[74px] flex-col items-center gap-2 sm:w-[88px]"
                    aria-label={`${name} — ${category.product_count} ${tCatalog("available")}`}
                  >
                    <span className="grid size-16 place-items-center rounded-full border border-white/10 bg-surface transition-all duration-300 group-hover/game:-translate-y-1 group-hover/game:border-primary/60 group-hover/game:shadow-[0_0_40px_rgb(79_90_240/0.35)] sm:size-[76px]">
                      {category.icon_url ? (
                        <img
                          src={category.icon_url}
                          alt=""
                          loading="lazy"
                          className="size-[62%] object-contain"
                        />
                      ) : (
                        <span className="font-display text-lg text-white/30">
                          {name.slice(0, 2)}
                        </span>
                      )}
                    </span>
                    <span className="line-clamp-1 text-center text-[10px] font-semibold uppercase tracking-[0.08em] text-white/55">
                      {name}
                    </span>
                    <span className="rounded-full bg-white/8 px-2 py-0.5 font-mono text-[9px] text-white/40">
                      {category.product_count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </StaggerItem>

        <StaggerItem className="lg:col-span-6">
          <div className="group relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-[26px] bg-card p-7 sm:p-9">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-[clamp(1.5rem,2.2vw,1.85rem)] uppercase text-white">
                {t("bentoLiveTitle")}
              </h3>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/45">
                <span className="size-1.5 rounded-full bg-success" />
                {t("bentoLiveLabel")}
              </span>
            </div>
            <p className="mt-2 max-w-[38ch] text-sm text-white/55">
              {t("bentoLiveDesc")}
            </p>

            <div className="relative mt-auto overflow-hidden py-8">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 start-0 z-10 w-16 bg-gradient-to-r from-card to-transparent rtl:bg-gradient-to-l"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 end-0 z-10 w-16 bg-gradient-to-l from-card to-transparent rtl:bg-gradient-to-r"
              />
              <div
                dir="ltr"
                className="flex w-max animate-marquee items-center gap-2 [animation-play-state:running] group-hover:[animation-play-state:paused]"
              >
                {ticker.map((name, index) => (
                  <span
                    key={`${name}-${index}`}
                    dir="auto"
                    className="whitespace-nowrap rounded-[4px] bg-white px-4 py-2.5 font-display text-xl uppercase text-[#191919] sm:px-5 sm:py-3 sm:text-2xl"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/catalog"
              className="group/link mt-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary"
            >
              {t("bentoViewAll")}
              <ArrowUpRight className="size-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 rtl:rotate-90" />
            </Link>
          </div>
        </StaggerItem>

        <StaggerItem className="lg:col-span-4">
          <div className="relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[26px] bg-card p-7">
            <h3 className="font-display text-[1.45rem] uppercase leading-tight text-white">
              {t("bentoVerifiedTitle")}
            </h3>
            <p className="mt-2 text-sm text-white/55">{t("bentoVerifiedDesc")}</p>
            <div className="relative mt-auto flex h-[150px] items-center justify-center">
              <span
                aria-hidden
                className="absolute size-32 rounded-full bg-primary/20 blur-3xl"
              />
              <span className="relative grid size-24 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
                <span className="grid size-16 place-items-center rounded-full bg-primary text-white">
                  <ShieldCheck className="size-8" strokeWidth={1.6} aria-hidden />
                </span>
              </span>
              <span className="absolute start-6 top-8 size-2 bg-primary/60" aria-hidden />
              <span className="absolute end-8 bottom-10 size-3 bg-primary/30" aria-hidden />
            </div>
          </div>
        </StaggerItem>

        <StaggerItem className="lg:col-span-4">
          <div className="relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[26px] bg-card p-7">
            <h3 className="font-display text-[1.45rem] uppercase leading-tight text-white">
              {t("bentoHandoverTitle")}
            </h3>
            <p className="mt-2 text-sm text-white/55">{t("bentoHandoverDesc")}</p>
            <div className="relative mt-auto flex h-[150px] flex-col justify-end gap-2 pb-2">
              <div className="me-10 max-w-[190px] rounded-[14px] rounded-bl-[4px] bg-white/[0.06] px-3.5 py-2.5 text-[11px] text-white/60">
                {t("bentoChatUser")}
              </div>
              <div className="ms-10 flex max-w-[200px] items-start gap-2 self-end rounded-[14px] rounded-br-[4px] bg-primary px-3.5 py-2.5 text-[11px] text-white">
                <MessageCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                {t("bentoChatSeller")}
              </div>
            </div>
          </div>
        </StaggerItem>

        <StaggerItem className="lg:col-span-4">
          <div className="relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[26px] bg-card p-7">
            <h3 className="font-display text-[1.45rem] uppercase leading-tight text-white">
              {t("bentoLocalTitle")}
            </h3>
            <p className="mt-2 text-sm text-white/55">{t("bentoLocalDesc")}</p>
            <div className="relative mt-auto flex h-[150px] items-center justify-center">
              <span
                aria-hidden
                className="absolute size-36 rounded-full bg-primary/15 blur-2xl"
              />
              <span className="absolute flex size-20 items-center justify-center rounded-full border border-white/10 bg-[#232323] text-white/70 shadow-xl">
                <Wallet className="size-7" strokeWidth={1.5} aria-hidden />
              </span>
              <span className="absolute -translate-x-16 translate-y-6 flex size-14 items-center justify-center rounded-full border border-white/10 bg-[#1e1e1e] text-white/50">
                <span className="font-display text-sm">DT</span>
              </span>
              <span className="absolute translate-x-16 translate-y-6 flex size-14 items-center justify-center rounded-full border border-white/10 bg-[#1e1e1e] text-white/50">
                <span className="font-display text-sm">€</span>
              </span>
            </div>
          </div>
        </StaggerItem>
      </StaggerGroup>
    </section>
  );
}
