import { getTranslations } from "next-intl/server";
import { Skeleton } from "@/components/ui";
import ProductCardSkeleton from "@/components/storefront/ProductCardSkeleton";

export default async function StorefrontLoading() {
  const tc = await getTranslations("common");

  return (
    <div
      className="pb-10"
      role="status"
      aria-label={tc("loading")}
      aria-busy="true"
    >
      <section className="section-shell pt-16 text-center">
        <Skeleton className="mx-auto h-7 w-56 rounded-full" />
        <div className="mx-auto mt-8 max-w-3xl space-y-4">
          <Skeleton className="mx-auto h-16 w-full sm:h-24" />
          <Skeleton className="mx-auto h-16 w-4/5 sm:h-24" />
        </div>
        <div className="mx-auto mt-6 max-w-xl space-y-3">
          <Skeleton className="mx-auto h-4 w-full" />
          <Skeleton className="mx-auto h-4 w-3/4" />
        </div>
        <div className="mt-8 flex justify-center gap-3">
          <Skeleton className="h-12 w-40 rounded-[10px]" />
          <Skeleton className="h-12 w-32 rounded-[10px]" />
        </div>
        <Skeleton className="mx-auto mt-16 h-[300px] w-full max-w-4xl rounded-t-[280px]" />
      </section>

      <section className="section-shell mt-24 grid gap-4 lg:grid-cols-12">
        <Skeleton className="h-[380px] rounded-[26px] lg:col-span-6" />
        <Skeleton className="h-[380px] rounded-[26px] lg:col-span-6" />
        <Skeleton className="h-[240px] rounded-[26px] lg:col-span-4" />
        <Skeleton className="h-[240px] rounded-[26px] lg:col-span-4" />
        <Skeleton className="h-[240px] rounded-[26px] lg:col-span-4" />
      </section>

      <section className="section-shell mt-24">
        <Skeleton className="h-10 w-64" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <ProductCardSkeleton key={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
