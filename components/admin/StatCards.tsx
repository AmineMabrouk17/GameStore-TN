"use client";

import { useTranslations } from "next-intl";
import { Clock, PackageCheck, PackageX, Layers, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProductStats {
  total: number;
  available: number;
  reserved: number;
  sold: number;
  featured: number;
}

interface StatCardsProps {
  stats: ProductStats;
}

const CARDS: {
  key: keyof Omit<ProductStats, "featured">;
  labelKey: string;
  icon: typeof Layers;
  accent: string;
}[] = [
  { key: "total", labelKey: "totalProducts", icon: Layers, accent: "text-primary" },
  { key: "available", labelKey: "available", icon: PackageCheck, accent: "text-success" },
  { key: "reserved", labelKey: "reserved", icon: Clock, accent: "text-warning" },
  { key: "sold", labelKey: "sold", icon: PackageX, accent: "text-danger" },
];

export default function StatCards({ stats }: StatCardsProps) {
  const t = useTranslations("admin");

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {CARDS.map((card) => (
        <div key={card.key} className="rounded-[20px] bg-card p-5">
          <card.icon className={cn("size-5", card.accent)} aria-hidden />
          <p className="font-display mt-4 text-4xl leading-none text-white">
            {stats[card.key]}
          </p>
          <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/35">
            {t(card.labelKey)}
          </p>
        </div>
      ))}
      <div className="col-span-2 flex items-center justify-between gap-4 rounded-[20px] bg-primary px-5 py-4 lg:col-span-4">
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
          <Star className="size-3.5 fill-white text-white" aria-hidden />
          {t("featured")}
        </span>
        <span className="font-display text-2xl leading-none text-white">{stats.featured}</span>
      </div>
    </div>
  );
}
