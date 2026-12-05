import { getDb } from "@/lib/db";
import { list as listCategories } from "@/lib/repositories/categories";
import { getFeatured, list as listProducts } from "@/lib/repositories/products";
import HeroSection from "@/components/storefront/HeroSection";
import CategoryStrip from "@/components/storefront/CategoryStrip";
import FeaturedSection from "@/components/storefront/FeaturedSection";
import TrustSection from "@/components/storefront/TrustSection";
import HowItWorks from "@/components/storefront/HowItWorks";
import FaqSection from "@/components/storefront/FaqSection";
import FinalCta from "@/components/storefront/FinalCta";

export const dynamic = "force-dynamic";

export default async function StorefrontLandingPage() {
  const db = await getDb();

  const [categories, available, sold, featured] = await Promise.all([
    listCategories(db),
    listProducts({ status: "AVAILABLE", pageSize: 1 }, db),
    listProducts({ status: "SOLD", pageSize: 1 }, db),
    getFeatured(db),
  ]);

  return (
    <div className="pb-4">
      <HeroSection
        stats={{
          available: available.total,
          categories: categories.length,
          sold: sold.total,
        }}
        product={featured.at(0) ?? null}
        categories={categories}
      />

      <CategoryStrip categories={categories} />

      {featured.length > 0 && <FeaturedSection products={featured} />}

      <TrustSection />

      <HowItWorks />

      <FaqSection />

      <FinalCta />
    </div>
  );
}
