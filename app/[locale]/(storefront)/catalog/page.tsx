import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { getDb } from "@/lib/db";
import { list as listCategories } from "@/lib/repositories/categories";
import { list as listProducts } from "@/lib/repositories/products";
import { productQuerySchema } from "@/lib/validation";
import { localeAlternates } from "@/lib/seo";
import FilterBar from "@/components/storefront/FilterBar";
import ProductCard from "@/components/storefront/ProductCard";
import EmptyState from "@/components/storefront/EmptyState";
import Pagination from "@/components/storefront/Pagination";

export const dynamic = "force-dynamic";

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("catalog");
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: localeAlternates(locale, "/catalog"),
  };
}

function parseFilters(searchParams: SearchParams) {
  const raw = {
    categorySlug: firstValue(searchParams.category),
    status: firstValue(searchParams.status) as "AVAILABLE" | "RESERVED" | "SOLD" | undefined,
    minPrice: firstValue(searchParams.min),
    maxPrice: firstValue(searchParams.max),
    q: firstValue(searchParams.q),
    sort: firstValue(searchParams.sort) as "newest" | "price_asc" | "price_desc" | undefined,
    page: firstValue(searchParams.page),
    pageSize: "12",
  };
  const cleaned = Object.fromEntries(
    Object.entries(raw).filter(([, value]) => value !== undefined && value !== ""),
  );
  return productQuerySchema.safeParse(cleaned);
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const t = await getTranslations("catalog");
  const parsed = parseFilters(params);
  const filters = parsed.success ? parsed.data : productQuerySchema.parse({});

  const db = await getDb();
  const [categories, result] = await Promise.all([
    listCategories(db),
    listProducts(filters, db),
  ]);

  const current = {
    categorySlug: filters.categorySlug,
    status: filters.status,
    minPrice: filters.minPrice !== undefined ? String(filters.minPrice) : undefined,
    maxPrice: filters.maxPrice !== undefined ? String(filters.maxPrice) : undefined,
    q: filters.q,
    sort: filters.sort,
  };

  const query: Record<string, string> = {};
  for (const [key, value] of Object.entries(current)) {
    if (value !== undefined && value !== "") query[key] = String(value);
  }

  return (
    <div className="pb-10">
      <section className="relative overflow-hidden pb-10 pt-14 sm:pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(55%_55%_at_50%_0%,rgb(79_90_240/0.24),transparent_72%)]"
        />
        <div className="section-shell relative text-center">
          <p className="eyebrow">{t("category")} · GameStore TN</p>
          <h1 className="font-display mx-auto mt-4 max-w-[900px] text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.96] text-white">
            {t("title")} <span className="text-primary">/</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[560px] text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("subtitle")}
          </p>
        </div>
      </section>

      <div className="section-shell">
        <Suspense>
          <FilterBar categories={categories} current={current} />
        </Suspense>

        <div className="mt-8 flex items-center justify-between gap-4 border-b border-white/[0.07] pb-4">
          <p className="eyebrow" aria-live="polite">
            {t("resultsCount", { count: result.total })}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/25">
            {current.categorySlug ?? t("allCategories")}
          </p>
        </div>

        <div className="mt-8">
          {result.items.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {result.items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <Pagination
                page={filters.page}
                pageSize={filters.pageSize}
                total={result.total}
                query={query}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
