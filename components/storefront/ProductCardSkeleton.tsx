import { Skeleton } from "@/components/ui";

export default function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[26px] bg-card">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-5 w-2/3" />
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="space-y-2">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-2.5 w-20" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="size-10 rounded-[10px]" />
            <Skeleton className="size-10 rounded-[10px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
