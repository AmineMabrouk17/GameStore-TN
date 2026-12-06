import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  MessageCircle,
  Phone,
  ShieldCheck,
  Tag,
} from "lucide-react";
import FacebookIcon from "@/components/FacebookIcon";
import { Link } from "@/i18n/navigation";
import { getDb } from "@/lib/db";
import { getById, list as listProducts } from "@/lib/repositories/products";
import { formatDate, formatPrice } from "@/lib/format";
import { buildTelUrl, buildWhatsappUrl } from "@/lib/whatsapp";
import { FACEBOOK_PAGE_URL } from "@/lib/facebook";
import { Badge, Button } from "@/components/ui";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerGroup } from "@/components/animations/StaggerGroup";
import { StaggerItem } from "@/components/animations/StaggerItem";
import ProductGallery from "@/components/storefront/ProductGallery";
import ProductCard from "@/components/storefront/ProductCard";
import type { Locale } from "@/types";
import { getMetadataBase, localeAlternates, openGraphLocale, SITE_NAME } from "@/lib/seo";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function loadProduct(id: string) {
  const db = await getDb();
  return getById(id, db);
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { locale: rawLocale, id } = await params;
  const locale = (rawLocale === "fr" ? "fr" : "ar") as Locale;
  let product = null;
  try {
    product = await loadProduct(id);
  } catch {
    return {};
  }
  if (!product) return {};

  const isAr = locale === "ar";
  const title = isAr ? product.title_ar : product.title_fr;
  const description =
    (isAr ? product.description_ar : product.description_fr) ??
    (isAr ? product.title_ar : product.title_fr);
  const og = openGraphLocale(locale);
  const images = product.images.length > 0 ? [{ url: product.images[0] }] : undefined;

  return {
    metadataBase: getMetadataBase(),
    title,
    description: description.slice(0, 160),
    alternates: localeAlternates(locale, `/product/${product.id}`),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: og.locale,
      alternateLocale: og.alternate,
      url: `/${locale}/product/${product.id}`,
      title,
      description: description.slice(0, 160),
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description: description.slice(0, 160),
      images,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { locale: rawLocale, id } = await params;
  const locale = (rawLocale === "fr" ? "fr" : "ar") as Locale;
  const t = await getTranslations("catalog");
  const tp = await getTranslations("product");
  const tl = await getTranslations("landing");
  const tc = await getTranslations("common");

  const product = await loadProduct(id);
  if (!product) notFound();

  const db = await getDb();
  const relatedResult = await listProducts(
    product.category
      ? { categorySlug: product.category.slug, pageSize: 5 }
      : { pageSize: 5 },
    db,
  );
  const related = relatedResult.items.filter((item) => item.id !== product.id).slice(0, 4);

  const isAr = locale === "ar";
  const title = isAr ? product.title_ar : product.title_fr;
  const description = (isAr ? product.description_ar : product.description_fr) ?? "";
  const categoryName = product.category
    ? isAr
      ? product.category.name_ar
      : product.category.name_fr
    : tp("category");

  const isSold = product.status === "SOLD";
  const isReserved = product.status === "RESERVED";
  const whatsappHref = buildWhatsappUrl(product, locale);
  const telHref = buildTelUrl();

  return (
    <div className="section-shell py-10 sm:py-14">
      <Link
        href="/catalog"
        className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40 transition-colors hover:text-primary"
      >
        <ArrowRight
          className="size-3.5 rotate-180 transition-transform group-hover:-translate-x-0.5 rtl:rotate-0 rtl:group-hover:translate-x-0.5"
          aria-hidden
        />
        {tp("backToCatalog")}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.03fr_0.97fr] lg:gap-10">
        <FadeIn y={18}>
          <ProductGallery images={product.images} title={title} />
        </FadeIn>

        <FadeIn delay={0.08} y={18}>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant={isSold ? "danger" : isReserved ? "warning" : "success"}
            >
              {isSold ? t("sold") : isReserved ? t("reserved") : t("available")}
            </Badge>
            <Badge variant="secondary">
              <Tag className="size-3" aria-hidden />
              {categoryName}
            </Badge>
            {product.featured && <Badge variant="featured">★ {t("featured")}</Badge>}
          </div>

          <p className="eyebrow mt-6">#{product.id}</p>
          <h1 className="font-display mt-3 text-[clamp(1.9rem,3.4vw,3rem)] uppercase leading-[1.02] text-white">
            {title}
          </h1>

          <div className="mt-6 flex items-end gap-4">
            <p className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none text-primary">
              {formatPrice(product.price, product.currency, locale)}
            </p>
            <span className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
              {product.currency}
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            {!isSold && whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="group w-full">
                  <MessageCircle className="size-4" aria-hidden />
                  {tp("contactWhatsapp")}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden
                  />
                </Button>
              </a>
            )}
            {!isSold && telHref && (
              <a href={telHref}>
                <Button size="lg" variant="outline" className="w-full">
                  <Phone className="size-4" aria-hidden />
                  {tc("call")}
                </Button>
              </a>
            )}
            {!isSold && (
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 text-xs font-semibold text-white/60 transition-colors hover:text-white"
              >
                <FacebookIcon className="size-3.5" aria-hidden />
                {tp("contactFacebook")}
              </a>
            )}
            {isSold && (
              <div className="flex items-center justify-center gap-2 rounded-[10px] border border-danger/30 bg-danger/10 py-3.5 text-sm font-semibold text-danger">
                <BadgeCheck className="size-4" aria-hidden />
                {tp("soldOut")}
              </div>
            )}
          </div>

          <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-white/35">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
            {tl("trust3Desc")}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-[18px] bg-card p-4">
              <p className="eyebrow flex items-center gap-1.5 text-[9px]">
                <CalendarDays className="size-3" aria-hidden />
                {tp("addedOn")}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                {formatDate(product.created_at, locale)}
              </p>
            </div>
            <div className="rounded-[18px] bg-card p-4">
              <p className="eyebrow flex items-center gap-1.5 text-[9px]">
                <Tag className="size-3" aria-hidden />
                {tp("category")}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">{categoryName}</p>
            </div>
          </div>
        </FadeIn>
      </div>

      <section className="mt-16 grid gap-8 lg:grid-cols-[0.36fr_0.64fr]">
        <FadeIn>
          <p className="eyebrow">{tp("description")}</p>
          <h2 className="font-display mt-3 text-[clamp(1.9rem,3.4vw,2.8rem)] uppercase leading-none text-white">
            {tp("specs")}
          </h2>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="rounded-[26px] bg-card p-7 sm:p-9">
            {description ? (
              <p className="whitespace-pre-line text-sm leading-relaxed text-white/65 sm:text-[15px]">
                {description}
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-white/45">{tp("noDescription")}</p>
            )}
          </div>
        </FadeIn>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{tl("featuredEyebrow")}</p>
              <h2 className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.8rem)] uppercase leading-none text-white">
                {tp("related")}
              </h2>
            </div>
            <Link
              href="/catalog"
              className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50 transition-colors hover:text-primary sm:inline"
            >
              {tp("backToCatalog")}
            </Link>
          </div>
          <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <StaggerItem key={item.id}>
                <ProductCard product={item} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      )}
    </div>
  );
}
