import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui";

export default async function NotFound() {
  const t = await getTranslations("errors");

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center gap-7 overflow-hidden px-6 py-20 text-center">
      <div className="grid-background absolute inset-0" aria-hidden />
      <div
        className="absolute -top-24 start-1/4 size-80 rounded-full bg-primary/20 blur-[120px]"
        aria-hidden
      />

      <p
        className="font-display relative text-[8rem] leading-none text-primary sm:text-[12rem]"
        aria-hidden
      >
        404
      </p>

      <div className="relative space-y-3">
        <h1 className="font-display text-3xl uppercase text-white sm:text-4xl">
          {t("notFoundTitle")}
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-white/50">
          {t("notFoundSubtitle")}
        </p>
      </div>

      <Link href="/" className="relative">
        <Button size="lg">
          {t("backHome")}
        </Button>
      </Link>
    </main>
  );
}
