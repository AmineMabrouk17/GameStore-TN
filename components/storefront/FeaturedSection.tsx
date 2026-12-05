import { getTranslations } from "next-intl/server";
import { Zap } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerGroup } from "@/components/animations/StaggerGroup";
import { StaggerItem } from "@/components/animations/StaggerItem";
import ProductCard from "@/components/storefront/ProductCard";
import type { ProductWithCategory } from "@/types";

interface FeaturedSectionProps {
  products: ProductWithCategory[];
}

export default async function FeaturedSection({ products }: FeaturedSectionProps) {
  const t = await getTranslations("landing");

  if (products.length === 0) return null;

  return (
    <section className="section-shell mt-20 sm:mt-28">
      <FadeIn>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <Zap className="size-3.5 text-primary" aria-hidden />
              {t("featuredEyebrow")}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4.4vw,3.4rem)] uppercase leading-none text-white">
              {t("featuredTitle")} <span className="text-primary">/</span>
            </h2>
          </div>
          <Link href="/catalog">
            <Button variant="secondary" size="sm" className="group">
              {t("featuredCta")}
              <span className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                →
              </span>
            </Button>
          </Link>
        </div>
      </FadeIn>

      <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 4).map((product) => (
          <StaggerItem key={product.id}>
            <ProductCard product={product} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
