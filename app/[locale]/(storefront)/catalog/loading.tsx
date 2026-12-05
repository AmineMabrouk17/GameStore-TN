import { getTranslations } from "next-intl/server";
import { Skeleton } from "@/components/ui";
import ProductCardSkeleton from "@/components/storefront/ProductCardSkeleton";

export default async function CatalogLoading() {
  const tc = await getTranslations("common");

  return (
    <div
      className="pb-10"
      role="status"
      aria-label={tc("loading")}
      aria-busy="true"
    >
      <section className="section-shell pt-14 sm:pt-20">
        <Skeleton className="mx-auto h-4 w-32" />
        <Skeleton className="mx-auto mt-5 h-20 w-full max-w-3xl" />
        <Skeleton className="mx-auto mt-5 h-4 w-full max-w-xl" />
      </section>

      <div className="section-shell mt-10">
        <Skeleton className="h-[150px] rounded-[26px]" />
        <div className="mt-8 flex items-center justify-between border-b border-white/[0.07] pb-4">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }, (_, item) => (
            <ProductCardSkeleton key={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
