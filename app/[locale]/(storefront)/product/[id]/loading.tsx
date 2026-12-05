import { getTranslations } from "next-intl/server";
import { Skeleton } from "@/components/ui";

export default async function ProductLoading() {
  const tc = await getTranslations("common");

  return (
    <div
      className="section-shell py-10 sm:py-14"
      role="status"
      aria-label={tc("loading")}
      aria-busy="true"
    >
      <Skeleton className="h-4 w-32" />

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.03fr_0.97fr] lg:gap-10">
        <div>
          <Skeleton className="aspect-[4/3] rounded-[26px]" />
          <div className="mt-3 flex gap-2">
            {[0, 1, 2].map((item) => (
              <Skeleton key={item} className="aspect-[4/3] w-20 shrink-0 rounded-[10px]" />
            ))}
          </div>
        </div>

        <div>
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-[6px]" />
            <Skeleton className="h-6 w-24 rounded-[6px]" />
          </div>
          <Skeleton className="mt-6 h-4 w-24" />
          <Skeleton className="mt-3 h-16 w-full" />
          <Skeleton className="mt-6 h-14 w-48" />
          <div className="mt-8 flex flex-col gap-3">
            <Skeleton className="h-12 w-full rounded-[10px]" />
            <Skeleton className="h-12 w-full rounded-[10px]" />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <Skeleton className="h-24 rounded-[18px]" />
            <Skeleton className="h-24 rounded-[18px]" />
          </div>
        </div>
      </div>

      <section className="mt-16 grid gap-8 lg:grid-cols-[0.36fr_0.64fr]">
        <Skeleton className="h-14 w-48" />
        <Skeleton className="h-40 rounded-[26px]" />
      </section>

      <section className="mt-20">
        <Skeleton className="h-8 w-48" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, item) => (
            <Skeleton key={item} className="aspect-[4/5] rounded-[26px]" />
          ))}
        </div>
      </section>
    </div>
  );
}
