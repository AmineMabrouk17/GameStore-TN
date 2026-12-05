import { useTranslations } from "next-intl";
import { Ghost } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui";

export default function EmptyState() {
  const t = useTranslations("catalog");
  const te = useTranslations("errors");

  return (
    <div className="mx-auto max-w-xl rounded-[26px] bg-card px-8 py-14 text-center">
      <span className="mx-auto grid size-16 place-items-center rounded-full border border-white/10 bg-white/[0.03]">
        <Ghost className="size-8 text-primary" aria-hidden />
      </span>
      <h2 className="font-display mt-6 text-3xl uppercase text-white">
        {t("emptyTitle")}
      </h2>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/55">
        {t("emptySubtitle")}
      </p>
      <Link href="/catalog" className="mt-7 inline-block">
        <Button variant="secondary" size="sm">
          {te("backHome")}
        </Button>
      </Link>
    </div>
  );
}
