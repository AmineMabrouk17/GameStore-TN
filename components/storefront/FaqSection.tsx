import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/animations/FadeIn";
import PixelPanel from "@/components/storefront/PixelPanel";
import FaqAccordion, { type FaqItem } from "@/components/storefront/FaqAccordion";

export default async function FaqSection() {
  const t = await getTranslations("landing");

  const items: FaqItem[] = [
    { question: t("faq1Q"), answer: t("faq1A") },
    { question: t("faq2Q"), answer: t("faq2A") },
    { question: t("faq3Q"), answer: t("faq3A") },
    { question: t("faq4Q"), answer: t("faq4A") },
    { question: t("faq5Q"), answer: t("faq5A") },
  ];

  return (
    <section id="faq" className="section-shell mt-24 scroll-mt-24 sm:mt-32">
      <FadeIn>
        <p className="eyebrow text-center">{t("faqEyebrow")}</p>
        <div className="mt-6">
          <PixelPanel>
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.4rem)] uppercase leading-[0.98] text-white">
              {t("faqTitleA")}
              <br />
              {t("faqTitleB")}
            </h2>
          </PixelPanel>
        </div>
      </FadeIn>

      <FadeIn delay={0.1} className="mt-14">
        <FaqAccordion items={items} />
      </FadeIn>
    </section>
  );
}
