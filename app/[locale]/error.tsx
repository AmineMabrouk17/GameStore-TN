"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { RotateCcw, TriangleAlert } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui";

interface LocaleErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function LocaleError({ error, reset }: LocaleErrorProps) {
  const t = useTranslations("errors");
  const tc = useTranslations("common");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center gap-6 overflow-hidden px-6 py-20 text-center">
      <div className="grid-background absolute inset-0" aria-hidden />
      <div
        className="absolute -top-24 start-1/4 size-80 rounded-full bg-primary/20 blur-[120px]"
        aria-hidden
      />

      <span className="relative grid size-16 place-items-center rounded-[18px] bg-primary text-white">
        <TriangleAlert className="size-8" aria-hidden />
      </span>

      <h1 className="font-display relative max-w-2xl text-3xl uppercase leading-tight text-white sm:text-5xl">
        {t("errorTitle")}
      </h1>
      <p className="relative max-w-md text-sm leading-relaxed text-white/50">
        {t("genericError")}
      </p>

      <div className="relative flex flex-wrap items-center justify-center gap-3">
        <Button size="lg" onClick={reset}>
          <RotateCcw className="size-4" aria-hidden />
          {tc("retry")}
        </Button>
        <Link href="/">
          <Button size="lg" variant="secondary">
            {t("backHome")}
          </Button>
        </Link>
      </div>
    </main>
  );
}
