"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const t = useTranslations("product");
  const [active, setActive] = useState(0);
  const current = images[active] ?? null;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] bg-card p-6">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_45%,rgb(79_90_240/0.22),transparent_72%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-8 bottom-8 top-8 rounded-[18px] border border-white/[0.06]"
        />
        {current ? (
          <img
            src={current}
            alt={`${title} — ${t("imageAlt")} ${active + 1}`}
            className="relative size-full rounded-[18px] object-contain"
          />
        ) : (
          <div className="relative grid size-full place-items-center font-display text-7xl uppercase text-white/10">
            {title.slice(0, 2)}
          </div>
        )}
        <span className="absolute start-5 top-5 rounded-[6px] bg-black/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
          {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
      </div>

      {images.length > 1 && (
        <div
          className="mt-3 flex gap-3 overflow-x-auto pb-1"
          role="group"
          aria-label={t("imageAlt")}
        >
          {images.map((image, index) => (
            <button
              key={image + index}
              type="button"
              aria-label={`${t("imageAlt")} ${index + 1}`}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={cn(
                "relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-[10px] border bg-card p-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                index === active
                  ? "border-primary"
                  : "border-white/10 opacity-50 hover:opacity-100",
              )}
            >
              <img src={image} alt="" className="size-full rounded-[6px] object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
