"use client";

import { useEffect } from "react";
import { Gamepad2, RotateCcw } from "lucide-react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="ar" dir="rtl">
      <body
        className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-[#000312] px-6 text-center text-white antialiased"
        style={{ fontFamily: "ui-sans-serif, system-ui, 'Segoe UI', Tahoma, sans-serif" }}
      >
        <span className="grid size-16 place-items-center rounded-[18px] bg-[#4f5af0]">
          <Gamepad2 className="size-8 text-white" aria-hidden />
        </span>
        <p className="font-black">
          GameStore<span className="bg-[#4f5af0] px-1.5 text-white"> TN</span>
        </p>
        <p className="max-w-md text-sm leading-relaxed text-white/60" dir="rtl" lang="ar">
          صارت مشكلة غير متوقعة. عاود جرّب بعد شوية.
        </p>
        <p className="max-w-md text-sm leading-relaxed text-white/60" dir="ltr" lang="fr">
          Une erreur inattendue s&apos;est produite. Veuillez réessayer dans un instant.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-[10px] bg-[#4f5af0] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6370ff] active:scale-[0.98]"
        >
          <RotateCcw className="size-4" aria-hidden />
          <span dir="rtl">عاود المحاولة</span>
          <span aria-hidden>/</span>
          <span dir="ltr">Réessayer</span>
        </button>
      </body>
    </html>
  );
}
