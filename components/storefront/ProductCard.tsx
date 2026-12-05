"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatPrice } from "@/lib/format";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import type { Locale, ProductStatus, ProductWithCategory } from "@/types";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<ProductStatus, string> = {
  AVAILABLE: "bg-white text-[#000312]",
  RESERVED: "bg-warning text-[#000312]",
  SOLD: "bg-white/15 text-white/70",
};

interface ProductCardProps {
  product: ProductWithCategory;
}

export default function ProductCard({ product }: ProductCardProps) {
  const t = useTranslations("catalog");
  const tp = useTranslations("product");
  const tc = useTranslations("common");
  const locale = (useLocale() as Locale) ?? "ar";

  const title = locale === "ar" ? product.title_ar : product.title_fr;
  const categoryName = product.category
    ? locale === "ar"
      ? product.category.name_ar
      : product.category.name_fr
    : null;
  const isSold = product.status === "SOLD";
  const whatsappHref = buildWhatsappUrl(product, locale);
  const cover = product.images[0];
  const statusLabel =
    product.status === "AVAILABLE"
      ? t("available")
      : product.status === "RESERVED"
        ? t("reserved")
        : t("sold");

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[26px] bg-card transition-transform duration-300 hover:-translate-y-1",
        isSold && "opacity-70",
      )}
    >
      <Link
        href={`/product/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[radial-gradient(70%_70%_at_50%_38%,rgb(79_90_240/0.18),transparent_72%)] p-5"
        aria-label={title}
      >
        <span
          className={cn(
            "absolute start-4 top-4 z-10 rounded-[6px] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em]",
            STATUS_STYLE[product.status],
          )}
        >
          {statusLabel}
        </span>
        <span className="absolute end-4 top-4 z-10 font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
          #{product.id.slice(0, 6)}
        </span>

        {cover ? (
          <img
            src={cover}
            alt={`${title} — ${tp("imageAlt")}`}
            loading="lazy"
            className={cn(
              "size-full rounded-[14px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]",
              isSold && "grayscale",
            )}
          />
        ) : (
          <div className="grid size-full place-items-center rounded-[14px] bg-white/[0.03] font-display text-6xl text-white/10">
            {title.slice(0, 2)}
          </div>
        )}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow text-[9px] text-white/35">
          {categoryName ?? tp("category")}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-[2.8em] text-[15px] font-semibold leading-snug text-white">
          <Link
            href={`/product/${product.id}`}
            className="transition-colors hover:text-primary"
          >
            {title}
          </Link>
        </h3>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/[0.07] pt-4">
          <div>
            <p className="font-display text-[1.65rem] leading-none text-white">
              {formatPrice(product.price, product.currency, locale)}
            </p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/30">
              {product.featured ? t("featured") : tp("status")} ·{" "}
              {statusLabel}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {whatsappHref && !isSold && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tc("whatsapp")}
                className="grid size-10 place-items-center rounded-[10px] border border-white/12 text-white/70 transition-colors hover:border-primary hover:text-primary"
              >
                <MessageCircle className="size-4" aria-hidden />
              </a>
            )}
            <Link
              href={`/product/${product.id}`}
              aria-label={t("viewAccount")}
              className="grid size-10 place-items-center rounded-[10px] bg-primary text-white transition-colors hover:bg-[#6570ff]"
            >
              <ArrowUpRight className="size-4 rtl:rotate-90" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
